package com.placement.portal.config;

import com.placement.portal.model.Role;
import com.placement.portal.model.User;
import com.placement.portal.repository.UserRepository;
import com.placement.portal.service.PlatformSettingService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminSeedConfig {

    @Bean
    CommandLineRunner seedAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            PlatformSettingService platformSettingService,
            @Value("${app.admin.email}") String adminEmail,
            @Value("${app.admin.password}") String adminPassword,
            @Value("${app.admin.name}") String adminName,
            @Value("${app.email-verification-enabled:true}") boolean emailVerificationEnabled
    ) {
        return args -> {
            platformSettingService.seedEmailVerificationEnabled(emailVerificationEnabled);

            User admin = userRepository.findByEmail(adminEmail.toLowerCase()).orElse(new User());
            admin.setName(adminName);
            admin.setEmail(adminEmail.toLowerCase());
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole(Role.ADMIN);
            admin.setVerified(true);
            userRepository.save(admin);
        };
    }
}
