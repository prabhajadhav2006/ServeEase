
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
const roleHome = {
  customer: '/customer',
  provider: '/provider',
  admin: '/admin',
}

export default function ProtectedRoute({ allowedRole, children }) {
  const { user } = useAuth()

  // Redirect users who are not logged in.
  if (!user) {
    return <Navigate to="/auth/login" replace />
  }

  // Redirect users who do not have permission for this portal.
  if (user.role !== allowedRole) {
    return <Navigate to={roleHome[user.role] || '/'} replace />
  }

  return children
}
