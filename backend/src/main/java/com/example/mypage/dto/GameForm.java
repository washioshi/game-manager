package com.example.mypage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record GameForm(
        @NotBlank @Size(max = 50) String title,
        @NotBlank String status,
        String playUrl) {
}