"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpen, 
  Target, 
  MessageSquare, 
  HelpCircle,
  Headphones,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Wind,
  Smile,
  Frown,
  Meh,
  Heart,
  Angry,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Lock,
  X,
  Sparkles,
  Palette,
  ClipboardList,
  Brain,
  Glasses,
  Map
} from 'lucide-react'
import { cn } from '@/lib/utils'

const journalSections = [
  { id: 'free', title: 'اكتب بحرية', icon: MessageSquare },
  { id: 'goals', title: 'أهدافي', icon: Target },
  { id: 'calendar', title: 'سجل التواريخ', icon: Calendar },
]

const podcasts = [
  { id: 1, title: 'رحلة التعافي مع سارة', duration: '8:32' },
  { id: 2, title: 'كيف تجاوزت الاكتئاب', duration: '6:45' },
  { id: 3, title: 'قوة المجتمع الداعم', duration: '9:15' },
]

const moods = [
  { id: 'happy', icon: Smile, label: 'سعيد', color: 'text-emerald-500', isNegative: false },
  { id: 'calm', icon: Heart, label: 'هادئ', color: 'text-primary', isNegative: false },
  { id: 'neutral', icon: Meh, label: 'عادي', color: 'text-muted-foreground', isNegative: false },
  { id: 'sad', icon: Frown, label: 'حزين', color: 'text-blue-400', isNegative: true },
  { id: 'angry', icon: Angry, label: 'غاضب', color: 'text-red-400', isNegative: true },
]

const comfortingMessages = [
  'لا بأس، كل عاصفة تمر، تذكر أنك لست وحدك',
  'خذ نفساً عميقاً، أنت أقوى مما تعتقد',
  'المشاعر الصعبة مؤقتة، وأنت تستحق السعادة',
  'كل يوم جديد هو فرصة جديدة للتعافي',
]

type BreathingPhase = 'idle' | 'inhale' | 'hold' | 'exhale'

const breathingConfig = {
  inhale: { duration: 4000, text: 'شهييق...', motivational: 'شجاع يا ليكر' },
  hold: { duration: 7000, text: 'احبس...', motivational: 'أنت أقوى' },
  exhale: { duration: 8000, text: 'زفيير...', motivational: 'معليك' },
}

