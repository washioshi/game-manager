package com.example.mypage.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mypage.dto.GameForm;
import com.example.mypage.dto.GameResponse;
import com.example.mypage.service.GameService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/games")
public class GameController {

    private final GameService gameService;

    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    // 一覧ちょうだい
    @GetMapping
    public List<GameResponse> list() {
        return gameService.getAll();
    }

    // これを登録して
    @PostMapping
    public GameResponse create(@Valid @RequestBody GameForm form) {
        return gameService.create(form);
    }
    // これを消して
    @PostMapping("/{id}/delete")
    public void delete(@PathVariable Long id) {
        gameService.delete(id);
    }
    // これを直して
    @PostMapping("/{id}/update")
    public GameResponse update(@PathVariable Long id, @Valid @RequestBody GameForm form) {
        return gameService.update(id, form);
    }
}