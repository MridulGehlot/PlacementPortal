package com.placement.portal.service;

import com.placement.portal.dto.InterviewDtos;
import com.placement.portal.dto.UserDtos;
import com.placement.portal.model.Role;
import com.placement.portal.model.User;
import com.placement.portal.repository.InterviewSessionRepository;
import com.placement.portal.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final InterviewSessionRepository interviewSessionRepository;
    private final InterviewService interviewService;

    public AdminService(
            UserRepository userRepository,
            InterviewSessionRepository interviewSessionRepository,
            InterviewService interviewService
    ) {
        this.userRepository = userRepository;
        this.interviewSessionRepository = interviewSessionRepository;
        this.interviewService = interviewService;
    }

    @Transactional(readOnly = true)
    public List<UserDtos.UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::toUserResponse)
                .toList();
    }

    @Transactional
    public void deleteUser(Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (user.getRole() == Role.ADMIN) {
            throw new IllegalArgumentException("Admin users cannot be deleted");
        }
        userRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<InterviewDtos.InterviewResponse> getAllInterviews() {
        return interviewSessionRepository.findAll().stream()
                .map(interviewService::toResponse)
                .toList();
    }

    private UserDtos.UserResponse toUserResponse(User user) {
        return new UserDtos.UserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole().name(), user.isVerified());
    }
}
