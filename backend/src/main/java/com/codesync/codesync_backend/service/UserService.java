package com.codesync.codesync_backend.service;

import org.springframework.stereotype.Service;

import com.codesync.codesync_backend.model.UserModel;
import com.codesync.codesync_backend.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepo;

    public UserService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public UserModel register(UserModel user) {
        if (user.getUsername() == null || user.getUsername().isBlank() ||
            user.getPassword() == null || user.getPassword().isBlank()) {
            throw new RuntimeException("Username and password are required");
        }

        if (userRepo.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("Username already taken");
        }

        return userRepo.save(user);
    }

    public UserModel login(String username, String password) {
        UserModel user = userRepo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Invalid username or password");
        }

        return user;
    }
    public UserModel findOrCreateOAuthUser(String username) {
    return userRepo.findByUsername(username).orElseGet(() -> {
        UserModel newUser = new UserModel();
        newUser.setUsername(username);
        newUser.setPassword(java.util.UUID.randomUUID().toString());
        return userRepo.save(newUser);
    });
}
}