# 自作ゲーム管理

**作ったゲームが増えても、どれがどこまで進んでいるか迷わない。**

個人でゲームを作っている人が、自分のゲームの制作状況と公開URLを1か所で管理できるWebアプリです。

## 開発した背景
たくさんのゲームを開発していく中で、ひとつひとつの制作状況がごちゃごちゃになることがありました。
どれが企画中で、どれが公開済みなのか、どこに公開したのかをすぐに確認できず困っていました。
制作状況の確認と管理をスムーズにするために作りました。

## できること
- ログイン、ログアウト
- ゲームの登録（タイトル、制作状況、公開URL）
- 一覧表示
- 制作状況の変更（企画中、制作中、公開中、休止）
- 登録したゲームの削除

## デモ画像
本番環境にはデプロイしていないため、ローカル環境で動かした全ての画面を載せています。

| ログイン画面 | ログイン失敗 |
|---|---|
| ![ログイン画面](docs/images/login.png) | ![ログイン失敗](docs/images/login-error.png) |
| ログインIDとパスワードで認証します。ログインしていないと、ほかの画面やAPIは使えません。 | IDかパスワードが違うときは、エラーメッセージを表示します。 |

| ゲーム一覧 | 削除の確認 |
|---|---|
| ![ゲーム一覧](docs/images/game-list.png) | ![削除の確認](docs/images/delete-confirm.png) |
| 上の入力欄で登録し、下に一覧を表示します。制作状況は色分けし、「編集」から状況の変更と削除ができます。 | 間違えて消さないように、削除の前に確認を出します。 |

## 工夫した点
- 制作状況を色分けして、見た目で分かりやすくした
- 状況の変更と削除を「編集」の1つにまとめて、一覧がすっきり見えるようにした
- 間違えて消さないように、削除の前に確認を出すようにした
- パスワードは`.env`に分けて、GitHubに上げないようにした

## 苦労した点
- 制作状況を変えると、公開URLが消えてしまった。エラーが出ないので、なかなか気づけなかった。
  原因は、画面から送る項目の名前が`playUrl`ではなく、`playur1`だったことでした。
  名前を直して解決し、エラーが出なくても、画面と裏側で項目の名前がそろっているかを確認するようにしました。
- `gameResponse`と`GameResponse`のように、大文字と小文字の違いだけでエラーになった。
  エラーの赤い場所ではなく、名前を決めた行のほうが原因になることもあると学びました。

## 生成AIの使い方
- Spring BootとReactの書き方をAI（Claude）に質問しました
- AIが出した別の題材（本の管理）の見本を読み、ゲーム用の名前や項目に自分で書き換えて入力しました
- エラーが出たときは、AIに原因を一緒に探してもらいました（URLが消える問題もAIの確認で見つかりました）
- 要件定義シートとこのREADMEの下書きにも使いました

## 今後追加したい機能
- どのゲームを、どのサービスで公開しているかの表示
- 制作状況が、何月何日時点のものかの表示
- タイトルと公開URLの編集

## 使用技術
| カテゴリ | 技術 |
|---|---|
| フロントエンド | JavaScript、React、React Router、Vite |
| バックエンド | Java 21、Spring Boot、Spring Data JPA |
| 認証 | Spring Security（CSRF対策あり、パスワードはBCryptでハッシュ化） |
| データベース | MySQL 8.4（Docker） |
| その他 | Git、GitHub |

## ER図
2つのテーブルを使っています。テーブル同士のつながり（リレーション）はありません。

```mermaid
erDiagram
    games {
        BIGINT id PK "ゲームのID（自動で付く）"
        VARCHAR(50) title "タイトル（必須）"
        VARCHAR(255) status "制作状況（必須）"
        VARCHAR(255) play_url "公開URL（空でもよい）"
    }
    members {
        BIGINT id PK "会員のID（自動で付く）"
        VARCHAR(255) login_id "ログインID（必須・重複なし）"
        VARCHAR(255) password "パスワード（ハッシュ化して保存）"
        VARCHAR(255) name "名前"
        VARCHAR(255) email "メールアドレス"
        DATE birthdate "生年月日"
    }
```

## ローカル環境での起動方法
### 必要なもの
- Java 21
- Node.js 22.22 以上
- Docker Desktop

### 1. ソースコードを取得する
```bash
git clone https://github.com/washioshi/game-manager.git
cd game-manager
```

### 2. `.env`を作る
`.env.example`をコピーして`.env`を作り、「ここに自分で決めた…」と書かれた3か所を、半角英数字の値に書き換えます。
`INITIAL_MEMBER_LOGIN_ID`と`INITIAL_MEMBER_PASSWORD`が、ログインに使うIDとパスワードです。

### 3. データベース（MySQL）を起動する
```bash
docker compose up -d
```

### 4. バックエンド（Spring Boot）を起動する
IntelliJ IDEAなどで`backend`フォルダを開き、`MypageApplication.java`を実行します。
`http://localhost:8080`で起動します。

### 5. フロントエンド（React）を起動する（別のターミナルで）
```bash
cd frontend
npm install
npm run dev
```

### 6. ブラウザで開く
http://localhost:5173 を開き、`.env`で決めたIDとパスワードでログインします。

## 参考にしたもの
- 土台：[portfolio-sample](https://github.com/qianye-zhesheng/portfolio-sample)
  （ログイン、CSRF対策、`.env`の仕組みはそのまま使い、ゲーム管理の部分を追加しました）
