"use client"

import { motion } from 'framer-motion'
import { Shield, Star, Crown, Gem, Award, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ShieldIntroScreenProps {
  onContinue: () => void
}

const shieldLevels = [
  {
    level: 1,
    name: 'الدرع الخشبي',
    nameEn: 'Wooden',
    points: 0,
    icon: Shield,
    gradient: 'from-amber-700 via-amber-600 to-amber-800',
    glowColor: 'rgba(180, 83, 9, 0.4)',
    description: 'بداية رحلتك - كل ليكر يبدأ من هنا',
    isCurrent: true,
  },
  {
    level: 2,
    name: 'الدرع الفضي',
    nameEn: 'Silver',
    points: 1000,
    icon: Star,
    gradient: 'from-slate-300 via-slate-100 to-slate-400',
    glowColor: 'rgba(148, 163, 184, 0.5)',
    description: 'أول إنجاز - أثبت التزامك',
    isCurrent: false,
  },
  {
    level: 3,
    name: 'الدرع الذهبي',
    nameEn: 'Gold',
    points: 3000,
    icon: Crown,
    gradient: 'from-yellow-500 via-yellow-300 to-yellow-600',
    glowColor: 'rgba(234, 179, 8, 0.5)',
    description: 'ليكر متقدم - تقدم ملموس',
    isCurrent: false,
  },
  {
    level: 4,
    name: 'الدرع الماسي',
    nameEn: 'Diamond',
    points: 7000,
    icon: Gem,
    gradient: 'from-cyan-300 via-blue-100 to-cyan-400',
    glowColor: 'rgba(34, 211, 238, 0.6)',
    description: 'ليكر متميز - قدوة للآخرين',
    isCurrent: false,
  },
  {
    level: 5,
    name: 'الياقوت الأحمر',
    nameEn: 'Red Ruby',
    points: 15000,
    icon: Award,
    gradient: 'from-red-500 via-rose-400 to-red-600',
    glowColor: 'rgba(239, 68, 68, 0.6)',
    description: 'التعافي التام - ملهم للمجتمع',
    isCurrent: false,
  },
]

export function ShieldIntroScreen({ onContinue }: ShieldIntroScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-[#1E88C3]/5 px-6 py-8 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-[#F1BC9A]/30 to-[#1E88C3]/20 mb-4">
          <Sparkles className="w-10 h-10 text-[#F1BC9A]" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          نظام الدروع والنقاط
        </h1>
        <p className="text-muted-foreground">
          اربح نقاط وارتقِ في المستويات
        </p>
      </motion.div>

      {/* Shield Levels */}
      <div className="flex-1 space-y-3 overflow-y-auto pb-4">
        {shieldLevels.map((shield, index) => (
          <motion.div
            key={shield.level}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className={cn(
              "relative p-4 rounded-2xl border-2 transition-all",
              shield.isCurrent
                ? "border-[#1E88C3] bg-gradient-to-r from-[#1E88C3]/10 to-[#F1BC9A]/10"
                : "border-border bg-card/50"
            )}
          >
            {/* Current Badge */}
            {shield.isCurrent && (
              <div className="absolute -top-2 right-4 px-3 py-1 rounded-full bg-[#1E88C3] text-white text-xs font-bold">
                مستواك الحالي
              </div>
            )}

            <div className="flex items-center gap-4">
              {/* Shield Icon with Gradient */}
              <div 
                className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br shadow-lg",
                  shield.gradient
                )}
                style={{ boxShadow: `0 4px 20px ${shield.glowColor}` }}
              >
                <shield.icon className="w-8 h-8 text-white drop-shadow-md" />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-foreground">{shield.name}</h3>
                  <span className="text-xs text-muted-foreground">({shield.nameEn})</span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{shield.description}</p>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-sm font-bold",
                    shield.isCurrent ? "text-[#1E88C3]" : "text-muted-foreground"
                  )}>
                    {shield.points === 0 ? 'البداية' : `${shield.points.toLocaleString()} نقطة`}
                  </span>
                </div>
              </div>

              {/* Level Number */}
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg",
                shield.isCurrent
                  ? "bg-[#1E88C3] text-white"
                  : "bg-muted text-muted-foreground"
              )}>
                {shield.level}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="p-4 rounded-2xl bg-[#306754]/10 border border-[#306754]/30 mb-4"
      >
        <h4 className="font-bold text-[#306754] mb-2">كيف تربح النقاط؟</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>- إكمال الجلسات مع المعالج</li>
          <li>- كتابة يوميات الفضفضة</li>
          <li>- المشاركة في مجتمع ليكرز</li>
          <li>- تمارين التنفس والتأمل</li>
        </ul>
      </motion.div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        onClick={onContinue}
        className="w-full py-4 rounded-2xl bg-[#1E88C3] text-white font-bold text-lg shadow-lg hover:bg-[#1E88C3]/90 transition-colors"
      >
        يلا نبدأ الرحلة
      </motion.button>
    </div>
  )
}
