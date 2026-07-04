import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import RoleBasedDashboard from '../components/layout/RoleBasedDashboard'

const DashboardPage = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="page-shell">Checking your session...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <RoleBasedDashboard />
}

export default DashboardPage