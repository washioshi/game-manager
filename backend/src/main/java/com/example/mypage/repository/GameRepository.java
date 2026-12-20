package com.example.mypage.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.mypage.entity.Game;

public interface GameRepository
        extends JpaRepository<Game, Long> {
}