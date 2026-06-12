import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthState, User } from '../types/auth.types'

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'idle',
  error: null,
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, { payload }: PayloadAction<{ user: User; token: string }>) {
      state.user = payload.user
      state.token = payload.token
      state.status = 'succeeded'
    },
    logout(state) {
      state.user = null
      state.token = null
      state.status = 'idle'
      state.error = null
    },
    setAuthError(state, { payload }: PayloadAction<string>) {
      state.error = payload
      state.status = 'failed'
    },
  },
})

export const { setCredentials, logout, setAuthError } = authSlice.actions
export const authReducer = authSlice.reducer
