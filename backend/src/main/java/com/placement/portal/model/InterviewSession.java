package com.placement.portal.model;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Entity
@Table(name = "interview_sessions")
public class InterviewSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String videoUrl;

    @Column(columnDefinition = "TEXT")
    private String transcript;

    @Column(columnDefinition = "TEXT")
    private String fillerEvents;

    @Column(columnDefinition = "TEXT")
    private String eyeContactEvents;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getTranscript() {
        return transcript;
    }

    public void setTranscript(String transcript) {
        this.transcript = transcript;
    }

    public String getFillerEvents() {
        return fillerEvents;
    }

    public void setFillerEvents(String fillerEvents) {
        this.fillerEvents = fillerEvents;
    }

    public String getEyeContactEvents() {
        return eyeContactEvents;
    }

    public void setEyeContactEvents(String eyeContactEvents) {
        this.eyeContactEvents = eyeContactEvents;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
