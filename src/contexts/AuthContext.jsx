import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const MOCK_USER = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'sincere@april.biz',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bret',
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(MOCK_USER)

  const logout = () => setUser(null)
  const login = () => setUser(MOCK_USER)

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
