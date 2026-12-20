package com.codesync.codesync_backend.repository;

import com.codesync.codesync_backend.model.RoomModel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface RoomRepository extends JpaRepository<RoomModel, Long> {
    Optional<RoomModel> findByRoomCode(String roomCode);
}