import { apiClient } from '@/infrastructure/api/client'

export async function logoutApi(): Promise<void> {
  await apiClient.post('/auth/logout')
}
