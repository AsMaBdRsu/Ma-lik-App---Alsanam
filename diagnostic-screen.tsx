"use client"

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, Compass, Brain, Heart, Users, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DiagnosticScreenProps {
  onComplete: (answers: { questionId: number; answer: string }[], diagnosis: DiagnosisResult) => void
  onBack: () => void
}

// Part A: Yes/No Questions
const partAQuestions = [
  // Depression indicators (Q1-Q3)
  {
    id: 1,
    category: 'depression',
    question: 'هل تشعر بالحزن أو الفراغ الداخلي لفترات طويلة؟',
    type: 'yesno' as const,
  },
  {
    id: 2,
    category: 'depression',
    question: 'هل فقدت الاهتمام بالأشياء اللي كانت تسعدك؟',
    type: 'yesno' as const,
  },
  {
    id: 3,
    category: 'depression',
    question: 'هل تواجه صعوبة في النوم أو تنام أكثر من اللازم؟',
    type: 'yesno' as const,
  },
  // ADHD indicators (Q4-Q5)
  {
    id: 4,
    category: 'adhd',
    question: 'هل تجد صعوبة في التركيز على مهمة واحدة لفترة طويلة؟',
    type: 'yesno' as const,
  },
  {
    id: 5,
    category: 'adhd',
    question: 'هل تنسى كثير المواعيد أو الأشياء المهمة؟',
    type: 'yesno' as const,
  },
  // PTSD indicators (Q6-Q8)
  {
    id: 6,
    category: 'ptsd',
    question: 'هل مررت بتجربة صعبة أو صادمة تأثر عليك لحد الآن؟',
    type: 'yesno' as const,
  },
  {
    id: 7,
    category: 'ptsd',
    question: 'هل تتجنب أماكن أو أشخاص يذكرونك بتجربة مؤلمة؟',
    type: 'yesno' as const,
  },
  {
    id: 8,
    category: 'ptsd',
    question: 'هل تراودك ذكريات أو كوابيس عن أحداث ماضية مزعجة؟',
    type: 'yesno' as const,
  },
]

// Part B: Scale Questions (Never to Always)
const partBQuestions = [
  // Daily Life Management
  {
    id: 9,
    category: 'daily_life',
    question: 'قدرتك على تنظيم وقتك ومهامك اليومية؟',
    type: 'scale' as const,
  },
  {
    id: 10,
    category: 'daily_life',
    question: 'قدرتك على اتخاذ القرارات المهمة؟',
    type: 'scale' as const,
  },
  {
    id: 11,
    category: 'daily_life',
    question: 'قدرتك على إنجاز المهام من البداية للنهاية؟',
    type: 'scale' as const,
  },
  // Social Skills
  {
    id: 12,
    category: 'social',
    question: 'راحتك في التعامل مع الناس والمواقف الاجتماعية؟',
    type: 'scale' as const,
  },
  {
    id: 13,
    category: 'social',
    question: 'قدرتك على حل الخلافات بطريقة صحية؟',
    type: 'scale' as const,
  },
  {
    id: 14,
    category: 'social',
    question: 'شعورك بالانتماء والتواصل مع الآخرين؟',
    type: 'scale' as const,
  },
]

const scaleOptions = [
  { value: 'never', label: 'أبداً', score: 0 },
  { value: 'rarely', label: 'نادراً', score: 1 },
  { value: 'sometimes', label: 'أحياناً', score: 2 },
  { value: 'often', label: 'غالباً', score: 3 },
  { value: 'always', label: 'دائماً', score: 4 },
]

const allQuestions = [...partAQuestions, ...partBQuestions]

export interface DiagnosisResult {
  primary: 'depression' | 'adhd' | 'ptsd' | 'balanced'
  dailyLifeScore: number
  socialScore: number
  impactAreas: string[]
  recommendations: {
    tools: string[]
    sessions: string[]
  }
}

