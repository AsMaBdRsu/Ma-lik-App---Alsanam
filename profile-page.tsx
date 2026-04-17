"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  Bell, 
  Shield, 
  HelpCircle,
  LogOut,
  ChevronLeft,
  Star,
  Calendar,
  Heart,
  Award,
  TrendingUp,
  Moon,
  Sun,
  Video,
  Mic,
  CreditCard,
  User
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ShieldIcon } from '@/components/shield-badge'
import { UserAvatar } from '@/components/user-avatar'
import type { ShieldLevel, UserStatus } from '@/lib/app-context'
import type { AvatarConfig } from '@/components/onboarding/avatar-builder-screen'

interface ProfilePageProps {
  user: {
    name: string
    status: UserStatus
    shieldLevel: ShieldLevel
    points: number
    joinDate: Date
    avatar: AvatarConfig | null
  }
  onStartTour?: () => void
}

const shieldNames: Record<ShieldLevel, string> = {
  1: 'درع خشبي',
  2: 'درع فضي',
  3: 'درع ذهبي',
  4: 'درع ماسي',
  5: 'درع ياقوتي',
}

const menuItems = [
  { id: 'dliker', icon: HelpCircle, label: 'دليكر (جولة تعريفية)', highlight: true },
  { id: 'account', icon: User, label: 'معلومات الحساب' },
  { id: 'persona', icon: Shield, label: 'الشخصية والدرع' },
  { id: 'therapist', icon: Heart, label: 'المعالج الحالي' },
  { id: 'payment', icon: CreditCard, label: 'الدفع والاشتراك' },
  { id: 'techtest', icon: Video, label: 'اختبار جودة الصوت والفيديو' },
  { id: 'faq', icon: HelpCircle, label: 'الأسئلة الشائعة' },
  { id: 'settings', icon: Settings, label: 'الإعدادات' },
  { id: 'notifications', icon: Bell, label: 'الإشعارات' },
  { id: 'privacy', icon: Shield, label: 'الخصوصية والأمان' },
]

const stats = [
  { id: 'sessions', value: 12, label: 'جلسة', icon: Calendar },
  { id: 'entries', value: 28, label: 'مدخل', icon: Heart },
  { id: 'points', value: 450, label: 'نقطة', icon: Star },
]

const achievements = [
  { id: 1, title: 'أول جلسة', icon: '🎯', unlocked: true },
  { id: 2, title: '7 أيام متتالية', icon: '🔥', unlocked: true },
  { id: 3, title: 'ليكر نشط', icon: '💬', unlocked: true },
  { id: 4, title: 'درع فضي', icon: '🛡️', unlocked: false },
  { id: 5, title: '30 يوم تعافي', icon: '🌟', unlocked: false },
  { id: 6, title: 'قائد المجتمع', icon: '👑', unlocked: false },
]

