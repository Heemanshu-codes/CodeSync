package com.codesync.codesync_backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.codesync.codesync_backend.model.UserModel;

public interface UserRepository extends JpaRepository<UserModel, Long> {
    Optional<UserModel> findByUsername(String username);
    java.util.Optional<UserModel> findByEmail(String email);
    java.util.Optional<UserModel> findByResetToken(String resetToken);
}