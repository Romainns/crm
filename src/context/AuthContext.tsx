import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { mockUsers } from '../data/mockUsers'
import type { AuthUser, LoginCredentials } from '../types/auth'

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const login = ({ email, password }: LoginCredentials) => {
    const matchedUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    )

    if (!matchedUser) return false

    const { password: _password, ...safeUser } = matchedUser
    setUser(safeUser)
    return true
  }

  const logout = () => {
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}