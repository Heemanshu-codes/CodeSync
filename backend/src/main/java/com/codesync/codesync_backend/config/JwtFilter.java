package com.codesync.codesync_backend.config;

import java.io.IOException;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();

        // 1. Allow OPTIONS (CORS preflight), Login, Register, and WebSocket handshake
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())
                || path.startsWith("/api/users/login")
                || path.startsWith("/api/users/register")
                || path.startsWith("/ws/")) {
            filterChain.doFilter(request, response);
            return;
        }

        // 2. Check Authorization header
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Missing or invalid Authorization header");
            return;
        }

        // 3. Validate JWT token
        String token = authHeader.substring(7);
        if (!jwtUtil.isValid(token)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.getWriter().write("Invalid or expired JWT token");
            return;
        }

        // 4. Attach username to the request so controllers can read it
        String username = jwtUtil.extractUsername(token);
        request.setAttribute("username", username);

        if ("OPTIONS".equalsIgnoreCase(request.getMethod())
        || path.startsWith("/api/users/login")
        || path.startsWith("/api/users/register")
        || path.startsWith("/api/oauth/")
        || path.startsWith("/ws/")) {
    filterChain.doFilter(request, response);
    return;
}

        // 5. Continue to the controller
        filterChain.doFilter(request, response);
    }
}