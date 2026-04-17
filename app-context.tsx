"use client"

import { createContext, useContext, useState, ReactNode } from 'react'

export type UserStatus = 'السكينة' | 'التوازن' | 'القوة' | 'الأمل' | 'التعافي'
export type ShieldLevel = 1 | 2 | 3 | 4 | 5

interface User {
  id: string
  name: string
  phone?: string
  email?: string
  hideData: boolean
  status: UserStatus
  shieldLevel: ShieldLevel
  points: number
  joinDate: Date
  avatar?: string
  isRecovered?: boolean
}

interface DiagnosticAnswer {
  questionId: number
  answer: string
}

interface AppContextType {
  user: User | null
  setUser: (user: User | null) => void
  isAuthenticated: boolean
  diagnosticAnswers: DiagnosticAnswer[]
  setDiagnosticAnswers: (answers: DiagnosticAnswer[]) => void
  currentStep: 'welcome' | 'signup' | 'diagnostic' | 'result' | 'home'
  setCurrentStep: (step: 'welcome' | 'signup' | 'diagnostic' | 'result' | 'home') => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<DiagnosticAnswer[]>([])
  const [currentStep, setCurrentStep] = useState<'welcome' | 'signup' | 'diagnostic' | 'result' | 'home'>('welcome')

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated: !!user,
        diagnosticAnswers,
        setDiagnosticAnswers,
        currentStep,
        setCurrentStep,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
