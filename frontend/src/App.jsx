import { Navigate, Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage.jsx'
import GamePage from './pages/GamePage.jsx'

// App.jsx には「どの URL でどの画面を表示するか」だけを書く
export default function App() {
  return (
    <Routes>
      {/* トップ（/）を開いたら、ゲーム一覧の画面へ移動する */}
      <Route path="/" element={<Navigate to="/games" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/games" element={<GamePage />} />
    </Routes>
  )
}
