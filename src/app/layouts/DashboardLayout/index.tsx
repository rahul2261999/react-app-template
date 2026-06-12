// Shell for dashboard views — includes stats header strip above <Outlet>
import { Outlet } from 'react-router-dom'

export function DashboardLayout() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-4 gap-4">{/* Stat cards */}</div>
      <Outlet />
    </div>
  )
}
