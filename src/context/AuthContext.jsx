
import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('smartpark_user')) || null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem('smartpark_token')
  )
  const [user, setUser] = useState(getStoredUser)

  function login(loginResponse) {
    const normalizedUser = {
      id: loginResponse.userId,
      name: loginResponse.name,
      email: loginResponse.email,
      role: loginResponse.role,
    }

    localStorage.setItem('smartpark_token', loginResponse.token)
    localStorage.setItem('smartpark_user', JSON.stringify(normalizedUser))

    setToken(loginResponse.token)
    setUser(normalizedUser)
  }

  function logout() {
    localStorage.removeItem('smartpark_token')
    localStorage.removeItem('smartpark_user')

    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
