import { configureStore } from '@reduxjs/toolkit'
import gameReducer from './slices/gameSlice'
import performanceReducer from './slices/performanceSlice'
import leaderboardReducer from './slices/leaderboardSlice'
import settingsReducer from './slices/settingsSlice'

export const store = configureStore({
  reducer: {
    game: gameReducer,
    performance: performanceReducer,
    leaderboard: leaderboardReducer,
    settings: settingsReducer,
  },
})

