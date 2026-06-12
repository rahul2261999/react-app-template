import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { UserState } from '../types/user.types'

const initialState: UserState = {
  selectedUserId: null,
}

export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    selectUser(state, { payload }: PayloadAction<string | null>) {
      state.selectedUserId = payload
    },
  },
})

export const { selectUser } = userSlice.actions
export const userReducer = userSlice.reducer
