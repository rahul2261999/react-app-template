// Configures and exports the Redux store and typed hooks
import { configureStore } from '@reduxjs/toolkit'
import { rootReducer } from './root-reducer'
import { loggerMiddleware } from './middleware'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './root-reducer'

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefault) => getDefault().concat(loggerMiddleware),
})

export type AppDispatch = typeof store.dispatch
export { type RootState }

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
