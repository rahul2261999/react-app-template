import type { UserListItem } from '../../types/user.types'
import { getUserInitials } from '../../utils/user.mapper'

interface UserCardProps {
  user: UserListItem
  onClick?: (user: UserListItem) => void
}

export function UserCard({ user, onClick }: UserCardProps) {
  return (
    <div
      className="flex items-center gap-3 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 transition-colors"
      onClick={() => onClick?.(user)}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
        {user.avatarUrl
          ? <img src={user.avatarUrl} alt={user.name} className="h-full w-full rounded-full object-cover" />
          : getUserInitials(user.name)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{user.name}</p>
        <p className="truncate text-sm text-muted-foreground">{user.email}</p>
      </div>
      <span className="text-xs text-muted-foreground capitalize">{user.role}</span>
    </div>
  )
}
