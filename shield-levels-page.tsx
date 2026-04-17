"use client"

import { motion } from 'framer-motion'
import { ArrowRight, Star, Lock, Check, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ShieldIcon, type ShieldLevel } from '@/components/shield-badge'

interface ShieldLevelsPageProps {
  currentLevel: ShieldLevel
  currentPoints: number
  onBack: () => void
}

const shieldLevels = [
  {
    level: 1 as ShieldLevel,
    name: 'الدرع الخشبي',
    nameEn: 'Wooden Shield',
    points: 0,
    description: 'بداية رحلتك نحو التعافي',
    color: 'from-amber-700 via-amber-600 to-amber-800',
    bgGlow: 'bg-amber-500/20',
    benefits: ['الوصول للمجتمع العام', 'جلسة تجريبية مجانية', 'تمارين التنفس'],
  },
  {
    level: 2 as ShieldLevel,
    name: 'الدرع الفضي',
    nameEn: 'Silver Shield',
    points: 1000,
    description: 'تقدم ملحوظ في رحلتك',
    color: 'from-slate-300 via-slate-100 to-slate-400',
    bgGlow: 'bg-slate-400/20',
    benefits: ['كل مميزات الخشبي', 'بودكاست حصرية', 'ألعاب ومسابقات'],
  },
  {
    level: 3 as ShieldLevel,
    name: 'الدرع الذهبي',
    nameEn: 'Gold Shield',
    points: 3000,
    description: 'إنجاز رائع في التعافي',
    color: 'from-yellow-500 via-yellow-300 to-yellow-600',
    bgGlow: 'bg-yellow-500/20',
    benefits: ['كل مميزات الفضي', 'أولوية في الحجز', 'شارة ذهبية'],
  },
  {
    level: 4 as ShieldLevel,
    name: 'الدرع الماسي',
    nameEn: 'Diamond Shield',
    points: 7000,
    description: 'قائد في مجتمع ليكرز',
    color: 'from-cyan-300 via-blue-100 to-cyan-400',
    bgGlow: 'bg-cyan-400/20',
    benefits: ['كل مميزات الذهبي', 'إنشاء مساحات صوتية', 'دعم VIP'],
  },
  {
    level: 5 as ShieldLevel,
    name: 'الدرع الياقوت الأحمر',
    nameEn: 'Red Ruby Shield',
    points: 15000,
    description: 'التعافي الكامل - أنت ملهم!',
    color: 'from-red-500 via-rose-400 to-red-600',
    bgGlow: 'bg-red-500/20',
    benefits: ['كل المميزات', 'ليكر معتمد', 'مكافآت خاصة'],
  },
]

export function ShieldLevelsPage({ currentLevel, currentPoints, onBack }: ShieldLevelsPageProps) {
  const currentLevelData = shieldLevels.find(s => s.level === currentLevel)
  const nextLevelData = shieldLevels.find(s => s.level === currentLevel + 1)
  const pointsToNext = nextLevelData ? nextLevelData.points - currentPoints : 0
  const progressPercent = nextLevelData 
    ? ((currentPoints - (currentLevelData?.points || 0)) / (nextLevelData.points - (currentLevelData?.points || 0))) * 100
    : 100

  return (
    <div className="min-h-screen bg-background px-4 py-6 pb-32">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
        >
          <ArrowRight className="w-5 h-5 text-foreground" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">مستويات الدروع</h1>
          <p className="text-muted-foreground text-sm">اربح نقاط لترتقي بدرعك</p>
        </div>
      </div>

      {/* Current Progress Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 mb-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className={cn("p-3 rounded-2xl", currentLevelData?.bgGlow)}>
            <ShieldIcon level={currentLevel} className="w-10 h-12" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">مستواك الحالي</p>
            <h2 className="text-xl font-bold text-foreground">{currentLevelData?.name}</h2>
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1 text-primary">
              <Star className="w-5 h-5" fill="currentColor" />
              <span className="text-2xl font-bold">{currentPoints}</span>
            </div>
            <p className="text-xs text-muted-foreground">نقطة</p>
          </div>
        </div>

        {nextLevelData && (
          <>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">التقدم نحو {nextLevelData.name}</span>
              <span className="text-primary font-medium">{pointsToNext} نقطة متبقية</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className={cn("h-full rounded-full bg-gradient-to-r", currentLevelData?.color)}
              />
            </div>
          </>
        )}
      </motion.div>

      {/* Shield Levels List */}
      <div className="space-y-4">
        {shieldLevels.map((shield, index) => {
          const isUnlocked = currentLevel >= shield.level
          const isCurrent = currentLevel === shield.level
          
          return (
            <motion.div
              key={shield.level}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative p-5 rounded-3xl border-2 transition-all overflow-hidden",
                isCurrent 
                  ? "border-primary bg-primary/5"
                  : isUnlocked
                    ? "border-secondary/50 bg-card"
                    : "border-border bg-card/50 opacity-75"
              )}
            >
              {/* Glow Effect for current */}
              {isCurrent && (
                <div className={cn("absolute inset-0 opacity-20", shield.bgGlow)} />
              )}

              <div className="relative flex items-start gap-4">
                {/* Shield Icon */}
                <div className={cn(
                  "relative p-3 rounded-2xl",
                  isUnlocked ? shield.bgGlow : "bg-muted"
                )}>
                  <ShieldIcon 
                    level={shield.level} 
                    className={cn("w-10 h-12", !isUnlocked && "opacity-50 grayscale")} 
                  />
                  {!isUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-muted-foreground" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-foreground">{shield.name}</h3>
                    {isCurrent && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded-full">
                        الحالي
                      </span>
                    )}
                    {isUnlocked && !isCurrent && (
                      <Check className="w-4 h-4 text-secondary" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{shield.description}</p>
                  
                  {/* Points Required */}
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className={cn(
                      "font-medium",
                      isUnlocked ? "text-secondary" : "text-muted-foreground"
                    )}>
                      {shield.points.toLocaleString()} نقطة
                    </span>
                  </div>

                  {/* Benefits */}
                  {(isCurrent || isUnlocked) && (
                    <div className="mt-3 space-y-1">
                      {shield.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
