// Provides current auth state and dispatch-bound auth actions
import { useAppSelector, useAppDispatch } from '@/app/store'
import { logout, setCredentials } from '../store/auth.slice'

export function useAuth() {
  const dispatch = useAppDispatch()
  const { user, token, status, error } = useAppSelector((s) => s.auth)

  return {
    user,
    token,
    status,
    error,
    isAuthenticated: !!token,
    setCredentials: (payload: Parameters<typeof setCredentials>[0]) =>
      dispatch(setCredentials(payload)),
    logout: () => dispatch(logout()),
  }
}
