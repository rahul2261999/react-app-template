// Routes that require an authenticated session — redirects to /login if no token
import { Navigate, Route } from 'react-router-dom'
import { useAppSelector } from '@/app/store'
import { AppLayout } from '@/app/layouts/AppLayout'
import { ROUTES } from '@/shared/constants/routes'

function AuthGuard({ children }: { children: React.ReactNode }) {
  const token = useAppSelector((state) => state.auth.token)
  if (!token) return <Navigate to={ROUTES.AUTH.LOGIN} replace />
  return <>{children}</>
}

export const ProtectedRoutes = (
  <Route
    element={
      <AuthGuard>
        <AppLayout />
      </AuthGuard>
    }
  >
    {/* Add protected child routes here */}
  </Route>
)
