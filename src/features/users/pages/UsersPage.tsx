// Lists all users with search and pagination
import { useUsers } from '../hooks/useUsers'
import { UserTable } from '../components/UserTable'

export function UsersPage() {
  const { data, isLoading } = useUsers()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>
      </div>
      <UserTable users={data?.items ?? []} isLoading={isLoading} />
    </div>
  )
}
