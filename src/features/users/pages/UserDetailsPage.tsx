// Shows full profile for a single user — reads :id from route params
import { useParams } from 'react-router-dom'
import { useUser } from '../hooks/useUser'

export function UserDetailsPage() {
  const { id = '' } = useParams<{ id: string }>()
  const { data: user, isLoading } = useUser(id)

  if (isLoading) return <div>Loading...</div>
  if (!user) return <div>User not found</div>

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{user.name}</h1>
      <p className="text-muted-foreground">{user.email}</p>
    </div>
  )
}
