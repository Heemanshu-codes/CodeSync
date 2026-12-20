package com.codesync.codesync_backend.controller;

import com.codesync.codesync_backend.model.RoomModel;
import com.codesync.codesync_backend.service.RoomService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/rooms")
@CrossOrigin(origins = "*")
public class RoomController {

    private final RoomService roomService;

    public RoomController(RoomService roomService) {
        this.roomService = roomService;
    }

    @PostMapping
    public RoomModel createRoom(@RequestBody RoomModel room) {
        return roomService.createRoom(room);
    }

    @GetMapping
    public ResponseEntity<?> getAllRooms() {
        var rooms = roomService.getAllRooms().stream()
                .map(room -> Map.of(
                        "id", room.getId(),
                        "name", room.getName() != null ? room.getName() : "",
                        "roomCode", room.getRoomCode() != null ? room.getRoomCode() : "",
                        "hasPassword", room.getRoomPassword() != null && !room.getRoomPassword().isEmpty()
                ))
                .toList();
        return ResponseEntity.ok(rooms);
    }

    @PostMapping("/join/{roomCode}")
    public ResponseEntity<?> joinRoom(
            @PathVariable String roomCode,
            @RequestBody(required = false) Map<String, String> body) {
        try {
            String password = body != null ? body.getOrDefault("roomPassword", "") : "";
            RoomModel room = roomService.joinRoom(roomCode, password);

            return ResponseEntity.ok(Map.of(
                    "id", room.getId(),
                    "name", room.getName(),
                    "roomCode", room.getRoomCode(),
                    "code", room.getCode() != null ? room.getCode() : ""
            ));
        } catch (RuntimeException e) {
            if (e.getMessage().toLowerCase().contains("password")) {
                return ResponseEntity.status(403).body("Wrong password, try again.");
            }
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @PutMapping("/{id}/code")
    public ResponseEntity<?> updateCode(@PathVariable Long id, @RequestBody RoomModel updated) {
        try {
            return ResponseEntity.ok(roomService.updateCode(id, updated.getCode()));
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }
}