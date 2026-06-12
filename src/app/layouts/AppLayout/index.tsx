// Shell for authenticated pages — renders top nav, sidebar, and <Outlet>
import { Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-64 border-r bg-muted/40">{/* Sidebar */}</aside>
      <div className="flex flex-1 flex-col overflow-auto">
        <header className="h-14 border-b px-6 flex items-center">{/* Top nav */}</header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
