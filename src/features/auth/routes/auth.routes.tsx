// Declares route entries for the auth feature — imported by the public router
import { Route } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'

export const AuthRoutes = (
  <>
    <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
    <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />
  </>
)
