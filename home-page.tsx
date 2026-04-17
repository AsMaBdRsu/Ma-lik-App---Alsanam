"use client"

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  Sun,
  Moon,
  Sparkles,
  ArrowLeft,
  BookOpen,
  Headphones,
  Users,
  Wind,
  Calendar,
  TrendingUp,
  Brain,
  Send,
  Bell
} from 'lucide-react'
import { ShieldIcon } from '@/components/shield-badge'
import { UserAvatar } from '@/components/user-avatar'
import { JessLeekerModal } from '@/components/jess-leeker-modal'
import { JessLeekerSetup, isJessLeekerSetupComplete } from '@/components/jess-leeker-setup'
import type { ShieldLevel, UserStatus } from '@/lib/app-context'
import type { AvatarConfig } from '@/components/onboarding/avatar-builder-screen'
import type { DiagnosisResult } from '@/components/onboarding/diagnostic-screen'
import { cn } from '@/lib/utils'

interface HomePageProps {
  user: {
    name: string
    status: UserStatus
    shieldLevel: ShieldLevel
    points: number
    avatar: AvatarConfig | null
  }
  onNavigate: (tab: string) => void
  diagnosis?: DiagnosisResult | null
}

const quickActions = [
  { id: 'journal', icon: BookOpen, label: 'فضفضة', color: 'from-primary to-primary/70', tab: 'unsliker' },
  { id: 'podcast', icon: Headphones, label: 'بودليكر', color: 'from-secondary to-pastel-blue', tab: 'unsliker' },
  { id: 'breathe', icon: Wind, label: 'تنفّس', color: 'from-soft-teal to-accent', tab: 'unsliker' },
  { id: 'community', icon: Users, label: 'ليكرز', color: 'from-chart-4 to-cream', tab: 'community' },
]

const dailyTips = [
  'خذ نفساً عميقاً وعد للعشرة قبل الرد على أي موقف مزعج',
  'ممارسة الامتنان يومياً تحسن من صحتك النفسية',
  'النوم الجيد هو أساس الصحة النفسية السليمة',
  'تحدث مع شخص تثق به عندما تشعر بالضيق',
]

