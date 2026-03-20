import { useLocation, Navigate } from 'react-router-dom'
import { useAuth } from './AuthProvider'

export default function ProtectedRoute({ children, roles }) {
  const location = useLocation()
  const { user, authLoading } = useAuth()

  if (authLoading) {
    return (
      <div className="p-6 text-sm text-gray-600">
        Loading authentication...
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return (
      <div className="p-6">
        <div className="rounded border border-red-200 bg-red-50 p-4 text-red-700">
          Forbidden: you do not have access to this page.
        </div>
      </div>
    )
  }

  return children
}