export function ProfilePage({ user, onStartTour }: ProfilePageProps) {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showTechTest, setShowTechTest] = useState(false)
  const [videoTestPassed, setVideoTestPassed] = useState<boolean | null>(null)
  const [audioTestPassed, setAudioTestPassed] = useState<boolean | null>(null)
  
  const handleMenuClick = (id: string) => {
    if (id === 'dliker' && onStartTour) {
      onStartTour()
    }
    if (id === 'techtest') {
      setShowTechTest(true)
    }
  }
  
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }
  
  const progressToNextLevel = 65 // Percentage

  return (
    <div className="px-4 py-6 pb-32">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center mb-8"
      >
        {/* Avatar with Shield */}
        <div className="relative mb-4">
          <UserAvatar 
            avatar={user.avatar} 
            shieldLevel={user.shieldLevel} 
            size="xl" 
            showShield={true}
            showGlow={true}
          />
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-1">{user.name}</h1>
        <div className="flex items-center gap-2 mb-2">
          <ShieldIcon level={user.shieldLevel} className="w-5 h-6" />
          <span className="text-muted-foreground">{shieldNames[user.shieldLevel]}</span>
        </div>
        <p className="text-sm text-primary font-medium">حالتك: {user.status}</p>
      </motion.div>

      {/* Level Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-4 rounded-2xl bg-card border border-border mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">تقدمك للمستوى التالي</span>
          </div>
          <span className="text-sm text-muted-foreground">{progressToNextLevel}%</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressToNextLevel}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
          />
        </div>
        <div className="flex items-center justify-between mt-2 text-sm">
          <div className="flex items-center gap-1">
            <ShieldIcon level={user.shieldLevel} className="w-4 h-5" />
            <span className="text-muted-foreground">{shieldNames[user.shieldLevel]}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground">
              {shieldNames[(user.shieldLevel + 1) as ShieldLevel] || 'المستوى الأقصى'}
            </span>
            {user.shieldLevel < 5 && <ShieldIcon level={(user.shieldLevel + 1) as ShieldLevel} className="w-4 h-5" />}
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-3 gap-3 mb-6"
      >
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="flex flex-col items-center p-4 rounded-2xl bg-card border border-border"
          >
            <stat.icon className="w-6 h-6 text-primary mb-2" />
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-foreground">الإنجازات</h2>
          </div>
          <button className="flex items-center gap-1 text-sm text-primary font-medium">
            <span>عرض الكل</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`flex flex-col items-center p-3 rounded-2xl transition-all ${
                achievement.unlocked 
                  ? 'bg-card border border-border' 
                  : 'bg-muted/50 opacity-50'
              }`}
            >
              <span className="text-2xl mb-1">{achievement.icon}</span>
              <span className="text-xs text-center font-medium text-foreground line-clamp-1">
                {achievement.title}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Dark Mode Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="flex items-center justify-between p-4 mb-4 rounded-2xl bg-card border border-border"
      >
        <div className="flex items-center gap-3">
          {isDarkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-accent" />}
          <span className="font-medium text-foreground">الوضع {isDarkMode ? 'الداكن' : 'الفاتح'}</span>
        </div>
        <button
          onClick={toggleDarkMode}
          className={cn(
            "relative w-14 h-8 rounded-full transition-colors",
            isDarkMode ? "bg-primary" : "bg-muted"
          )}
        >
          <motion.div
            animate={{ x: isDarkMode ? 24 : 4 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-md"
          />
        </button>
      </motion.div>

      {/* Menu Items */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-2"
      >
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleMenuClick(item.id)}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-colors ${
              'highlight' in item && item.highlight
                ? 'bg-primary/10 border-primary hover:bg-primary/20'
                : 'bg-card border-border hover:bg-muted/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-5 h-5 ${'highlight' in item && item.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`font-medium ${'highlight' in item && item.highlight ? 'text-primary' : 'text-foreground'}`}>{item.label}</span>
              {'highlight' in item && item.highlight && (
                <span className="px-2 py-0.5 text-xs font-bold bg-primary text-primary-foreground rounded-full">جولة</span>
              )}
            </div>
            <ChevronLeft className={`w-5 h-5 ${'highlight' in item && item.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
          </button>
        ))}

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">تسجيل الخروج</span>
        </button>
      </motion.div>

      {/* Join Date */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-muted-foreground mt-6"
      >
        عضو منذ {user.joinDate.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' })}
      </motion.p>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 pt-6 border-t border-border text-center"
      >
        {/* Social Media Icons */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors">
            <svg className="w-5 h-5 text-foreground" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors">
            <svg className="w-5 h-5 text-foreground" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">معليك 2026</p>
        <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <button className="hover:text-primary transition-colors">الشروط والأحكام</button>
          <span>|</span>
          <button className="hover:text-primary transition-colors">سياسة الخصوصية</button>
        </div>
      </motion.div>

      {/* Tech Test Modal */}
      {showTechTest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md p-6 rounded-3xl bg-card"
          >
            <h2 className="text-xl font-bold text-foreground mb-4 text-center">اختبار الفيديو والصوت</h2>
            
            {/* Video Test */}
            <div className="p-4 rounded-2xl bg-muted/50 mb-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">اختبار الفيديو</span>
                </div>
                {videoTestPassed !== null && (
                  <span className={videoTestPassed ? 'text-secondary' : 'text-destructive'}>
                    {videoTestPassed ? 'نجح' : 'فشل'}
                  </span>
                )}
              </div>
              <div className="aspect-video bg-black/20 rounded-xl mb-3 flex items-center justify-center">
                <Video className="w-12 h-12 text-muted-foreground" />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setVideoTestPassed(true)}
                  className="flex-1 py-2 rounded-xl bg-secondary text-secondary-foreground font-medium"
                >
                  يعمل
                </button>
                <button 
                  onClick={() => setVideoTestPassed(false)}
                  className="flex-1 py-2 rounded-xl bg-destructive/20 text-destructive font-medium"
                >
                  لا يعمل
                </button>
              </div>
            </div>

            {/* Audio Test */}
            <div className="p-4 rounded-2xl bg-muted/50 mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Mic className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">اختبار الصوت</span>
                </div>
                {audioTestPassed !== null && (
                  <span className={audioTestPassed ? 'text-secondary' : 'text-destructive'}>
                    {audioTestPassed ? 'نجح' : 'فشل'}
                  </span>
                )}
              </div>
              <div className="h-20 bg-black/20 rounded-xl mb-3 flex items-center justify-center gap-1">
                {[...Array(20)].map((_, i) => (
                  <div 
                    key={i} 
                    className="w-1 bg-primary/50 rounded-full animate-pulse"
                    style={{ 
                      height: `${Math.random() * 40 + 10}px`,
                      animationDelay: `${i * 0.05}s`
                    }}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setAudioTestPassed(true)}
                  className="flex-1 py-2 rounded-xl bg-secondary text-secondary-foreground font-medium"
                >
                  أسمع صوتي
                </button>
                <button 
                  onClick={() => setAudioTestPassed(false)}
                  className="flex-1 py-2 rounded-xl bg-destructive/20 text-destructive font-medium"
                >
                  لا أسمع
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowTechTest(false)}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold"
            >
              إغلاق
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
