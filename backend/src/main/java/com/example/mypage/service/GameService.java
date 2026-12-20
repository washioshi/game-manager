package com.example.mypage.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.mypage.dto.GameForm;
import com.example.mypage.dto.GameResponse;
import com.example.mypage.entity.Game;
import com.example.mypage.repository.GameRepository;

@Service
public class GameService {

    private final GameRepository gameRepository;

    public GameService(GameRepository gameRepository) {
        this.gameRepository = gameRepository;
    }

    // 一覧：全部取り出して、返す用紙に書き写す
    public List<GameResponse> getAll() {
        return gameRepository.findAll().stream()
                .map(GameResponse::from)
                .toList();
    }

    // 登録：受け取った用紙の内容を、新しい箱に入れて保存する
    public GameResponse create(GameForm form) {
        Game game = new Game();
        game.setTitle(form.title());
        game.setStatus(form.status());
        game.setPlayUrl(form.playUrl());
        Game saved = gameRepository.save(game);
        return GameResponse.from(saved);
    }
    // 削除：番号を受け取って、その1件を消す
    public void delete(Long id) {
        gameRepository.deleteById(id);
    }
    // 編集：番号で1件探して、中身を入れ替えて保存する
    public GameResponse update(Long id, GameForm form) {
        Game game = gameRepository.findById(id).orElseThrow();
        game.setTitle(form.title());
        game.setStatus(form.status());
        game.setPlayUrl(form.playUrl());
        Game saved = gameRepository.save(game);
        return GameResponse.from(saved);
    }

}