import { apiClient } from '@/infrastructure/api/client'
import type { RegisterPayload, AuthTokens, User } from '../types/auth.types'

interface RegisterResponse {
  user: User
  tokens: AuthTokens
}

export async function register(payload: RegisterPayload): Promise<RegisterResponse> {
  const { data } = await apiClient.post<RegisterResponse>('/auth/register', payload)
  return data
}
