import { apiClient } from '@/infrastructure/api/client'
import type { ApiResponse, PaginatedResponse } from '@/shared/types/api.types'
import type { UserListItem } from '../types/user.types'

export interface GetUsersParams {
  page?: number
  pageSize?: number
  search?: string
}

export async function getUsers(params?: GetUsersParams): Promise<PaginatedResponse<UserListItem>> {
  const { data } = await apiClient.get<ApiResponse<PaginatedResponse<UserListItem>>>('/users', { params })
  return data.data
}
