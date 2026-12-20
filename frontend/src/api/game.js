import { apiGet, apiPostJson } from './client.js'

// 一覧をもらう
export function getGames() {
  return apiGet('/api/games')
}

// 1件登録する。form は { title, status, playUrl }
export function createGame(form) {
  return apiPostJson('/api/games', form)
}

// 1件消す
export function deleteGame(id) {
  return apiPostJson(`/api/games/${id}/delete`, {})
}

// 1件直す
export function updateGame(id, form) {
  return apiPostJson(`/api/games/${id}/update`, form)
}