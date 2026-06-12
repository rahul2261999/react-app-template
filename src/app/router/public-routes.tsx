// Routes accessible without authentication (login, register, landing)
import { Route } from 'react-router-dom'
import { AuthLayout } from '@/app/layouts/AuthLayout'
import { ROUTES } from '@/shared/constants/routes'

export const PublicRoutes = (
  <Route element={<AuthLayout />}>
    <Route path={ROUTES.AUTH.LOGIN} element={<div>Login Page</div>} />
    <Route path={ROUTES.AUTH.REGISTER} element={<div>Register Page</div>} />
  </Route>
)
