// Fetches a single user profile by ID using TanStack Query
import { useQuery } from '@tanstack/react-query'
import { getUser } from '../api/get-user'

export function useUser(id: string) {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => getUser(id),
    enabled: !!id,
  })
}