export function DiagnosticScreen({ onComplete, onBack }: DiagnosticScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showIntro, setShowIntro] = useState(true)

  const currentQuestion = allQuestions[currentIndex]
  const currentAnswer = answers[currentQuestion?.id]
  const isPartA = currentIndex < partAQuestions.length
  const partLabel = isPartA ? 'الجزء الأول' : 'الجزء الثاني'
  const partDescription = isPartA ? 'أسئلة نعم/لا' : 'مقياس التقييم'

  const progress = ((currentIndex + 1) / allQuestions.length) * 100

  const handleSelect = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }))
  }

  const analyzeDiagnosis = (): DiagnosisResult => {
    // Count Yes answers for each category
    const depressionYes = partAQuestions
      .filter(q => q.category === 'depression')
      .filter(q => answers[q.id] === 'yes').length

    const adhdYes = partAQuestions
      .filter(q => q.category === 'adhd')
      .filter(q => answers[q.id] === 'yes').length

    const ptsdYes = partAQuestions
      .filter(q => q.category === 'ptsd')
      .filter(q => answers[q.id] === 'yes').length

    // Calculate Part B scores
    const dailyLifeQuestions = partBQuestions.filter(q => q.category === 'daily_life')
    const socialQuestions = partBQuestions.filter(q => q.category === 'social')

    const dailyLifeScore = dailyLifeQuestions.reduce((sum, q) => {
      const option = scaleOptions.find(o => o.value === answers[q.id])
      return sum + (option?.score || 0)
    }, 0) / (dailyLifeQuestions.length * 4) * 100

    const socialScore = socialQuestions.reduce((sum, q) => {
      const option = scaleOptions.find(o => o.value === answers[q.id])
      return sum + (option?.score || 0)
    }, 0) / (socialQuestions.length * 4) * 100

    // Determine primary diagnosis
    let primary: DiagnosisResult['primary'] = 'balanced'
    const impactAreas: string[] = []
    const tools: string[] = []
    const sessions: string[] = []

    if (depressionYes >= 2) {
      primary = 'depression'
      impactAreas.push('الطاقة والدافعية')
      impactAreas.push('جودة النوم')
      tools.push('بودليكر')
      sessions.push('جلسات مع أخصائي')
    } else if (ptsdYes >= 2) {
      primary = 'ptsd'
      impactAreas.push('الشعور بالأمان')
      impactAreas.push('الراحة النفسية')
      tools.push('تمارين التنفس')
      sessions.push('جلسات مع أخصائي')
    } else if (adhdYes >= 1 && dailyLifeScore < 60) {
      primary = 'adhd'
      impactAreas.push('التركيز والانتباه')
      impactAreas.push('إدارة الوقت')
      tools.push('أُنسليكر (فضفضة)')
      tools.push('تمارين التنفس')
    }

    // Add social impact if score is low
    if (socialScore < 50) {
      impactAreas.push('التواصل الاجتماعي')
      impactAreas.push('حل الخلافات')
      tools.push('مجتمع ليكرز')
      tools.push('ليكرز سبيس')
    }

    // Add daily life impact if score is low
    if (dailyLifeScore < 50) {
      impactAreas.push('اتخاذ القرارات')
      impactAreas.push('إنجاز المهام')
      if (!tools.includes('أُنسليكر (فضفضة)')) {
        tools.push('أُنسليكر (فضفضة)')
      }
    }

    return {
      primary,
      dailyLifeScore: Math.round(dailyLifeScore),
      socialScore: Math.round(socialScore),
      impactAreas: [...new Set(impactAreas)],
      recommendations: {
        tools: [...new Set(tools)],
        sessions: [...new Set(sessions)],
      },
    }
  }

  const handleNext = () => {
    if (currentIndex < allQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      const diagnosis = analyzeDiagnosis()
      const answersArray = Object.entries(answers).map(([id, answer]) => ({
        questionId: parseInt(id),
        answer,
      }))
      onComplete(answersArray, diagnosis)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  // Intro Screen
  if (showIntro) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-8 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm"
        >
          {/* Compass Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1E88C3] to-[#306754] flex items-center justify-center shadow-xl shadow-[#1E88C3]/30"
          >
            <Compass className="w-12 h-12 text-white" />
          </motion.div>

          <h1 className="text-3xl font-bold text-[#1E88C3] mb-3">
            بوصلة ليكر
          </h1>
          <p className="text-lg text-foreground mb-8 leading-relaxed">
            خطوة عشان نفهمك أكثر، ونضبط بوصلة يومك وعلاقاتك
          </p>

          {/* Info Cards */}
          <div className="space-y-3 mb-8">
            <div className="p-4 rounded-2xl bg-[#F2EBDB] border border-[#F1BC9A]/30">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#1E88C3]/10">
                  <Brain className="w-5 h-5 text-[#1E88C3]" />
                </div>
                <div className="text-right flex-1">
                  <p className="font-semibold text-foreground">الجزء الأول</p>
                  <p className="text-sm text-muted-foreground">8 أسئلة نعم/لا</p>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F2EBDB] border border-[#F1BC9A]/30">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#306754]/10">
                  <Users className="w-5 h-5 text-[#306754]" />
                </div>
                <div className="text-right flex-1">
                  <p className="font-semibold text-foreground">الجزء الثاني</p>
                  <p className="text-sm text-muted-foreground">6 أسئلة مقياس</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowIntro(false)}
            className="w-full py-4 rounded-2xl bg-[#1E88C3] text-white font-bold text-lg shadow-lg shadow-[#1E88C3]/30 hover:opacity-90 transition-opacity"
          >
            يلا نبدأ
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 bg-background">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="p-2 rounded-xl hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <div className="text-center">
          <h1 className="text-xl font-bold text-[#1E88C3] flex items-center gap-2">
            <Compass className="w-5 h-5" />
            بوصلة ليكر
          </h1>
          <p className="text-xs text-muted-foreground">{partLabel} - {partDescription}</p>
        </div>
        <div className="w-10" />
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>السؤال {currentIndex + 1} من {allQuestions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-[#F2EBDB] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: isPartA
                ? 'linear-gradient(90deg, #1E88C3, #306754)'
                : 'linear-gradient(90deg, #F1BC9A, #1E88C3)',
            }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-card rounded-3xl p-6 shadow-sm border border-border"
          >
            <h2 className="text-xl font-semibold text-foreground mb-6 text-center leading-relaxed">
              {currentQuestion.question}
            </h2>

            {currentQuestion.type === 'yesno' ? (
              /* Yes/No Options */
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleSelect('yes')}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all flex items-center justify-center",
                    currentAnswer === 'yes'
                      ? "border-[#1E88C3] bg-[#1E88C3]/10"
                      : "border-border hover:border-[#1E88C3]/50"
                  )}
                >
                  <span className={cn(
                    "text-2xl font-semibold",
                    currentAnswer === 'yes' ? "text-[#1E88C3]" : "text-foreground"
                  )}>
                    نعم
                  </span>
                </button>
                <button
                  onClick={() => handleSelect('no')}
                  className={cn(
                    "p-6 rounded-2xl border-2 transition-all flex items-center justify-center",
                    currentAnswer === 'no'
                      ? "border-[#306754] bg-[#306754]/10"
                      : "border-border hover:border-[#306754]/50"
                  )}
                >
                  <span className={cn(
                    "text-2xl font-semibold",
                    currentAnswer === 'no' ? "text-[#306754]" : "text-foreground"
                  )}>
                    لا
                  </span>
                </button>
              </div>
            ) : (
              /* Scale Options */
              <div className="space-y-3">
                {scaleOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all",
                      currentAnswer === option.value
                        ? "border-[#F1BC9A] bg-[#F1BC9A]/10"
                        : "border-border hover:border-[#F1BC9A]/50"
                    )}
                  >
                    <span className={cn(
                      "text-lg font-medium",
                      currentAnswer === option.value ? "text-[#1E88C3]" : "text-foreground"
                    )}>
                      {option.label}
                    </span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-3 h-3 rounded-full transition-colors",
                            i <= option.score
                              ? currentAnswer === option.value
                                ? "bg-[#F1BC9A]"
                                : "bg-muted-foreground/30"
                              : "bg-muted"
                          )}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={cn(
            "flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-medium transition-all",
            currentIndex === 0
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-[#306754] text-white hover:opacity-90"
          )}
        >
          <ChevronRight className="w-5 h-5" />
          <span>السابق</span>
        </button>
        <button
          onClick={handleNext}
          disabled={!currentAnswer}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold transition-all",
            currentAnswer
              ? "bg-[#1E88C3] text-white shadow-lg shadow-[#1E88C3]/30"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          )}
        >
          <span>{currentIndex === allQuestions.length - 1 ? 'شوف النتيجة' : 'التالي'}</span>
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
