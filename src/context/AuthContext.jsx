import { createContext, useContext, useEffect, useState } from 'react'
import { getCurrentDemoUser } from '../services/authService'

const AuthContext = createContext({
  user: null,
  loading: true,
  setUser: () => {},
})

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(() => getCurrentDemoUser())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setUserState(getCurrentDemoUser())
    setLoading(false)
  }, [])

  const setUser = (nextUser) => {
    setUserState(nextUser)
  }

  return (
    <AuthContext.Provider value={{ user, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
