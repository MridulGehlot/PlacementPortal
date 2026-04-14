package com.placement.portal.controller;

import com.placement.portal.dto.InterviewDtos;
import com.placement.portal.dto.AdminDtos;
import com.placement.portal.dto.UserDtos;
import com.placement.portal.service.AdminService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/users")
    public List<UserDtos.UserResponse> users() {
        return adminService.getAllUsers();
    }

    @DeleteMapping("/users/{id}")
    public Map<String, String> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return Map.of("message", "User deleted");
    }

    @GetMapping("/interviews")
    public List<InterviewDtos.InterviewResponse> interviews() {
        return adminService.getAllInterviews();
    }

    @GetMapping("/settings/email-verification")
    public AdminDtos.EmailVerificationSettingsResponse emailVerificationSettings() {
        return adminService.getEmailVerificationSettings();
    }

    @PutMapping("/settings/email-verification")
    public AdminDtos.EmailVerificationSettingsResponse updateEmailVerificationSettings(
            @RequestBody AdminDtos.UpdateEmailVerificationRequest request
    ) {
        return adminService.updateEmailVerificationSettings(request);
    }
}
