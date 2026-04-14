package com.placement.portal.service;

import com.placement.portal.config.JwtService;
import com.placement.portal.dto.AuthDtos;
import com.placement.portal.model.EmailVerificationToken;
import com.placement.portal.model.Role;
import com.placement.portal.model.User;
import com.placement.portal.repository.EmailVerificationTokenRepository;
import com.placement.portal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.security.SecureRandom;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final EmailVerificationTokenRepository tokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final PlatformSettingService platformSettingService;
    private final EmailService emailService;

    @Value("${app.frontend-verify-base-url}")
    private String verifyBaseUrl;

    public AuthService(
            UserRepository userRepository,
            EmailVerificationTokenRepository tokenRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            PlatformSettingService platformSettingService,
            EmailService emailService
    ) {
        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.platformSettingService = platformSettingService;
        this.emailService = emailService;
    }

    @Transactional
    public AuthDtos.SignupResponse signup(AuthDtos.SignupRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already exists");
        }

        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email().toLowerCase());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole(resolveRole(request.role()));

        boolean verificationRequired = platformSettingService.isEmailVerificationEnabled();
        user.setVerified(!verificationRequired);
        userRepository.save(user);

        String verificationCode = null;
        if (verificationRequired) {
            verificationCode = generateVerificationCode();
            EmailVerificationToken verificationToken = tokenRepository.findByUserId(user.getId()).orElse(new EmailVerificationToken());
            verificationToken.setToken(verificationCode);
            verificationToken.setUser(user);
            verificationToken.setExpiresAt(Instant.now().plus(24, ChronoUnit.HOURS));
            tokenRepository.save(verificationToken);

            boolean emailSent = emailService.sendVerificationCode(user.getEmail(), user.getName(), verificationCode);
            String message = emailSent
                    ? "Signup successful. Verification code sent to your email."
                    : "Signup successful. Email delivery is not configured, use the returned verification code.";
            return new AuthDtos.SignupResponse(message, true, emailSent ? null : verificationCode);
        }

        tokenRepository.findByUserId(user.getId()).ifPresent(tokenRepository::delete);
        return new AuthDtos.SignupResponse("Signup successful. You can login now.", false, null);
    }

    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email().toLowerCase(), request.password())
        );

        User user = userRepository.findByEmail(request.email().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        if (platformSettingService.isEmailVerificationEnabled() && !user.isVerified()) {
            throw new IllegalArgumentException("Email not verified");
        }

        String token = jwtService.generateToken(user, Map.of("role", user.getRole().name(), "userId", user.getId()));
        return new AuthDtos.AuthResponse(token, user.getId(), user.getName(), user.getEmail(), user.getRole().name());
    }

    @Transactional
    public void verifyEmail(String code) {
        if (!platformSettingService.isEmailVerificationEnabled()) {
            return;
        }

        if (code == null || code.isBlank()) {
            throw new IllegalArgumentException("Verification code is required");
        }

        EmailVerificationToken verificationToken = tokenRepository.findByToken(code)
                .orElseThrow(() -> new IllegalArgumentException("Invalid token"));

        if (verificationToken.getExpiresAt().isBefore(Instant.now())) {
            throw new IllegalArgumentException("Token expired");
        }

        User user = verificationToken.getUser();
        user.setVerified(true);
        userRepository.save(user);
        tokenRepository.delete(verificationToken);
    }

    private Role resolveRole(String requestedRole) {
        if (requestedRole == null || requestedRole.isBlank()) {
            return Role.STUDENT;
        }

        Role role = Role.valueOf(requestedRole.trim().toUpperCase());
        if (role == Role.ADMIN) {
            throw new IllegalArgumentException("Admin accounts cannot sign up");
        }
        return role;
    }

    private String generateVerificationCode() {
        int code = new SecureRandom().nextInt(900000) + 100000;
        return String.valueOf(code);
    }
}
