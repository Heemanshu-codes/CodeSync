package com.codesync.codesync_backend.service;

import com.codesync.codesync_backend.model.RoomModel;
import com.codesync.codesync_backend.repository.RoomRepository;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class RoomService {

    private final RoomRepository roomRepo;

    public RoomService(RoomRepository roomRepo) {
        this.roomRepo = roomRepo;
    }

    public RoomModel createRoom(RoomModel room) {
        if (room.getRoomCode() == null || room.getRoomCode().isEmpty()) {
            String code = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
            room.setRoomCode(code);
        }
        return roomRepo.save(room);
    }

    public List<RoomModel> getAllRooms() {
        return roomRepo.findAll();
    }

    @Cacheable(value = "roomsById", key = "#id")
    public RoomModel joinRoom(Long id) {
        return roomRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));
    }

    @Cacheable(value = "rooms", key = "#roomCode.trim().toUpperCase()")
    public RoomModel joinRoom(String roomCode, String enteredPassword) {
        RoomModel room = roomRepo.findByRoomCode(roomCode.trim().toUpperCase())
                .orElseThrow(() -> new RuntimeException("Room not found: " + roomCode));

        if (room.getRoomPassword() != null && !room.getRoomPassword().isEmpty()) {
            if (enteredPassword == null || !room.getRoomPassword().equals(enteredPassword)) {
                throw new RuntimeException("Wrong room password");
            }
        }
        return room;
    }

    @CacheEvict(value = {"roomsById", "rooms"}, allEntries = true)
    public RoomModel updateCode(Long id, String newCode) {
        RoomModel room = roomRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with id: " + id));
        room.setCode(newCode);
        return roomRepo.save(room);
    }

    @CacheEvict(value = "rooms", key = "#roomCode.trim().toUpperCase()")
    public RoomModel updateCodeByRoomCode(String roomCode, String newCode) {
        RoomModel room = roomRepo.findByRoomCode(roomCode.trim().toUpperCase())
                .orElseThrow(() -> new RuntimeException("Room not found: " + roomCode));
        room.setCode(newCode);
        return roomRepo.save(room);
    }
}