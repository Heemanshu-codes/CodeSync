package com.codesync.codesync_backend.config;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.ConcurrentWebSocketSessionDecorator;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.codesync.codesync_backend.service.RoomService;

@Component
public class CodeSyncHandler extends TextWebSocketHandler {

    private final RoomService roomService;
    private final JwtUtil jwtUtil;

    // roomCode -> (sessionId -> thread-safe WebSocketSession)
    private final Map<String, Map<String, WebSocketSession>> rooms = new ConcurrentHashMap<>();
    // sessionId -> username
    private final Map<String, String> sessionUsers = new ConcurrentHashMap<>();
    // roomCode -> latest code in memory (for batched DB saves)
    private final Map<String, String> latestCode = new ConcurrentHashMap<>();
    // roomCode -> whether it has unsaved changes
    private final Map<String, Boolean> dirtyRooms = new ConcurrentHashMap<>();

    public CodeSyncHandler(RoomService roomService, JwtUtil jwtUtil) {
        this.roomService = roomService;
        this.jwtUtil = jwtUtil;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        String roomCode = getRoomCode(session);
        String token = getQueryParam(session, "token", "");
        String password = getQueryParam(session, "password", "");

        // 1. Verify JWT token and get username
        if (!jwtUtil.isValid(token)) {
            session.close(CloseStatus.NOT_ACCEPTABLE.withReason("Invalid or missing JWT token"));
            return;
        }
        String username = jwtUtil.extractUsername(token);

        // 2. Verify room code & room password
        try {
            roomService.joinRoom(roomCode, password);
        } catch (RuntimeException e) {
            session.close(CloseStatus.NOT_ACCEPTABLE.withReason("Invalid room or password"));
            return;
        }

        // 3. Wrap session for thread-safe sends (10s send timeout, 64KB buffer)
        WebSocketSession safeSession = new ConcurrentWebSocketSessionDecorator(session, 10000, 64 * 1024);

        rooms.computeIfAbsent(roomCode, k -> new ConcurrentHashMap<>())
                .put(session.getId(), safeSession);
        sessionUsers.put(session.getId(), username);

        broadcastUserList(roomCode);
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        String roomCode = getRoomCode(session);
        String payload = message.getPayload();

        Map<String, WebSocketSession> roomSessions = rooms.getOrDefault(roomCode, Map.of());

        // 1. CHAT message -> send to everyone in the room (do NOT save over code)
        if (payload.startsWith("CHAT:")) {
            for (WebSocketSession s : roomSessions.values()) {
                if (s.isOpen()) {
                    s.sendMessage(new TextMessage(payload));
                }
            }
            return;
        }

        // 2. VOICE signal (WebRTC) -> send to all OTHER users (do NOT save over code)
        if (payload.startsWith("VOICE:")) {
            for (WebSocketSession s : roomSessions.values()) {
                if (s.isOpen() && !s.getId().equals(session.getId())) {
                    s.sendMessage(new TextMessage(payload));
                }
            }
            return;
        }

        // 3. CODE edit -> save in memory (flushed to DB every 3s) and broadcast to others
        latestCode.put(roomCode, payload);
        dirtyRooms.put(roomCode, true);

        for (WebSocketSession s : roomSessions.values()) {
            if (s.isOpen() && !s.getId().equals(session.getId())) {
                s.sendMessage(new TextMessage(payload));
            }
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        String roomCode = getRoomCode(session);
        Map<String, WebSocketSession> roomSessions = rooms.get(roomCode);

        if (roomSessions != null) {
            roomSessions.remove(session.getId());
            if (roomSessions.isEmpty()) {
                // Flush final unsaved code to DB before clearing room
                if (Boolean.TRUE.equals(dirtyRooms.remove(roomCode))) {
                    String code = latestCode.remove(roomCode);
                    if (code != null) {
                        roomService.updateCodeByRoomCode(roomCode, code);
                    }
                } else {
                    latestCode.remove(roomCode);
                }
                rooms.remove(roomCode);
            }
        }
        sessionUsers.remove(session.getId());

        broadcastUserList(roomCode);
    }

    // Batch save dirty rooms to the DB every 3 seconds
    @Scheduled(fixedRate = 3000)
    public void flushCodeToDb() {
        for (String roomCode : new ArrayList<>(dirtyRooms.keySet())) {
            if (Boolean.TRUE.equals(dirtyRooms.remove(roomCode))) {
                String code = latestCode.get(roomCode);
                if (code != null) {
                    roomService.updateCodeByRoomCode(roomCode, code);
                }
            }
        }
    }

    private void broadcastUserList(String roomCode) throws Exception {
        Map<String, WebSocketSession> roomSessions = rooms.get(roomCode);
        if (roomSessions == null || roomSessions.isEmpty()) return;

        List<String> names = new ArrayList<>();
        for (String sessionId : roomSessions.keySet()) {
            names.add(sessionUsers.getOrDefault(sessionId, "Guest"));
        }

        String userListMessage = "USERS:" + String.join(",", names);
        for (WebSocketSession s : roomSessions.values()) {
            if (s.isOpen()) {
                s.sendMessage(new TextMessage(userListMessage));
            }
        }
    }

    private String getRoomCode(WebSocketSession session) {
        if (session.getUri() == null) return "";
        String path = session.getUri().getPath();
        return path.substring(path.lastIndexOf('/') + 1).toUpperCase();
    }

    private String getQueryParam(WebSocketSession session, String key, String defaultValue) {
        if (session.getUri() == null || session.getUri().getQuery() == null) {
            return defaultValue;
        }
        String query = session.getUri().getQuery();
        for (String param : query.split("&")) {
            String[] pair = param.split("=", 2);
            if (pair.length == 2 && pair[0].equals(key)) {
                return URLDecoder.decode(pair[1], StandardCharsets.UTF_8);
            }
        }
        return defaultValue;
    }
}