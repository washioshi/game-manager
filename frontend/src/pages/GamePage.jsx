import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { getAuthStatus } from '../api/auth.js'
import { createGame, deleteGame, getGames, updateGame } from '../api/game.js'
import Header from '../components/Header.jsx'
// 入力欄を空にした状態
const emptyForm = { title: '', status: '', playUrl: '' }

export default function GamePage() {
  const navigate = useNavigate()
  const [loginId, setLoginId] = useState('')
  const [games, setGames] = useState([])
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState(emptyForm)

  // 画面を開いたときに一覧をもらう
  useEffect(() => {
    async function load() {
      try {
        const auth = await getAuthStatus()
        if (!auth.loggedIn) {
          navigate('/login')
          return
        }
        setLoginId(auth.loginId)
        setGames(await getGames())
      } catch {
        setErrorMessage('一覧を取得できませんでした。')
      }
    }
    load()
  }, [navigate])

  // 登録ボタンを押したとき
  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    try {
      const saved = await createGame(form)
      setGames([...games, saved])
      setForm(emptyForm)
    } catch {
      setErrorMessage('登録できませんでした。入力内容を確認してください。')
    }
  }

    // 削除ボタンを押したとき
  async function handleDelete(game) {
    if (!window.confirm(`「${game.title}」を削除しますか？`)) return
    setErrorMessage('')
    try {
      await deleteGame(game.id)
      setGames(games.filter((b) => b.id !== game.id))
    } catch {
      setErrorMessage('削除できませんでした。')
    }
  }

    // 編集の一覧から選んだとき
  async function handleEdit(game, choice) {
    if (choice === '削除') {
      handleDelete(game)
      return
    }
    setErrorMessage('')
    try {
      const saved = await updateGame(game.id, {
        title: game.title, status: choice, playUrl: game.playUrl,
      })
      setGames(games.map((b) => (b.id === saved.id ? saved : b)))
    } catch {
      setErrorMessage('変更できませんでした。')
    }
  }

  return (
    <>
      <Header loginId={loginId} />
      <main className="container">
        <h1>ゲーム一覧</h1>
        <form onSubmit={handleSubmit}>
          <label>
            ゲームのタイトル
            <input value={form.title} maxLength={50} required
              onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </label>
          <label>
            制作状況
            <select value={form.status} required
              onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="">選んでください</option>
              <option>企画中</option>
              <option>制作中</option>
              <option>公開中</option>
              <option>休止</option>
            </select>
          </label>
          <label>
            ゲームのURL（なくてもよい）
            <input type="url" value={form.playUrl}
              onChange={(e) => setForm({ ...form, playUrl: e.target.value })} />
          </label>
          <button type="submit">登録する</button>
        </form>
        {errorMessage && <p className="error">{errorMessage}</p>}
        {games.length === 0 && <p>まだ登録がありません。</p>}
        <ul className="list">
          {games.map((game) => (
            <li key={game.id}>
              {game.title}<span className="badge" data-status={game.status}>{game.status}</span>
              {game.playUrl && <a href={game.playUrl}>開く</a>}
                            <select className="edit" value="" aria-label="編集"
                onChange={(e) => handleEdit(game, e.target.value)}>
                <option value="" hidden>編集</option>
                <optgroup label="制作状況の変更">
                  <option>企画中</option>
                  <option>制作中</option>
                  <option>公開中</option>
                  <option>休止</option>
                </optgroup>
                <option>削除</option>
              </select>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}