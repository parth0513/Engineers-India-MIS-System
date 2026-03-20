import { Link, useLocation } from 'react-router-dom'
import { FiHome, FiPackage, FiTrendingUp, FiShoppingCart, FiUsers, FiLogOut } from 'react-icons/fi'

const baseNavItems = [
  { label: 'Dashboard', to: '/dashboard', icon: FiHome },
  { label: 'Inventory', to: '/inventory', icon: FiPackage },
  { label: 'Production', to: '/production', icon: FiTrendingUp },
  { label: 'Sales', to: '/sales', icon: FiShoppingCart }
]

export default function Sidebar({ role, open, onClose, onLogout }) {
  const location = useLocation()
  const navItems = role === 'admin' ? [...baseNavItems, { label: 'Employees', to: '/employees', icon: FiUsers }] : baseNavItems

  function isActive(to) {
    return location.pathname === to
  }

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition md:hidden ${open ? 'block' : 'hidden'}`}
        onClick={onClose}
      />

      <aside
        className={[
          'fixed left-0 top-0 z-50 h-full w-64 bg-white shadow-sm transition-transform md:static',
          'md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
          'md:block'
        ].join(' ')}
      >
        <div className="flex h-full flex-col">
          <div className="px-4 py-5">
            <div className="text-sm font-semibold text-gray-900">Engineers India</div>
            <div className="mt-1 text-xs text-gray-500">MIS System</div>
          </div>

          <nav className="flex-1 px-2 pb-4">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.to)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={[
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',
                    active ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                  ].join(' ')}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="border-t p-3">
            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              onClick={onLogout}
            >
              <FiLogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

