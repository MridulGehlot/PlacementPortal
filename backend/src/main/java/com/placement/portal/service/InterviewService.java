package com.placement.portal.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.placement.portal.dto.InterviewDtos;
import com.placement.portal.model.InterviewSession;
import com.placement.portal.model.Role;
import com.placement.portal.model.User;
import com.placement.portal.repository.InterviewSessionRepository;
import com.placement.portal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class InterviewService {

    private final InterviewSessionRepository interviewSessionRepository;
    private final UserRepository userRepository;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${app.ai-service-url}")
    private String aiServiceUrl;

    @Value("${app.upload-dir:uploads}")
    private String uploadDir;

    public InterviewService(
            InterviewSessionRepository interviewSessionRepository,
            UserRepository userRepository,
            RestTemplate restTemplate,
            ObjectMapper objectMapper
    ) {
        this.interviewSessionRepository = interviewSessionRepository;
        this.userRepository = userRepository;
        this.restTemplate = restTemplate;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public InterviewDtos.InterviewResponse upload(MultipartFile video, MultipartFile audio) throws IOException {
        User user = getCurrentUser();
        String storedVideoUrl = saveVideo(video);

        JsonNode analysis = callAiService(video, audio == null ? video : audio);

        InterviewSession session = new InterviewSession();
        session.setUser(user);
        session.setVideoUrl(storedVideoUrl);
        session.setTranscript(analysis.path("transcript").asText(""));
        session.setFillerEvents(analysis.path("fillerEvents").toString());
        session.setEyeContactEvents(analysis.path("eyeContactEvents").toString());

        InterviewSession saved = interviewSessionRepository.save(session);
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public InterviewDtos.InterviewResponse getById(Long id) {
        User currentUser = getCurrentUser();
        InterviewSession session = interviewSessionRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Interview session not found"));

        if (!session.getUser().getId().equals(currentUser.getId()) && currentUser.getRole() != Role.ADMIN) {
            throw new IllegalArgumentException("Access denied");
        }
        return toResponse(session);
    }

    private JsonNode callAiService(MultipartFile video, MultipartFile audio) {
        String endpoint = aiServiceUrl + "/analyze";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("video", buildResource(video));
        body.add("audio", buildResource(audio));

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(endpoint, requestEntity, String.class);
            if (response.getBody() == null) {
                return objectMapper.createObjectNode();
            }
            return objectMapper.readTree(response.getBody());
        } catch (Exception ex) {
            ObjectNode fallback = objectMapper.createObjectNode();
            fallback.put("transcript", "AI analysis unavailable");
            fallback.putArray("fillerEvents");
            fallback.putArray("eyeContactEvents");
            return fallback;
        }
    }

    private ByteArrayResource buildResource(MultipartFile file) {
        try {
            return new ByteArrayResource(file.getBytes()) {
                @Override
                public String getFilename() {
                    return file.getOriginalFilename();
                }
            };
        } catch (IOException ex) {
            throw new IllegalArgumentException("Failed to read uploaded file");
        }
    }

    private String saveVideo(MultipartFile video) {
        try {
            Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(uploadPath);

            String original = video.getOriginalFilename() == null ? "interview.webm" : video.getOriginalFilename();
            String safeName = original.replaceAll("[^a-zA-Z0-9._-]", "_");
            String filename = UUID.randomUUID() + "_" + safeName;

            Path destination = uploadPath.resolve(filename);
            Files.copy(video.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);
            return "uploads/" + filename;
        } catch (IOException ex) {
            throw new IllegalArgumentException("Failed to persist uploaded video");
        }
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public InterviewDtos.InterviewResponse toResponse(InterviewSession session) {
        return new InterviewDtos.InterviewResponse(
                session.getId(),
                session.getUser().getId(),
                session.getVideoUrl(),
                session.getTranscript(),
                session.getFillerEvents(),
                session.getEyeContactEvents(),
                session.getCreatedAt()
        );
    }
}
