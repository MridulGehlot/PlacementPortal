package com.placement.portal.dto;

import java.time.Instant;

public class InterviewDtos {

    public record InterviewResponse(
            Long id,
            Long userId,
            String videoUrl,
            String transcript,
            String fillerEvents,
            String eyeContactEvents,
            Instant createdAt
    ) {}
}
