'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { Usuario, UserRole } from '@/lib/types'
import { mockPai, mockFilhos } from '@/lib/mock-data'

interface AuthContextType {
  user: Usuario | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string, role: UserRole) => Promise<boolean>
  logout: () => void
  selectedFilhoId: number | null
  setSelectedFilhoId: (id: number | null) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedFilhoId, setSelectedFilhoId] = useState<number | null>(null)

  const login = useCallback(async (email: string, _password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true)
    
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock login - em producao seria uma chamada real a API
    if (role === 'pai') {
      setUser(mockPai)
      setIsLoading(false)
      return true
    } else {
      const filho = mockFilhos.find(f => f.email === email) || mockFilhos[0]
      setUser(filho)
      setSelectedFilhoId(filho.id)
      setIsLoading(false)
      return true
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setSelectedFilhoId(null)
  }, [])

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isAuthenticated: !!user, 
        isLoading, 
        login, 
        logout,
        selectedFilhoId,
        setSelectedFilhoId
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
