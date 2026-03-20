import { useState } from 'react'
import Sidebar from './Sidebar'
import TopNavbar from './TopNavbar'
import { useAuth } from '../../../auth/AuthProvider'

export default function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        role={user?.role}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={() => {
          logout()
          window.location.pathname = '/login'
        }}
      />

      <div className="flex">
        {/* Desktop padding-left matches sidebar width */}
        <div className="hidden w-64 md:block" />

        <div className="min-w-0 flex-1">
          <TopNavbar onMenuClick={() => setSidebarOpen(true)} />
          <div className="px-4 py-4">{children}</div>
        </div>
      </div>
    </div>
  )
}

