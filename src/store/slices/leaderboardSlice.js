import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  scores: JSON.parse(localStorage.getItem('leaderboard') || '[]'),
  feedback: [],
}

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState,
  reducers: {
    addScore: (state, action) => {
      const newScore = {
        id: Date.now(),
        score: action.payload.score,
        level: action.payload.level,
        time: action.payload.time,
        date: new Date().toISOString(),
        playerName: action.payload.playerName || '익명',
      }
      state.scores.push(newScore)
      state.scores.sort((a, b) => b.score - a.score)
      state.scores = state.scores.slice(0, 100) // 상위 100개만 유지
      localStorage.setItem('leaderboard', JSON.stringify(state.scores))
    },
    addFeedback: (state, action) => {
      state.feedback.push({
        id: Date.now(),
        rating: action.payload.rating,
        comment: action.payload.comment,
        timestamp: new Date().toISOString(),
      })
    },
  },
})

export const { addScore, addFeedback } = leaderboardSlice.actions

export default leaderboardSlice.reducer

