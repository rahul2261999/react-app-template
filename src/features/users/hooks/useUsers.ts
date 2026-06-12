// Fetches paginated user list using TanStack Query
import { useQuery } from '@tanstack/react-query'
import { getUsers, type GetUsersParams } from '../api/get-users'

export function useUsers(params?: GetUsersParams) {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => getUsers(params),
  })
}
