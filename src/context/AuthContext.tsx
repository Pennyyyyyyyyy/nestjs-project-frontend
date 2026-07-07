import { createContext, useContext, useState, ReactNode } from 'react'
import type { User } from '../api/auth'

type AuthContextValue = {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  signIn: (token: string, user: User) => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    sessionStorage.getItem('accessToken'),
  )
  const [user, setUser] = useState<User | null>(() => {
    const raw = sessionStorage.getItem('user')
    return raw ? (JSON.parse(raw) as User) : null
  })

  const signIn = (newToken: string, newUser: User) => {
    sessionStorage.setItem('accessToken', newToken)
    sessionStorage.setItem('user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }

  const signOut = () => {
    sessionStorage.removeItem('accessToken')
    sessionStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated: !!token, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}