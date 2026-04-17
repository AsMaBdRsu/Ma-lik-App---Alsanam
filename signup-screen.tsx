"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, Eye, EyeOff, ArrowLeft, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SignupScreenProps {
  onComplete: (data: { contact: string; hideData: boolean }) => void
  onBack: () => void
}

export function SignupScreen({ onComplete, onBack }: SignupScreenProps) {
  const [method, setMethod] = useState<'phone' | 'email'>('phone')
  const [contact, setContact] = useState('')
  const [hideData, setHideData] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (contact && password) {
      onComplete({ contact, hideData })
    }
  }

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-xl hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">إنشاء حساب</h1>
        <div className="w-10" />
      </div>

      {/* Progress indicator */}
      <div className="flex gap-2 mb-8">
        <div className="flex-1 h-1.5 rounded-full bg-primary" />
        <div className="flex-1 h-1.5 rounded-full bg-muted" />
        <div className="flex-1 h-1.5 rounded-full bg-muted" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1"
      >
        {/* Method Toggle */}
        <div className="flex gap-2 p-1.5 bg-muted rounded-2xl mb-8">
          <button
            onClick={() => setMethod('phone')}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium",
              method === 'phone' 
                ? "bg-card text-foreground shadow-sm" 
                : "text-muted-foreground"
            )}
          >
            <Phone className="w-5 h-5" />
            <span>رقم الجوال</span>
          </button>
          <button
            onClick={() => setMethod('email')}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium",
              method === 'email' 
                ? "bg-card text-foreground shadow-sm" 
                : "text-muted-foreground"
            )}
          >
            <Mail className="w-5 h-5" />
            <span>البريد الإلكتروني</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Input */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              {method === 'phone' ? 'رقم الجوال' : 'البريد الإلكتروني'}
            </label>
            <div className="relative">
              <input
                type={method === 'phone' ? 'tel' : 'email'}
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={method === 'phone' ? '05xxxxxxxx' : 'example@email.com'}
                className="w-full py-4 px-5 pr-12 rounded-2xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                dir={method === 'phone' ? 'ltr' : 'ltr'}
              />
              {method === 'phone' ? (
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              ) : (
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              )}
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                className="w-full py-4 px-5 pr-12 rounded-2xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/50">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="font-medium text-foreground">إخفاء بياناتي</span>
            </div>
            <button
              type="button"
              onClick={() => setHideData(!hideData)}
              className={cn(
                "w-14 h-8 rounded-full transition-all relative",
                hideData ? "bg-primary" : "bg-muted"
              )}
            >
              <div
                className={cn(
                  "absolute top-1 w-6 h-6 rounded-full bg-white shadow-sm transition-all",
                  hideData ? "right-1" : "right-7"
                )}
              />
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            عند تفعيل هذا الخيار، ستكون بياناتك مخفية عن المستخدمين الآخرين
          </p>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            disabled={!contact || !password}
            className={cn(
              "w-full py-4 rounded-2xl font-semibold text-lg transition-all",
              contact && password
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            متابعة
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}
