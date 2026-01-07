package com.b2b.auth.dto;

public record LoginRequest(
        String email,
        String password
) {}
