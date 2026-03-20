import { FiMenu } from 'react-icons/fi'
import { useAuth } from '../../../auth/AuthProvider'

export default function TopNavbar({ onMenuClick }) {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          onClick={onMenuClick}
        >
          <FiMenu size={20} />
        </button>

        <div>
          <div className="text-sm font-semibold text-gray-900">Engineers India MIS</div>
          <div className="text-xs text-gray-500">Production • Inventory • Sales</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {user?.role && (
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            {user.role.toUpperCase()}
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            logout()
            window.location.pathname = '/login'
          }}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Logout
        </button>
      </div>
    </header>
  )
}

