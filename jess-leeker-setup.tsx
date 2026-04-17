"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain } from 'lucide-react'
import { cn } from '@/lib/utils'

interface JessLeekerSetupProps {
  isOpen: boolean
  onComplete: (frequency: 'weekly' | 'monthly') => void
}

const SETUP_COMPLETE_KEY = 'jessleeker_setup_complete'

export function JessLeekerSetup({ isOpen, onComplete }: JessLeekerSetupProps) {
  const [frequency, setFrequency] = useState<'weekly' | 'monthly'>('weekly')

  const handleSelectFrequency = (freq: 'weekly' | 'monthly') => {
    setFrequency(freq)
    // Save setup completion to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem(SETUP_COMPLETE_KEY, 'true')
      localStorage.setItem('jessleeker_frequency', freq)
    }
    onComplete(freq)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="min-h-screen flex flex-col items-center justify-center p-6"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-[#1E88C3] to-[#306754] flex items-center justify-center mb-6 shadow-xl shadow-[#1E88C3]/30"
          >
            <Brain className="w-12 h-12 text-white" />
          </motion.div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-foreground mb-4">جسّليكر</h1>

          {/* Description */}
          <p className="text-lg text-muted-foreground text-center max-w-sm mb-8 leading-relaxed">
            مرحباً بك، اختر روتينك المفضل لمتابعة حالتك:
          </p>

          {/* Frequency Buttons - Side by Side */}
          <div className="flex gap-4 w-full max-w-sm">
            <button
              onClick={() => handleSelectFrequency('weekly')}
              className={cn(
                "flex-1 py-5 px-6 rounded-2xl border-2 font-bold text-lg transition-all",
                frequency === 'weekly'
                  ? "border-[#1E88C3] bg-[#1E88C3] text-white shadow-lg shadow-[#1E88C3]/30"
                  : "border-border bg-card text-foreground hover:border-[#1E88C3]/50"
              )}
            >
              أسبوعي
            </button>
            <button
              onClick={() => handleSelectFrequency('monthly')}
              className={cn(
                "flex-1 py-5 px-6 rounded-2xl border-2 font-bold text-lg transition-all",
                frequency === 'monthly'
                  ? "border-[#1E88C3] bg-[#1E88C3] text-white shadow-lg shadow-[#1E88C3]/30"
                  : "border-border bg-card text-foreground hover:border-[#1E88C3]/50"
              )}
            >
              شهري
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// Helper to check if setup is complete
export function isJessLeekerSetupComplete(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(SETUP_COMPLETE_KEY) === 'true'
}