export function UnslikerPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [showMoodAdvice, setShowMoodAdvice] = useState(false)
  const [comfortMessage, setComfortMessage] = useState('')
  const [breathingPhase, setBreathingPhase] = useState<BreathingPhase>('idle')
  const [breathingProgress, setBreathingProgress] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentPodcast, setCurrentPodcast] = useState(0)
  const [activePillar, setActivePillar] = useState<number | null>(null)
  const breathingTimerRef = useRef<NodeJS.Timeout | null>(null)
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null)

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId)
    const mood = moods.find(m => m.id === moodId)
    if (mood?.isNegative) {
      const randomMessage = comfortingMessages[Math.floor(Math.random() * comfortingMessages.length)]
      setComfortMessage(randomMessage)
      setShowMoodAdvice(true)
    }
  }

  const startBreathing = () => {
    setBreathingPhase('inhale')
    runBreathingCycle('inhale')
  }

  const stopBreathing = () => {
    if (breathingTimerRef.current) clearTimeout(breathingTimerRef.current)
    if (progressTimerRef.current) clearInterval(progressTimerRef.current)
    setBreathingPhase('idle')
    setBreathingProgress(0)
  }

  const runBreathingCycle = (phase: 'inhale' | 'hold' | 'exhale') => {
    const config = breathingConfig[phase]
    setBreathingProgress(0)
    
    // Progress animation
    const startTime = Date.now()
    progressTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min((elapsed / config.duration) * 100, 100)
      setBreathingProgress(progress)
    }, 50)

    // Phase transition
    breathingTimerRef.current = setTimeout(() => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current)
      setBreathingProgress(100)
      
      const nextPhase = phase === 'inhale' ? 'hold' : phase === 'hold' ? 'exhale' : 'inhale'
      setBreathingPhase(nextPhase)
      runBreathingCycle(nextPhase)
    }, config.duration)
  }

  useEffect(() => {
    return () => {
      if (breathingTimerRef.current) clearTimeout(breathingTimerRef.current)
      if (progressTimerRef.current) clearInterval(progressTimerRef.current)
    }
  }, [])

  // Main pillars (unlocked)
  const pillars = [
    {
      id: 'journal',
      title: 'فضفضة',
      subtitle: 'يومياتك الخاصة',
      icon: BookOpen,
      bgImage: '/images/journal-desk.jpg',
      sections: journalSections,
    },
    {
      id: 'podcast',
      title: 'بودليكر',
      subtitle: 'قصص ملهمة لليكرز',
      icon: Headphones,
      bgImage: '/images/headphones-studio.jpg',
      badge: 'أقل من 10 دقائق',
    },
    {
      id: 'breathing',
      title: 'تنفّس ومشاعر',
      subtitle: 'هدوء وسكينة',
      icon: Wind,
      bgImage: '/images/lake-mist.jpg',
      sections: [
        { id: 'breathe', title: 'تمرّن معي', icon: Wind },
        { id: 'mood', title: 'تتبع مزاجك', icon: Heart },
        { id: 'draw', title: 'عبّر بالرسم', icon: Palette },
      ],
    },
  ]

  // Future Roadmap - 4 Locked features (placed at bottom of page)
  const futureFeatures = [
    {
      id: 'vr',
      title: 'عالم VR الذكي',
      subtitle: 'تجربة افتراضية غامرة',
      icon: Glasses,
      isLocked: true,
      lockText: 'قريباً',
    },
    {
      id: 'map',
      title: 'خريطة السكينة الذكية',
      subtitle: 'تتبع رحلة تعافيك',
      icon: Map,
      isLocked: true,
      lockText: 'قريباً',
    },
    {
      id: 'challenge',
      title: 'أنت قدها؟',
      subtitle: 'تحديات يومية',
      icon: ClipboardList,
      isLocked: true,
      lockText: 'قريباً',
    },
    {
      id: 'treatment',
      title: 'خطة علاجية متكاملة',
      subtitle: 'برنامج شامل',
      icon: Brain,
      isLocked: true,
      lockText: 'قريباً',
    },
  ]

  return (
    <div className="min-h-screen pb-32 relative">
      {/* Serene Background */}
      <div className="fixed inset-0 -z-10">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/sunset-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
      </div>

      <div className="px-4 py-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-center"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2 drop-shadow-sm">أُنسليكر</h1>
          <p className="text-muted-foreground">أركان الأُنس للرعاية الذاتية</p>
        </motion.div>

        {/* Horizontal Scrolling Pillar Cards */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          <div className="flex gap-4" style={{ width: 'max-content' }}>
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                onClick={() => setActivePillar(activePillar === index ? null : index)}
                className="relative w-[280px] h-[420px] rounded-3xl overflow-hidden group cursor-pointer"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${pillar.bgImage})` }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                  {/* Top Section */}
                  <div className="flex justify-between items-start">
                    <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md">
                      <pillar.icon className="w-6 h-6 text-white" />
                    </div>
                    {pillar.badge && (
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium",
                        pillar.isNew 
                          ? "bg-[#F1BC9A] text-[#1a1a1a]" 
                          : "bg-primary/90 text-primary-foreground"
                      )}>
                        {pillar.badge}
                      </span>
                    )}
                  </div>

                  {/* Bottom Section */}
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-lg">{pillar.title}</h3>
                    <p className="text-white/80 text-sm mb-4">{pillar.subtitle}</p>

                    {/* Sections Preview */}
                    {pillar.sections && (
                      <div className="space-y-2">
                        {pillar.sections.map((section) => (
                          <button
                            key={section.id}
                            className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                          >
                            <section.icon className="w-5 h-5 text-white/90" />
                            <span className="text-white/90 font-medium text-sm">{section.title}</span>
                            <ChevronLeft className="w-4 h-4 text-white/60 mr-auto" />
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Podcast Mini Player */}
                    {pillar.id === 'podcast' && (
                      <div className="space-y-2">
                        {podcasts.slice(0, 2).map((podcast, i) => (
                          <button
                            key={podcast.id}
                            onClick={(e) => {
                              e.stopPropagation()
                              setCurrentPodcast(i)
                              setIsPlaying(true)
                            }}
                            className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                          >
                            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                              <Play className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 text-right">
                              <p className="text-white/90 font-medium text-sm truncate">{podcast.title}</p>
                              <p className="text-white/60 text-xs">{podcast.duration}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Breathing Exercise Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 rounded-3xl overflow-hidden"
        >
          <div className="relative p-6">
            {/* Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/lake-mist.jpg)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-soft-teal/80 to-accent/60 backdrop-blur-sm" />
            
            <div className="relative flex flex-col items-center text-center">
              <h3 className="text-xl font-bold text-white mb-2 drop-shadow-md">تمرّن معي</h3>
              <p className="text-white/80 text-sm mb-6">تمرين التنفس 4-7-8</p>

              {/* Breathing Circle */}
              <div className="relative w-48 h-48 mb-6">
                {/* Outer glow */}
                <motion.div
                  animate={breathingPhase !== 'idle' ? {
                    scale: breathingPhase === 'inhale' ? [1, 1.2] : 
                           breathingPhase === 'hold' ? 1.2 : [1.2, 1],
                    opacity: breathingPhase === 'hold' ? 1 : [0.6, 1],
                  } : {}}
                  transition={{ 
                    duration: breathingPhase === 'inhale' ? 4 : 
                              breathingPhase === 'hold' ? 7 : 8,
                    ease: "easeInOut" 
                  }}
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 to-white/10"
                />
                
                {/* Middle ring */}
                <motion.div
                  animate={breathingPhase !== 'idle' ? {
                    scale: breathingPhase === 'inhale' ? [1, 1.15] : 
                           breathingPhase === 'hold' ? 1.15 : [1.15, 1],
                  } : {}}
                  transition={{ 
                    duration: breathingPhase === 'inhale' ? 4 : 
                              breathingPhase === 'hold' ? 7 : 8,
                    ease: "easeInOut" 
                  }}
                  className="absolute inset-4 rounded-full bg-gradient-to-br from-white/40 to-white/20"
                />
                
                {/* Inner circle */}
                <motion.div
                  animate={breathingPhase !== 'idle' ? {
                    scale: breathingPhase === 'inhale' ? [1, 1.1] : 
                           breathingPhase === 'hold' ? 1.1 : [1.1, 1],
                  } : {}}
                  transition={{ 
                    duration: breathingPhase === 'inhale' ? 4 : 
                              breathingPhase === 'hold' ? 7 : 8,
                    ease: "easeInOut" 
                  }}
                  className="absolute inset-8 rounded-full bg-gradient-to-br from-white/60 to-white/40 flex items-center justify-center shadow-xl"
                >
                  <Wind className="w-12 h-12 text-white drop-shadow-lg" />
                </motion.div>

                {/* Progress ring */}
                {breathingPhase !== 'idle' && (
                  <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="90"
                      fill="none"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="4"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="90"
                      fill="none"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray={565}
                      strokeDashoffset={565 - (565 * breathingProgress) / 100}
                    />
                  </svg>
                )}
              </div>

              {/* Breathing Text */}
              <AnimatePresence mode="wait">
                {breathingPhase !== 'idle' ? (
                  <motion.div
                    key={breathingPhase}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-4 text-center"
                  >
                    <p className="text-3xl font-bold text-white drop-shadow-lg mb-2">
                      {breathingConfig[breathingPhase].text}
                    </p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-lg text-white/90 flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-5 h-5" />
                      {breathingConfig[breathingPhase].motivational}
                      <Sparkles className="w-5 h-5" />
                    </motion.p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-white/80 mb-4"
                  >
                    اضغط للبدء
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Control Button */}
              <button
                onClick={breathingPhase === 'idle' ? startBreathing : stopBreathing}
                className={cn(
                  "px-8 py-3 rounded-full font-semibold transition-all shadow-lg",
                  breathingPhase === 'idle'
                    ? "bg-white text-soft-teal hover:bg-white/90"
                    : "bg-white/20 text-white border border-white/30 hover:bg-white/30"
                )}
              >
                {breathingPhase === 'idle' ? 'ابدأ التنفس' : 'إيقاف'}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Mood Tracker Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 bg-card/90 backdrop-blur-md rounded-3xl p-5 border border-border"
        >
          <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            تتبع حالتك المزاجية
          </h3>
          <div className="flex justify-between gap-2">
            {moods.map((mood) => (
              <button
                key={mood.id}
                onClick={() => handleMoodSelect(mood.id)}
                className={cn(
                  "flex-1 flex flex-col items-center gap-2 p-3 rounded-2xl transition-all",
                  selectedMood === mood.id 
                    ? "bg-primary/10 scale-105 shadow-md ring-2 ring-primary/30" 
                    : "hover:bg-muted/50"
                )}
              >
                <mood.icon className={cn("w-8 h-8", mood.color)} />
                <span className="text-xs font-medium text-foreground">{mood.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Future Roadmap - Locked (BOTTOM of page) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8"
        >
          <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-muted-foreground" />
            قريباً
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {futureFeatures.map((feature) => (
              <div
                key={feature.id}
                className="relative p-4 rounded-2xl bg-card/40 backdrop-blur-sm border border-border/50 opacity-60"
              >
                <div className="absolute top-3 left-3">
                  <Lock className="w-4 h-4 text-muted-foreground" />
                </div>
                <feature.icon className="w-8 h-8 text-muted-foreground mb-2" />
                <p className="text-sm font-bold text-muted-foreground">{feature.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{feature.subtitle}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mood Advice Popup */}
      <AnimatePresence>
        {showMoodAdvice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowMoodAdvice(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm bg-gradient-to-br from-card to-secondary/20 rounded-3xl p-6 shadow-2xl border border-border"
            >
              <button
                onClick={() => setShowMoodAdvice(false)}
                className="absolute top-4 left-4 p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>

              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4"
                >
                  <Heart className="w-10 h-10 text-primary" />
                </motion.div>

                <h3 className="text-xl font-bold text-foreground mb-3">معليك يا ليكر</h3>
                <p className="text-foreground/80 leading-relaxed mb-6">
                  {comfortMessage}
                </p>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Wind className="w-4 h-4" />
                  <span>خذ نفساً عميقاً</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Podcast Player */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-28 left-4 right-4 bg-card/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-border z-40"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Headphones className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">{podcasts[currentPodcast].title}</p>
                <p className="text-sm text-muted-foreground">{podcasts[currentPodcast].duration}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPodcast(Math.max(0, currentPodcast - 1))}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <SkipForward className="w-5 h-5 text-foreground" />
                </button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-full bg-primary flex items-center justify-center"
                >
                  <Pause className="w-5 h-5 text-primary-foreground" />
                </button>
                <button 
                  onClick={() => setCurrentPodcast(Math.min(podcasts.length - 1, currentPodcast + 1))}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <SkipBack className="w-5 h-5 text-foreground" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
