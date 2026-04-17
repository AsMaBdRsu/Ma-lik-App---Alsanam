"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NicknameScreenProps {
  onComplete: (nickname: string) => void
  onBack: () => void
}

export function NicknameScreen({ onComplete, onBack }: NicknameScreenProps) {
  const [nickname, setNickname] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)

  const handleContinue = () => {
    if (nickname.trim() || isAnonymous) {
      onComplete(isAnonymous ? 'ليكر' : nickname.trim())
    }
  }

  return (
    <div className="min-h-screen bg-background px-6 py-8 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={onBack}
          className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
        >
          <ArrowRight className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex gap-1">
          {[1, 2, 3, 4].map((i) => (
            <div 
              key={i} 
              className={cn(
                "w-2 h-2 rounded-full",
                i <= 2 ? "bg-[#1E88C3]" : "bg-muted"
              )} 
            />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-[#1E88C3]/20 to-[#306754]/20 mb-4">
          <Heart className="w-8 h-8 text-[#1E88C3]" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          خلنا نتعرف عليك
        </h1>
        <p className="text-muted-foreground">
          سؤال بسيط وبنكمل
        </p>
      </motion.div>

      <div className="flex-1 flex flex-col justify-center">
        {/* Only ONE question: Nickname */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <label className="block text-xl font-bold text-foreground text-center mb-4">
            وش تحب ندلعك؟
          </label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="مثال: أبو فهد، سوسو، حبيبي..."
            disabled={isAnonymous}
            className={cn(
              "w-full p-5 rounded-2xl bg-card border-2 text-foreground text-lg text-center placeholder:text-muted-foreground focus:border-[#1E88C3] focus:ring-2 focus:ring-[#1E88C3]/20 outline-none transition-all",
              isAnonymous ? "border-muted opacity-50" : "border-border"
            )}
            dir="rtl"
          />
          
          {/* Anonymous Option */}
          <button
            onClick={() => setIsAnonymous(!isAnonymous)}
            className={cn(
              "w-full flex items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all",
              isAnonymous
                ? "border-[#F1BC9A] bg-[#F1BC9A]/10"
                : "border-border hover:border-[#F1BC9A]/50"
            )}
          >
            <div className={cn(
              "w-6 h-6 rounded-full border-2 flex items-center justify-center",
              isAnonymous ? "border-[#F1BC9A] bg-[#F1BC9A]" : "border-muted-foreground"
            )}>
              {isAnonymous && <Check className="w-4 h-4 text-white" />}
            </div>
            <span className="font-medium text-foreground">أفضل أكون مجهول الهوية</span>
          </button>
        </motion.div>
      </div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={handleContinue}
        disabled={!nickname.trim() && !isAnonymous}
        className={cn(
          "w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all mt-6",
          (nickname.trim() || isAnonymous)
            ? "bg-[#1E88C3] text-white hover:bg-[#1E88C3]/90"
            : "bg-muted text-muted-foreground cursor-not-allowed"
        )}
      >
        استمرار
      </motion.button>
    </div>
  )
}