export function HomePage({ user, onNavigate, diagnosis }: HomePageProps) {
  const [jasLeekerPeriod, setJasLeekerPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily')
  const [showJasLeekerNotification, setShowJasLeekerNotification] = useState(true)
  const [showJessLeekerModal, setShowJessLeekerModal] = useState(false) // Only show when icon clicked
  const [showJessLeekerSetup, setShowJessLeekerSetup] = useState(false)
  
  // Check if setup needs to be shown on first visit
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const setupComplete = isJessLeekerSetupComplete()
      if (!setupComplete) {
        setShowJessLeekerSetup(true)
      }
    }
  }, [])
  
  const currentHour = new Date().getHours()
  const isEvening = currentHour >= 18 || currentHour < 6
  const greeting = currentHour < 12 ? 'صباح الخير' : currentHour < 18 ? 'مساء الخير' : 'مساء النور'
  
  const todayTip = dailyTips[new Date().getDate() % dailyTips.length]
  
  // Jas-Leeker predictive data
  const jasLeekerData = {
    daily: { score: 72, mood: 'متوازن', recommendation: 'يومك يبدو جيداً! حافظ على روتينك الصحي.' },
    weekly: { score: 68, mood: 'تحسن ملحوظ', recommendation: 'أسبوعك كان إيجابياً. استمر في التمارين.' },
    monthly: { score: 75, mood: 'استقرار نفسي', recommendation: 'شهر رائع! لاحظنا تقدماً في مستوى راحتك النفسية.' },
  }

  return (
    <div className="px-4 py-6 pb-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-4">
          <UserAvatar 
            avatar={user.avatar} 
            shieldLevel={user.shieldLevel} 
            size="sm" 
            showShield={true}
          />
          <div>
            <h1 className="text-xl font-bold text-foreground">
              أهلاً بك يا {user.name} في معليك
            </h1>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              {isEvening ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <span>كيف حالك اليوم؟</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10">
          <ShieldIcon level={user.shieldLevel} className="w-4 h-5" />
          <span className="text-sm font-semibold text-primary">{user.points}</span>
        </div>
      </motion.div>

      {/* Status Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative overflow-hidden rounded-3xl p-5 mb-6 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-border"
      >
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">حالتك الحالية</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">{user.status}</h2>
          <p className="text-muted-foreground mb-4">
            أنت على الطريق الصحيح. استمر في العناية بنفسك!
          </p>
          <button 
            onClick={() => onNavigate('sessions')}
            className="flex items-center gap-2 text-primary font-semibold"
          >
            <span>ابدأ جلسة الآن</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Jas-Leeker Predictive Tool */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="p-5 mb-6 rounded-3xl bg-gradient-to-br from-secondary/10 via-primary/5 to-accent/10 border border-secondary/30"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowJessLeekerModal(true)}
              className="p-2 rounded-xl bg-secondary/20 hover:bg-secondary/30 transition-colors"
            >
              <Brain className="w-5 h-5 text-secondary" />
            </button>
            <div>
              <h3 className="font-bold text-foreground">جسّليكر</h3>
              <p className="text-xs text-muted-foreground">التحليل التنبؤي لحالتك</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowJessLeekerModal(true)}
              className="px-3 py-1.5 rounded-xl bg-secondary/20 text-secondary text-sm font-medium hover:bg-secondary/30 transition-colors"
            >
              جس نبضك الآن
            </button>
            <button 
              onClick={() => setShowJasLeekerNotification(!showJasLeekerNotification)}
              className={cn(
                "p-2 rounded-xl transition-colors",
                showJasLeekerNotification ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
              )}
            >
              <Bell className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Period Tabs */}
        <div className="flex gap-2 mb-4">
          {[
            { id: 'daily', label: 'يومي' },
            { id: 'weekly', label: 'أسبوعي' },
            { id: 'monthly', label: 'شهري' },
          ].map((period) => (
            <button
              key={period.id}
              onClick={() => setJasLeekerPeriod(period.id as 'daily' | 'weekly' | 'monthly')}
              className={cn(
                "flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all",
                jasLeekerPeriod === period.id 
                  ? "bg-secondary text-secondary-foreground" 
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              )}
            >
              {period.label}
            </button>
          ))}
        </div>

        {/* Score & Mood */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative w-20 h-20">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="6" fill="none" className="text-muted/30" />
              <circle 
                cx="40" cy="40" r="35" 
                stroke="currentColor" 
                strokeWidth="6" 
                fill="none" 
                strokeDasharray={`${jasLeekerData[jasLeekerPeriod].score * 2.2} 220`}
                className="text-secondary"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-foreground">{jasLeekerData[jasLeekerPeriod].score}%</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="text-lg font-bold text-foreground mb-1">{jasLeekerData[jasLeekerPeriod].mood}</div>
            <p className="text-sm text-muted-foreground">{jasLeekerData[jasLeekerPeriod].recommendation}</p>
          </div>
        </div>

        {/* Send to Therapist */}
        <button className="w-full py-3 rounded-xl bg-secondary/20 text-secondary font-medium flex items-center justify-center gap-2 hover:bg-secondary/30 transition-colors">
          <Send className="w-4 h-4" />
          <span>إرسال التقرير للمعالج</span>
        </button>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h3 className="text-lg font-bold text-foreground mb-4">وصول سريع</h3>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              onClick={() => onNavigate(action.tab)}
              className="flex flex-col items-center gap-2"
            >
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br shadow-sm",
                action.color
              )}>
                <action.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xs font-medium text-foreground">{action.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Daily Tip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-4 rounded-2xl bg-secondary/30 border border-secondary/50 mb-6"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-secondary-foreground" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">نصيحة اليوم</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{todayTip}</p>
          </div>
        </div>
      </motion.div>

      {/* Upcoming Sessions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">جلساتك القادمة</h3>
          <button 
            onClick={() => onNavigate('sessions')}
            className="flex items-center gap-1 text-sm text-primary font-medium"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">جلسة مع د. أحمد</h4>
              <p className="text-sm text-muted-foreground">اليوم، 4:00 مساءً</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium">
              انضم
            </button>
          </div>
        </div>
      </motion.div>

      {/* Progress Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="p-4 rounded-2xl bg-card border border-border"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-foreground">تقدمك هذا الأسبوع</h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">5</div>
            <div className="text-xs text-muted-foreground">جلسات</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">12</div>
            <div className="text-xs text-muted-foreground">مدخل يوميات</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">7</div>
            <div className="text-xs text-muted-foreground">أيام نشاط</div>
          </div>
        </div>
      </motion.div>

      {/* Jess-Leeker Setup - Only on First Login */}
      <JessLeekerSetup
        isOpen={showJessLeekerSetup}
        onComplete={() => setShowJessLeekerSetup(false)}
      />

      {/* Jess-Leeker Modal - Periodic Check-in (Only when icon clicked) */}
      <JessLeekerModal
        isOpen={showJessLeekerModal}
        onClose={() => setShowJessLeekerModal(false)}
        onComplete={() => setShowJessLeekerModal(false)}
        baselineDiagnosis={diagnosis ? { dailyLifeScore: diagnosis.dailyLifeScore, socialScore: diagnosis.socialScore } : null}
      />
    </div>
  )
}
