import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const UserRoleContext = createContext({
  profile: null,
  role: 'patient',
  loadingProfile: true,
})

export const UserRoleProvider = ({ children }) => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [loadingProfile, setLoadingProfile] = useState(true)

  useEffect(() => {
    if (!user) {
      setProfile(null)
      setLoadingProfile(false)
      return
    }

    setProfile(user)
    setLoadingProfile(false)
  }, [user])

  return (
    <UserRoleContext.Provider value={{ profile, role: profile?.role || 'patient', loadingProfile }}>
      {children}
    </UserRoleContext.Provider>
  )
}

export const useUserRole = () => useContext(UserRoleContext)
