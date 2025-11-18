import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isPlaying: false,
  score: 0,
  level: 1,
  lives: 3,
  gameTime: 0,
  isPaused: false,
  gameOver: false,
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    startGame: (state) => {
      state.isPlaying = true
      state.gameOver = false
      state.score = 0
      state.level = 1
      state.lives = 3
      state.gameTime = 0
    },
    pauseGame: (state) => {
      state.isPaused = !state.isPaused
    },
    updateScore: (state, action) => {
      state.score += action.payload
    },
    updateLevel: (state, action) => {
      state.level = action.payload
    },
    loseLife: (state) => {
      state.lives -= 1
      if (state.lives <= 0) {
        state.gameOver = true
        state.isPlaying = false
      }
    },
    updateGameTime: (state, action) => {
      state.gameTime = action.payload
    },
    endGame: (state) => {
      state.isPlaying = false
      state.gameOver = true
    },
    resetGame: (state) => {
      return initialState
    },
  },
})

export const {
  startGame,
  pauseGame,
  updateScore,
  updateLevel,
  loseLife,
  updateGameTime,
  endGame,
  resetGame,
} = gameSlice.actions

export default gameSlice.reducer

