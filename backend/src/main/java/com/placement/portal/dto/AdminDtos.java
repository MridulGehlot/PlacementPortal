package com.placement.portal.dto;

public class AdminDtos {

    public record EmailVerificationSettingsResponse(boolean enabled) {}

    public record UpdateEmailVerificationRequest(boolean enabled) {}
}
