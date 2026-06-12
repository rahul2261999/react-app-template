import { apiClient } from '@/infrastructure/api/client'
import type { ApiResponse } from '@/shared/types/api.types'
import type { UserProfile, UpdateUserPayload } from '../types/user.types'

export async function updateUser(id: string, payload: UpdateUserPayload): Promise<UserProfile> {
  const { data } = await apiClient.patch<ApiResponse<UserProfile>>(`/users/${id}`, payload)
  return data.data
}
