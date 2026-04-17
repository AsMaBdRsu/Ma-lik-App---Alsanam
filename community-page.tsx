"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { 
  Users, 
  Radio, 
  Filter,
  MessageCircle,
  Heart,
  Clock,
  Mic,
  MicOff,
  Gift,
  ChevronLeft,
  Headphones,
  User,
  Plus,
  TrendingUp,
  Shield,
  Check,
  X,
  Gamepad2,
  Trophy,
  Send,
  Image,
  Paperclip
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { ShieldIcon } from '@/components/shield-badge'
import { CreateSpaceModal, type SpaceConfig } from '@/components/create-space-modal'

const forumTopics = [
  {
    id: 1,
    title: 'كيف تتعامل مع القلق اليومي؟',
    author: 'أحمد',
    authorLevel: 3 as const,
    replies: 24,
    likes: 56,
    timeAgo: '2 ساعة',
  },
  {
    id: 2,
    title: 'تجربتي مع التأمل والتنفس',
    author: 'سارة',
    authorLevel: 4 as const,
    replies: 18,
    likes: 42,
    timeAgo: '5 ساعات',
  },
  {
    id: 3,
    title: 'نصائح للنوم الهادئ',
    author: 'خالد',
    authorLevel: 2 as const,
    replies: 31,
    likes: 89,
    timeAgo: 'أمس',
  },
]

const liveSpaces = [
  {
    id: 1,
    title: 'مساء الهدوء',
    host: 'د. نورة',
    participants: 45,
    isLive: true,
    topic: 'إدارة التوتر',
  },
  {
    id: 2,
    title: 'قصص نجاح',
    host: 'ليكر أحمد',
    participants: 28,
    isLive: true,
    topic: 'التعافي',
  },
  {
    id: 3,
    title: 'تمارين صباحية',
    host: 'سارة',
    participants: 0,
    isLive: false,
    startTime: '8:00 صباحاً',
    topic: 'التأمل',
  },
]

const podiumSpeakers = [
  { name: 'سارة', isSpeaking: true, timeLeft: 45 },
  { name: 'أحمد', isSpeaking: false, timeLeft: 120 },
]

const communityRules = [
  'احترم الجميع وتعامل بلطف',
  'لا تشارك معلومات شخصية حساسة',
  'المحتوى يخضع للمراقبة لضمان بيئة آمنة',
  'لا يُسمح بالتنمر أو الإساءة',
  'احرص على السرية في قصص الآخرين',
  'في حالة الطوارئ، استخدم زر "جلسة طارئة"',
]

