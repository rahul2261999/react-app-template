import { render, screen } from '@testing-library/react'
import { UserCard } from './UserCard'
import type { UserListItem } from '../../types/user.types'

const mockUser: UserListItem = {
  id: '1',
  name: 'Alice Smith',
  email: 'alice@example.com',
  role: 'admin',
  createdAt: '2024-01-01T00:00:00Z',
}

describe('UserCard', () => {
  it('renders user name and email', () => {
    render(<UserCard user={mockUser} />)
    expect(screen.getByText('Alice Smith')).toBeInTheDocument()
    expect(screen.getByText('alice@example.com')).toBeInTheDocument()
  })

  it('renders initials when no avatarUrl', () => {
    render(<UserCard user={mockUser} />)
    expect(screen.getByText('AS')).toBeInTheDocument()
  })

  it('calls onClick with user when clicked', async () => {
    const onClick = vi.fn()
    render(<UserCard user={mockUser} onClick={onClick} />)
    screen.getByText('Alice Smith').closest('div')!.click()
    expect(onClick).toHaveBeenCalledWith(mockUser)
  })
})
