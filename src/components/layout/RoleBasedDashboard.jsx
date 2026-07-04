import { useUserRole } from '../../context/UserRoleContext'
import PatientDashboardPage from '../../pages/PatientDashboardPage'
import DoctorDashboardPage from '../../pages/DoctorDashboardPage'

const RoleBasedDashboard = () => {
  const { role, loadingProfile } = useUserRole()

  if (loadingProfile) {
    return <div className="page-shell">Loading dashboard...</div>
  }

  return role === 'doctor' ? <DoctorDashboardPage /> : <PatientDashboardPage />
}

export default RoleBasedDashboard
