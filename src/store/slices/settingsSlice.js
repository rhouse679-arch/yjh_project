import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  difficulty: 'normal', // easy, normal, hard
  volume: 50,
  soundEnabled: true,
  controls: {
    up: 'ArrowUp',
    down: 'ArrowDown',
    left: 'ArrowLeft',
    right: 'ArrowRight',
    shoot: 'Space',
  },
  showFPS: true,
  showDebugInfo: false,
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setDifficulty: (state, action) => {
      state.difficulty = action.payload
    },
    setVolume: (state, action) => {
      state.volume = action.payload
    },
    toggleSound: (state) => {
      state.soundEnabled = !state.soundEnabled
    },
    updateControls: (state, action) => {
      state.controls = { ...state.controls, ...action.payload }
    },
    toggleShowFPS: (state) => {
      state.showFPS = !state.showFPS
    },
    toggleShowDebugInfo: (state) => {
      state.showDebugInfo = !state.showDebugInfo
    },
  },
})

export const {
  setDifficulty,
  setVolume,
  toggleSound,
  updateControls,
  toggleShowFPS,
  toggleShowDebugInfo,
} = settingsSlice.actions

export default settingsSlice.reducer

