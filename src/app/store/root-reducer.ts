// Combines all feature slice reducers into a single root reducer
import { combineReducers } from '@reduxjs/toolkit'
import { authReducer } from '@/features/auth/store/auth.slice'
import { userReducer } from '@/features/users/store/user.slice'

export const rootReducer = combineReducers({
  auth: authReducer,
  users: userReducer,
})

export type RootState = ReturnType<typeof rootReducer>
