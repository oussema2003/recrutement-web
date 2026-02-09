import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authApi } from '../api/client'

const AuthContext = createContext(null)

const STORAGE_KEYS = { access: 'access', refresh: 'refresh', user: 'user' }

function loadStored() {
  const access = localStorage.getItem(STORAGE_KEYS.access)
  const refresh = localStorage.getItem(STORAGE_KEYS.refresh)
  const userStr = localStorage.getItem(STORAGE_KEYS.user)
  const user = userStr ? JSON.parse(userStr) : null
  return { access, refresh, user }
}

function saveStored({ access, refresh, user }) {
  if (access) localStorage.setItem(STORAGE_KEYS.access, access)
  if (refresh) localStorage.setItem(STORAGE_KEYS.refresh, refresh)
  if (user) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
}

function clearStored() {
  localStorage.removeItem(STORAGE_KEYS.access)
  localStorage.removeItem(STORAGE_KEYS.refresh)
  localStorage.removeItem(STORAGE_KEYS.user)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const setAuth = useCallback(({ access, refresh, user: u }) => {
    saveStored({ access, refresh, user: u })
    setUser(u)
  }, [])

  const logout = useCallback(async () => {
    const refresh = localStorage.getItem(STORAGE_KEYS.refresh)
    try {
      if (refresh) await authApi.logout(refresh)
    } catch (_) {}
    clearStored()
    setUser(null)
  }, [])

  const refreshToken = useCallback(async () => {
    const refresh = localStorage.getItem(STORAGE_KEYS.refresh)
    if (!refresh) return false
    try {
      const { access } = await authApi.refresh({ refresh })
      localStorage.setItem(STORAGE_KEYS.access, access)
      return true
    } catch (_) {
      clearStored()
      setUser(null)
      return false
    }
  }, [])

  useEffect(() => {
    const { access, user: u } = loadStored()
    if (u) setUser(u)
    if (!access && u) refreshToken().finally(() => setLoading(false))
    else setLoading(false)
  }, [refreshToken])

  const value = {
    user,
    loading,
    setAuth,
    logout,
    refreshToken,
    isRH: user?.role === 'RH',
    isCandidat: user?.role === 'CANDIDAT',
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
