package com.codesync.codesync_backend.controller;

import com.codesync.codesync_backend.config.JwtUtil;
import com.codesync.codesync_backend.model.UserModel;
import com.codesync.codesync_backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@RestController
@RequestMapping("/api/oauth")
@CrossOrigin(origins = "*")
public class OAuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;
    private final RestTemplate restTemplate = new RestTemplate();

    public OAuthController(UserService userService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/google")
    public ResponseEntity<?> googleLogin(@RequestBody Map<String, String> body) {
        String idToken = body.get("credential");
        if (idToken == null || idToken.isBlank()) {
            return ResponseEntity.badRequest().body("Missing Google credential");
        }

        try {
            String url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + idToken;
            Map<String, Object> googleUser = restTemplate.getForObject(url, Map.class);

            if (googleUser == null || googleUser.get("email") == null) {
                return ResponseEntity.status(401).body("Invalid Google token");
            }

            String email = (String) googleUser.get("email");
            String username = email.split("@")[0];

            UserModel user = userService.findOrCreateOAuthUser(username);
            String token = jwtUtil.generateToken(user.getUsername());

            return ResponseEntity.ok(Map.of(
                    "id", user.getId(),
                    "username", user.getUsername(),
                    "token", token
            ));
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Google OAuth failed");
        }
    }
}