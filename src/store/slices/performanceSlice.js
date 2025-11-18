import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  fps: 60,
  frameTime: 16.67,
  memoryUsage: 0,
  errors: [],
  warnings: [],
}

const performanceSlice = createSlice({
  name: 'performance',
  initialState,
  reducers: {
    updateFPS: (state, action) => {
      state.fps = action.payload
      state.frameTime = 1000 / action.payload
    },
    updateMemoryUsage: (state, action) => {
      state.memoryUsage = action.payload
    },
    addError: (state, action) => {
      state.errors.push({
        id: Date.now(),
        message: action.payload.message,
        timestamp: new Date().toISOString(),
        stack: action.payload.stack,
      })
      if (state.errors.length > 100) {
        state.errors.shift()
      }
    },
    addWarning: (state, action) => {
      state.warnings.push({
        id: Date.now(),
        message: action.payload,
        timestamp: new Date().toISOString(),
      })
      if (state.warnings.length > 50) {
        state.warnings.shift()
      }
    },
    clearErrors: (state) => {
      state.errors = []
    },
    clearWarnings: (state) => {
      state.warnings = []
    },
  },
})

export const {
  updateFPS,
  updateMemoryUsage,
  addError,
  addWarning,
  clearErrors,
  clearWarnings,
} = performanceSlice.actions

export default performanceSlice.reducer

