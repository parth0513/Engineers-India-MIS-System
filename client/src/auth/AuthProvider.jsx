import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { login as loginApi, register as registerApi } from '../services/authService'

const AuthContext = createContext(null)

function base64UrlDecode(input) {
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/')
  const padLength = (4 - (base64.length % 4)) % 4
  const padded = base64 + '='.repeat(padLength)
  const decoded = atob(padded)
  // Handle UTF-8 payloads.
  const jsonPayload = decodeURIComponent(
    decoded
      .split('')
      .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join('')
  )
  return JSON.parse(jsonPayload)
}

function decodeToken(token) {
  try {
    const payload = token.split('.')[1]
    return base64UrlDecode(payload)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [authLoading, setAuthLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      const decoded = decodeToken(token)
      if (decoded) {
        setUser({
          id: decoded.sub,
          role: decoded.role
        })
      } else {
        localStorage.removeItem('token')
      }
    }
    setAuthLoading(false)
  }, [])

  const value = useMemo(() => {
    return {
      user,
      isAuthenticated: !!user,
      authLoading,
      login: async ({ email, password }) => {
        const res = await loginApi({ email, password })
        localStorage.setItem('token', res.data.token)
        setUser(res.data.user)
        return res.data
      },
      register: async ({ name, email, password }) => {
        const res = await registerApi({ name, email, password })
        // Backend register returns user data but not a token; user must login next.
        return res.data
      },
      logout: () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
      }
    }
  }, [user, authLoading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}

