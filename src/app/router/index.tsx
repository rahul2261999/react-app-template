// Composes public and protected route trees inside a BrowserRouter
import { BrowserRouter, Routes } from 'react-router-dom'
import { PublicRoutes } from './public-routes'
import { ProtectedRoutes } from './protected-routes'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {PublicRoutes}
        {ProtectedRoutes}
      </Routes>
    </BrowserRouter>
  )
}
