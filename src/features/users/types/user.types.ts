export interface UserProfile {
  id: string
  name: string
  email: string
  role: string
  avatarUrl?: string
  phone?: string
  department?: string
  createdAt: string
  updatedAt: string
}

export interface UserListItem {
  id: string
  name: string
  email: string
  role: string
  avatarUrl?: string
  createdAt: string
}

export interface UpdateUserPayload {
  name?: string
  phone?: string
  department?: string
  avatarUrl?: string
}

export interface UserState {
  selectedUserId: string | null
}
