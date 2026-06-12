import { Route } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { OrdersPage } from '../pages/OrdersPage'

export const OrdersRoutes = (
  <Route path={ROUTES.ORDERS.ROOT} element={<OrdersPage />} />
)
