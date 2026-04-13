package com.placement.portal.dto;

public class UserDtos {

    public record UserResponse(
            Long id,
            String name,
            String email,
            String role,
            boolean isVerified
    ) {}
}