export function CommunityPage() {
  const [activeZone, setActiveZone] = useState<'forum' | 'spaces'>('forum')
  const [showFilter, setShowFilter] = useState(false)
  const [selectedSpace, setSelectedSpace] = useState<number | null>(null)
  const [showCreateSpace, setShowCreateSpace] = useState(false)
  const [showRules, setShowRules] = useState(false)
  const [rulesAccepted, setRulesAccepted] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizScore, setQuizScore] = useState(0)

  // Check if user has accepted rules
  useEffect(() => {
    const accepted = localStorage.getItem('malik_community_rules_accepted')
    if (!accepted) {
      setShowRules(true)
    } else {
      setRulesAccepted(true)
    }
  }, [])

  const handleAcceptRules = () => {
    localStorage.setItem('malik_community_rules_accepted', 'true')
    setRulesAccepted(true)
    setShowRules(false)
  }

  const handleCreateSpace = (config: SpaceConfig) => {
    console.log('Creating space:', config)
  }

  const handleQuizAnswer = (correct: boolean) => {
    if (correct) {
      setQuizScore(prev => prev + 10)
    }
  }

  return (
    <>
    {/* Community Rules Modal */}
    {showRules && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-md p-6 rounded-3xl bg-card max-h-[80vh] overflow-y-auto"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10">
              <Shield className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground text-center mb-2">قواعد المجتمع</h2>
          <p className="text-muted-foreground text-center mb-6">
            لضمان بيئة آمنة وداعمة للجميع
          </p>
          
          <div className="space-y-3 mb-6">
            {communityRules.map((rule, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-muted/50">
                <div className="p-1 rounded-full bg-secondary/20 shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-foreground">{rule}</span>
              </div>
            ))}
          </div>

          <button
            onClick={handleAcceptRules}
            className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-lg"
          >
            أوافق على القواعد
          </button>
        </motion.div>
      </motion.div>
    )}

    {/* Interactive Quiz Modal */}
    {showQuiz && (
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
          <button 
            onClick={() => setShowQuiz(false)}
            className="absolute top-4 left-4 p-2 rounded-xl bg-muted/50"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
          
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 rounded-full bg-accent/20">
              <Gamepad2 className="w-10 h-10 text-accent" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-foreground text-center mb-2">اختبار سريع</h2>
          <p className="text-muted-foreground text-center mb-6">اربح نقاط للإجابات الصحيحة!</p>
          
          <div className="p-4 rounded-2xl bg-muted/50 mb-6">
            <p className="font-medium text-foreground mb-4">ما هو أفضل وقت لممارسة التنفس العميق؟</p>
            <div className="space-y-2">
              {[
                { text: 'عند الشعور بالتوتر', correct: true },
                { text: 'فقط في الصباح', correct: false },
                { text: 'بعد الوجبات فقط', correct: false },
              ].map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleQuizAnswer(option.correct)}
                  className="w-full p-3 rounded-xl bg-card border border-border text-right hover:border-primary transition-colors"
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-secondary/10">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-secondary" />
              <span className="font-medium text-foreground">نقاطك</span>
            </div>
            <span className="text-xl font-bold text-secondary">+{quizScore}</span>
          </div>
        </motion.div>
      </motion.div>
    )}

    <div className="px-4 py-6 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">مجتمع ليكرز</h1>
          <p className="text-muted-foreground">مجتمعك الداعم</p>
        </div>
        <button 
          onClick={() => setShowFilter(!showFilter)}
          className="p-3 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
        >
          <Filter className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Filter Panel */}
      {showFilter && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-4 p-4 rounded-2xl bg-card border border-border"
        >
          <h3 className="font-semibold text-foreground mb-3">تصفية حسب</h3>
          <div className="flex flex-wrap gap-2">
            {['العمر', 'الحالة', 'الجنس'].map((filter) => (
              <button
                key={filter}
                className="px-4 py-2 rounded-full bg-muted text-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Zone Toggle */}
      <div className="flex gap-2 p-1.5 bg-muted rounded-2xl mb-6">
        <button
          onClick={() => setActiveZone('forum')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium",
            activeZone === 'forum' 
              ? "bg-card text-foreground shadow-sm" 
              : "text-muted-foreground"
          )}
        >
          <MessageCircle className="w-5 h-5" />
          <span>مجتمع ليكرز</span>
        </button>
        <button
          onClick={() => setActiveZone('spaces')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium",
            activeZone === 'spaces' 
              ? "bg-card text-foreground shadow-sm" 
              : "text-muted-foreground"
          )}
        >
          <Radio className="w-5 h-5" />
          <span>ليكرز سبيس</span>
        </button>
      </div>

      {activeZone === 'forum' ? (
        /* Forum Zone */
        <div className="space-y-4">
          {/* مجتمع ليكرز العام - AT THE TOP of Forum Tab */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-gradient-to-br from-[#1E88C3]/10 to-[#306754]/10 border border-[#1E88C3]/20"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-xl bg-[#1E88C3]/20">
                <Users className="w-5 h-5 text-[#1E88C3]" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">مجتمع ليكرز العام</h3>
                <p className="text-xs text-muted-foreground">متاح للجميع</p>
              </div>
              <span className="mr-auto text-xs font-medium text-[#306754] bg-[#306754]/10 px-2 py-1 rounded-full">
                1,234 عضو
              </span>
            </div>
            
            {/* Chat Input Bar */}
            <div className="flex items-center gap-2 p-2 rounded-xl bg-card border border-border">
              <input
                type="text"
                placeholder="شارك أفكارك مع المجتمع..."
                className="flex-1 px-3 py-2 bg-transparent text-foreground placeholder:text-muted-foreground outline-none"
                dir="rtl"
              />
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <Paperclip className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <Image className="w-5 h-5 text-muted-foreground" />
                </button>
                <button className="p-2 rounded-lg bg-[#1E88C3] text-white">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Create Post Button */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">أنشئ موضوعاً جديداً</span>
          </motion.button>

          {/* Forum Topics */}
          {forumTopics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="p-4 rounded-2xl bg-card border border-border"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="absolute -bottom-1 -right-1">
                    <ShieldIcon level={topic.authorLevel} className="w-4 h-5" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{topic.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{topic.author}</span>
                    <span>•</span>
                    <span>{topic.timeAgo}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <button className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span>{topic.replies}</span>
                </button>
                <button className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
                  <Heart className="w-4 h-4" />
                  <span>{topic.likes}</span>
                </button>
                <button className="mr-auto flex items-center gap-1 text-primary font-medium">
                  <span>قراءة المزيد</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        /* Spaces Zone */
        <div className="space-y-4">
          {/* Create Your Space Card */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setShowCreateSpace(true)}
            className="w-full p-5 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 border-2 border-dashed border-secondary/50 hover:border-secondary transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-secondary/20 group-hover:bg-secondary/30 transition-colors">
                <Plus className="w-6 h-6 text-secondary" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-bold text-foreground mb-1">أنشئ مساحتك الخاصة</h3>
                <p className="text-sm text-muted-foreground">شارك صوتك مع مجتمع ليكرز</p>
              </div>
              <Radio className="w-5 h-5 text-secondary" />
            </div>
          </motion.button>

          {/* Liker Podium Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 rounded-3xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-foreground">تحدي الظهور</h3>
              <span className="mr-auto text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                مباشر
              </span>
            </div>

            {/* Current Speaker */}
            <div className="flex items-center gap-4 mb-4 p-3 rounded-2xl bg-card">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-card flex items-center justify-center">
                  <Mic className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{podiumSpeakers[0].name}</p>
                <p className="text-sm text-muted-foreground">تتحدث الآن</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {Math.floor(podiumSpeakers[0].timeLeft / 60)}:{(podiumSpeakers[0].timeLeft % 60).toString().padStart(2, '0')}
                </div>
                <p className="text-xs text-muted-foreground">متبقي</p>
              </div>
            </div>

            {/* Give Points Button */}
            <button className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold">
              <Gift className="w-5 h-5" />
              <span>أعطِ نقاط</span>
            </button>

            {/* Next in Queue */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">التالي في الانتظار:</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-4 h-4 text-muted-foreground" />
                </div>
                <span className="font-medium text-foreground">{podiumSpeakers[1].name}</span>
                <span className="text-sm text-muted-foreground">2:00 دقيقة</span>
              </div>
            </div>
          </motion.div>

          {/* Live Spaces List */}
          {liveSpaces.map((space, index) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.1, duration: 0.4 }}
              onClick={() => setSelectedSpace(space.id)}
              className={cn(
                "p-4 rounded-2xl bg-card border transition-all cursor-pointer",
                selectedSpace === space.id ? "border-primary" : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center",
                  space.isLive 
                    ? "bg-gradient-to-br from-primary to-primary/70" 
                    : "bg-muted"
                )}>
                  {space.isLive ? (
                    <Radio className="w-7 h-7 text-primary-foreground animate-pulse" />
                  ) : (
                    <Clock className="w-7 h-7 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{space.title}</h3>
                    {space.isLive && (
                      <span className="text-xs font-medium text-white bg-red-500 px-2 py-0.5 rounded-full animate-pulse">
                        مباشر
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {space.host} • {space.topic}
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    {space.isLive ? (
                      <>
                        <Headphones className="w-4 h-4 text-primary" />
                        <span className="text-primary font-medium">{space.participants} مستمع</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">يبدأ {space.startTime}</span>
                      </>
                    )}
                  </div>
                </div>
                <button className={cn(
                  "px-4 py-2 rounded-xl font-medium text-sm transition-colors",
                  space.isLive 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-foreground"
                )}>
                  {space.isLive ? 'انضم' : 'تذكير'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Interactive Games & Quizzes Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => setShowQuiz(true)}
        className="w-full p-4 mt-4 rounded-2xl bg-gradient-to-r from-accent/20 to-secondary/20 border border-accent/30 flex items-center justify-center gap-3"
      >
        <Gamepad2 className="w-6 h-6 text-accent" />
        <span className="font-bold text-foreground">ألعاب واختبارات - اربح نقاط!</span>
        <Trophy className="w-5 h-5 text-secondary" />
      </motion.button>

      {/* Create Space Modal */}
      <CreateSpaceModal
        isOpen={showCreateSpace}
        onClose={() => setShowCreateSpace(false)}
        onCreate={handleCreateSpace}
      />
    </div>
    </>
  )
}
