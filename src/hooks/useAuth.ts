import { useState, useEffect } from 'react'

interface User {
  id: string
  email: string
  role: 'ADMIN' | 'MEMBER'
  tenant: {
    id: string
    slug: string
    name: string
    planType: 'FREE' | 'PRO'
  }
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // This would typically fetch current user from an API endpoint
    // For now, we\'ll simulate it
    const checkAuth = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          setLoading(false)
        }, 1000)
      } catch (error) {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  return { user, loading, setUser }
}