import { apiClient } from '@/infrastructure/api/client'
import type { LoginPayload, AuthTokens, User } from '../types/auth.types'

interface LoginResponse {
  user: User
  tokens: AuthTokens
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>('/auth/login', payload)
  return data
}
