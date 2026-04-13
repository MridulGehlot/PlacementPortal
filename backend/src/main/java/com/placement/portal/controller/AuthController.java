package com.placement.portal.controller;

import com.placement.portal.dto.AuthDtos;
import com.placement.portal.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public AuthDtos.MessageResponse signup(@Valid @RequestBody AuthDtos.SignupRequest request) {
        String verificationLink = authService.signup(request);
        return new AuthDtos.MessageResponse("Signup successful. Verify email using: " + verificationLink);
    }

    @PostMapping("/login")
    public AuthDtos.AuthResponse login(@Valid @RequestBody AuthDtos.LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/verify-email")
    public AuthDtos.MessageResponse verifyEmail(@RequestParam String token) {
        authService.verifyEmail(token);
        return new AuthDtos.MessageResponse("Email verified successfully");
    }
}
