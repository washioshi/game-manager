package com.example.mypage.dto;

import com.example.mypage.entity.Game;

public record GameResponse(Long id, String title, String status, String playUrl) {

    public static GameResponse from(Game game) {
        return new GameResponse(
                game.getId(),
                game.getTitle(),
                game.getStatus(),
                game.getPlayUrl());
    }
}