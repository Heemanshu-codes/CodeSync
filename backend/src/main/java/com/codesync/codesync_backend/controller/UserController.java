package com.codesync.codesync_backend.controller;

import com.codesync.codesync_backend.config.JwtUtil;
import com.codesync.codesync_backend.model.UserModel;
import com.codesync.codesync_backend.repository.UserRepository;
import com.codesync.codesync_backend.service.EmailService;
import com.codesync.codesync_backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final EmailService emailService;

    public UserController(UserService userService, JwtUtil jwtUtil,
                          UserRepository userRepository, EmailService emailService) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    // ... keep your existing /register, /login, /me methods here ...

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        UserModel user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return ResponseEntity.badRequest().body("Email not found");
        }

        String token = UUID.randomUUID().toString();
        user.setResetToken(token);
        userRepository.save(user);

        emailService.sendResetLink(email, token);
        return ResponseEntity.ok("Reset link sent!");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String newPassword = body.get("newPassword");

        UserModel user = userRepository.findByResetToken(token).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest().body("Invalid link");
        }

        user.setPassword(newPassword);
        user.setResetToken(null);
        userRepository.save(user);

        return ResponseEntity.ok("Password changed!");
    }
}