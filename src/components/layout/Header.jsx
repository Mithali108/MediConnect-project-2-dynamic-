import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { logout } from '../../services/authService'

const Header = () => {
  const navigate = useNavigate()
  const { user, setUser } = useAuth()

  const handleLogout = async () => {
    await logout()
    setUser(null)
    navigate('/login')
  }

  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">MediConnect</Link>
      </div>

      <nav className="main-nav">
        <Link to="/">Home</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/appointments">Appointments</Link>
        <Link to="/records">Medical Records</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <div className="nav-actions">
        <button type="button" className="nav-button" onClick={user ? handleLogout : () => navigate('/login')}>
          {user ? 'Logout' : 'Login'}
        </button>
        <Link to="/doctors" className="nav-button">
          Find a doctor
        </Link>
      </div>
    </header>
  )
}

export default Header
