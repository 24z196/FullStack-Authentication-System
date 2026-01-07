package com.b2b.auth.dto;

public record SignupRequest(
        String fullName,
        String email,
        String password
) {}
