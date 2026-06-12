import { Route } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { DashboardPage } from '../pages/DashboardPage'

export const DashboardRoutes = (
  <Route path={ROUTES.DASHBOARD.ROOT} element={<DashboardPage />} />
)
