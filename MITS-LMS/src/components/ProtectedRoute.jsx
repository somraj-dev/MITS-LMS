import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getRoleConfig } from '../data/rolesData'

/**
 * Restricts route access to an authenticated demo user matching allowedRole.
 */
function ProtectedRoute({ allowedRole }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/roles" replace />
  }

  if (user.role !== allowedRole) {
    const ownDashboard = getRoleConfig(user.role)?.dashboardPath ?? '/roles'
    return <Navigate to={ownDashboard} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
