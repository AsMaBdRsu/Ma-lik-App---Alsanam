"use client"

import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Heart,
  ArrowRight,
  Accessibility,
  Users
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface UserTypeScreenProps {
  onSelect: (type: 'ordinary' | 'inspiration') => void
  onBack: () => void
}

export function UserTypeScreen({ onSelect, onBack }: UserTypeScreenProps) {
  return (
    <div className="min-h-screen bg-background px-6 py-8 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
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
                i <= 1 ? "bg-[#1E88C3]" : "bg-muted"
              )} 
            />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Greeting & Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F1BC9A]/20 text-[#F1BC9A] mb-4">
          <span className="font-medium">تو ما نور المكان يا ليكر</span>
          <span className="text-xl">🤩</span>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-3">
          هل أنت ليكر طموح أم ليكر ملهم؟
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          اختر نوع حسابك لنقدم لك تجربة مخصصة
        </p>
      </motion.div>

      {/* Options */}
      <div className="flex-1 flex flex-col gap-4">
        {/* High Ambition (Ordinary) */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => onSelect('ordinary')}
          className="group p-6 rounded-3xl bg-card border-2 border-border hover:border-primary transition-all text-right"
        >
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20 transition-colors">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground mb-2">
                ليكر طموح
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                للأشخاص الذين يسعون للتعافي والنمو النفسي وتجاوز التحديات
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-xs text-primary font-medium">الفئة العمرية: 18+</span>
              </div>
            </div>
          </div>
        </motion.button>

        {/* Inspiration (Elderly / People of Determination) */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => onSelect('inspiration')}
          className="group p-6 rounded-3xl bg-card border-2 border-border hover:border-secondary transition-all text-right"
        >
          <div className="flex items-start gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/10 group-hover:from-secondary/30 group-hover:to-secondary/20 transition-colors">
              <Heart className="w-8 h-8 text-secondary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground mb-2">
                ليكر ملهم
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                لكبار السن وذوي الهمم العالية الذين يلهموننا بصمودهم وقوتهم
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Accessibility className="w-4 h-4 text-secondary" />
                <span className="text-xs text-secondary font-medium">دعم كامل للوصول</span>
              </div>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Info Note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center text-sm text-muted-foreground mt-6"
      >
        يمكنك تغيير نوع حسابك لاحقاً من الإعدادات
      </motion.p>
    </div>
  )
}
