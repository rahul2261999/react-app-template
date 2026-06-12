import { apiClient } from '@/infrastructure/api/client'
import type { ApiResponse } from '@/shared/types/api.types'
import type { UserProfile } from '../types/user.types'

export async function getUser(id: string): Promise<UserProfile> {
  const { data } = await apiClient.get<ApiResponse<UserProfile>>(`/users/${id}`)
  return data.data
}
