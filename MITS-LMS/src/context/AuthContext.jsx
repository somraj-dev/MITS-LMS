import { useState } from 'react'
import { mockUsers } from '../data/mockUsers'
import { AuthContext } from './useAuth'

const STORAGE_KEY = 'mits_lms_demo_user'

function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

/**
 * Provides frontend-only demo authentication state across routes.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  function login(role, identifier, password) {
    const trimmedId = identifier.trim()
    if (!trimmedId || !password) {
      return { ok: false, error: 'Please enter both credentials to continue.' }
    }

    const candidates = mockUsers[role] ?? []
    const matched = candidates.find(
      (entry) =>
        entry.id.toLowerCase() === trimmedId.toLowerCase() &&
        entry.password === password,
    )

    if (!matched) {
      return {
        ok: false,
        error: 'Invalid demo credentials for the selected role.',
      }
    }

    const sessionUser = {
      id: matched.id,
      name: matched.name,
      department: matched.department,
      role: matched.role,
    }

    setUser(sessionUser)
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(sessionUser))
    } catch {
      // Ignore storage failures in restricted browser environments.
    }

    return { ok: true, user: sessionUser }
  }

  function logout() {
    setUser(null)
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage failures in restricted browser environments.
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
