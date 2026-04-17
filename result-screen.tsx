"use client"

import { motion } from 'framer-motion'
import { Heart, Sparkles, ArrowLeft, Brain, Users, BookOpen, Wind, Headphones, MessageCircle, Compass } from 'lucide-react'
import { ShieldBadge } from '@/components/shield-badge'
import type { UserStatus } from '@/lib/app-context'
import type { DiagnosisResult } from './diagnostic-screen'

interface ResultScreenProps {
  status: UserStatus
  diagnosis?: DiagnosisResult
  onContinue: () => void
}

const diagnosisInfo: Record<DiagnosisResult['primary'], { 
  title: string
  description: string
  color: string
  icon: string
}> = {
  depression: {
    title: 'لديك مؤشرات تدل على انخفاض المزاج',
    description: 'لاحظنا بعض علامات الحزن أو فقدان الاهتمام. هذا طبيعي ويمكن التعامل معه بالدعم المناسب.',
    color: 'from-[#1E88C3] to-[#306754]',
    icon: '💙',
  },
  adhd: {
    title: 'لديك مؤشرات تدل على تشتت الانتباه',
    description: 'لاحظنا صعوبة في التركيز وإدارة الوقت. هذا شائع ويمكن تحسينه بأدوات بسيطة.',
    color: 'from-[#F1BC9A] to-[#1E88C3]',
    icon: '🎯',
  },
  ptsd: {
    title: 'لديك مؤشرات تدل على تأثير تجارب سابقة',
    description: 'لاحظنا تأثير بعض التجارب الصعبة على حياتك. الدعم المتخصص يساعدك كثير.',
    color: 'from-[#306754] to-[#1E88C3]',
    icon: '🌿',
  },
  balanced: {
    title: 'حالتك النفسية متوازنة',
    description: 'أنت في حالة جيدة! نساعدك تحافظ على هذا التوازن وتطور نفسك أكثر.',
    color: 'from-[#306754] to-[#F1BC9A]',
    icon: '✨',
  },
}

const toolIcons: Record<string, typeof Brain> = {
  'بودليكر': Headphones,
  'أُنسليكر (فضفضة)': BookOpen,
  'تمارين التنفس': Wind,
  'مجتمع ليكرز': Users,
  'ليكرز سبيس': MessageCircle,
  'جلسات مع أخصائي': Brain,
}

export function ResultScreen({ status, diagnosis, onContinue }: ResultScreenProps) {
  const info = diagnosis ? diagnosisInfo[diagnosis.primary] : diagnosisInfo.balanced

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 bg-background overflow-y-auto">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br ${info.color} blur-3xl`}
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 relative z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Compass className="w-6 h-6 text-[#1E88C3]" />
          <h1 className="text-xl font-bold text-[#1E88C3]">نتيجة بوصلة ليكر</h1>
        </div>
      </motion.div>

      {/* Main Diagnosis Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 p-6 rounded-3xl bg-card border border-border mb-6"
      >
        <div className="text-center">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.3 }}
            className="text-5xl block mb-4"
          >
            {info.icon}
          </motion.span>
          <h2 className="text-xl font-bold text-foreground mb-3">{info.title}</h2>
          <p className="text-muted-foreground leading-relaxed">{info.description}</p>
        </div>
      </motion.div>

      {/* Impact Analysis */}
      {diagnosis && diagnosis.impactAreas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative z-10 p-5 rounded-2xl bg-[#F2EBDB] border border-[#F1BC9A]/30 mb-6"
        >
          <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="text-lg">التأثير على حياتك</span>
          </h3>
          <p className="text-muted-foreground mb-3">
            هذا يؤثر على:
          </p>
          <div className="flex flex-wrap gap-2">
            {diagnosis.impactAreas.map((area, index) => (
              <motion.span
                key={area}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="px-3 py-2 rounded-xl bg-[#1E88C3]/10 text-[#1E88C3] font-medium text-sm"
              >
                {area}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Scores */}
      {diagnosis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative z-10 grid grid-cols-2 gap-4 mb-6"
        >
          <div className="p-4 rounded-2xl bg-card border border-border text-center">
            <div className="text-3xl font-bold text-[#1E88C3] mb-1">{diagnosis.dailyLifeScore}%</div>
            <p className="text-sm text-muted-foreground">إدارة الحياة اليومية</p>
          </div>
          <div className="p-4 rounded-2xl bg-card border border-border text-center">
            <div className="text-3xl font-bold text-[#306754] mb-1">{diagnosis.socialScore}%</div>
            <p className="text-sm text-muted-foreground">المهارات الاجتماعية</p>
          </div>
        </motion.div>
      )}

      {/* Recommended Tools */}
      {diagnosis && (diagnosis.recommendations.tools.length > 0 || diagnosis.recommendations.sessions.length > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative z-10 p-5 rounded-2xl bg-gradient-to-br from-[#1E88C3]/5 to-[#306754]/5 border border-[#1E88C3]/20 mb-6"
        >
          <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#F1BC9A]" />
            <span>الأدوات المقترحة لك</span>
          </h3>
          <div className="space-y-3">
            {[...diagnosis.recommendations.sessions, ...diagnosis.recommendations.tools].map((tool, index) => {
              const IconComponent = toolIcons[tool] || Brain
              return (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
                >
                  <div className="p-2 rounded-lg bg-[#1E88C3]/10">
                    <IconComponent className="w-5 h-5 text-[#1E88C3]" />
                  </div>
                  <span className="font-medium text-foreground">{tool}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}

      {/* Shield Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 flex flex-col items-center mb-6"
      >
        <ShieldBadge level={1} size="lg" showGlow>
          <Heart className="w-8 h-8 text-primary" fill="currentColor" />
        </ShieldBadge>
        <p className="text-sm text-muted-foreground mt-3">درع خشبي - المستوى الأول</p>
      </motion.div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onContinue}
        className="relative z-10 w-full flex items-center justify-center gap-2 py-4 px-8 rounded-2xl bg-[#1E88C3] text-white font-semibold text-lg shadow-lg shadow-[#1E88C3]/30 transition-all"
      >
        <span>ابدأ رحلتك</span>
        <ArrowLeft className="w-5 h-5" />
      </motion.button>
    </div>
  )
}
