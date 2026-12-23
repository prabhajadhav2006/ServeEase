
import { useEffect, useState } from 'react'
import AuthContext from './authContext.js'

const DEMO_ACCOUNTS = [
  {
    email: 'customer@serveease.demo',
    password: 'customer123',
    name: 'Demo Customer',
    role: 'customer',
  },
  {
    email: 'provider@serveease.demo',
    password: 'provider123',
    name: 'Demo Provider',
    role: 'provider',
  },
  {
    email: 'admin@serveease.demo',
    password: 'admin123',
    name: 'Demo Admin',
    role: 'admin',
  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('serveease_demo_user')
      return savedUser ? JSON.parse(savedUser) : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('serveease_demo_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('serveease_demo_user')
    }
  }, [user])

  const login = (email, password) => {
    const account = DEMO_ACCOUNTS.find(
      (item) =>
        item.email === email.trim().toLowerCase() &&
        item.password === password
    )

    if (!account) {
      return {
        success: false,
        message: 'Invalid demo email or password.',
      }
    }

    const loggedInUser = {
      name: account.name,
      email: account.email,
      role: account.role,
    }

    setUser(loggedInUser)

    return {
      success: true,
      user: loggedInUser,
    }
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

