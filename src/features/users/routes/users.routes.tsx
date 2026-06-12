// Route declarations for the users feature — imported by the protected router
import { Route } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { UsersPage } from '../pages/UsersPage'
import { UserDetailsPage } from '../pages/UserDetailsPage'

export const UsersRoutes = (
  <>
    <Route path={ROUTES.USERS.ROOT} element={<UsersPage />} />
    <Route path={ROUTES.USERS.DETAIL} element={<UserDetailsPage />} />
  </>
)
