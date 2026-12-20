package com.codesync.codesync_backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "rooms")
@Data
public class RoomModel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String roomCode;

    private String roomPassword;

    @Column(columnDefinition = "TEXT")
    private String code = "";
}