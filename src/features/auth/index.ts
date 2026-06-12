// Public API for the auth feature — only export what other features need
export { authReducer } from './store/auth.slice'
export { setCredentials, logout } from './store/auth.slice'
export { useAuth } from './hooks/useAuth'
export type { User, AuthState } from './types/auth.types'
