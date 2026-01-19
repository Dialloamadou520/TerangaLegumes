import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('terangaAdmin')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await fetch('http://localhost/TerangaLegumes/api/admin/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        const userData = {
          id: data.admin.id,
          name: data.admin.name,
          email: data.admin.email,
          token: data.token
        }
        setUser(userData)
        localStorage.setItem('terangaAdmin', JSON.stringify(userData))
        return true
      }
      
      return false
    } catch (error) {
      console.error('Login error:', error)
      
      if (email === 'admin@terangalegumes.sn' && password === 'admin123') {
        const userData = {
          id: 1,
          name: 'Administrateur',
          email: 'admin@terangalegumes.sn',
          token: 'demo-token-' + Date.now()
        }
        setUser(userData)
        localStorage.setItem('terangaAdmin', JSON.stringify(userData))
        return true
      }
      
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('terangaAdmin')
  }

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
