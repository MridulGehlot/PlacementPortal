package com.placement.portal.controller;

import com.placement.portal.dto.InterviewDtos;
import com.placement.portal.service.InterviewService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/interview")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping("/upload")
    public InterviewDtos.InterviewResponse upload(
            @RequestPart("video") MultipartFile video,
            @RequestPart(value = "audio", required = false) MultipartFile audio
    ) throws IOException {
        return interviewService.upload(video, audio);
    }

    @GetMapping("/{id}")
    public InterviewDtos.InterviewResponse getInterview(@PathVariable Long id) {
        return interviewService.getById(id);
    }
}
