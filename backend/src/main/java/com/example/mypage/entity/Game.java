package com.example.mypage.entity;

import jakarta.persistence.*;
        import lombok.Getter;
import lombok.Setter;

@Entity                  // データベースに保存するもの、という印
@Table(name = "games")   // 保存先の表の名前
@Getter                  // 値を読めるようにする
@Setter                  // 値を入れられるようにする
public class Game {

    @Id                  // 1件ずつ区別する番号
    @GeneratedValue(strategy = GenerationType.IDENTITY) // 番号は自動で付く
    private Long id;

    @Column(nullable = false, length = 50) // 空はダメ、50文字まで
    private String title;

    @Column(nullable = false) // 空はダメ
    private String status;

    private String playUrl; // 何も付けなければ空でもよい
}