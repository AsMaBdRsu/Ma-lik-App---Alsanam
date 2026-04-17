"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Brain, Check, ChevronLeft, Sparkles, TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface JessLeekerModalProps {
  isOpen: boolean
  onClose: () => void
  onComplete: () => void
  baselineDiagnosis?: {
    dailyLifeScore: number
    socialScore: number
  } | null
}

type StatusType = 'stable' | 'slight_change' | 'decline' | 'intervention'

interface Question {
  id: number
  text: string
  options: { id: string; label: string; score: number }[]
}

interface ComparisonResult {
  status: StatusType
  statusLabel: string
  statusColor: string
  statusIcon: typeof TrendingUp
  advice: string
  scoreChange: number
  currentScore: number
  baselineScore: number
  previousScore: number | null
  vsBaseline: 'better' | 'same' | 'worse'
  vsPrevious: 'better' | 'same' | 'worse' | null
}

const questions: Question[] = [
  {
    id: 1,
    text: 'كيف كان مزاجك اليوم؟',
    options: [
      { id: 'better', label: 'أفضل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'worse', label: 'أسوأ من المعتاد', score: 1 },
    ],
  },
  {
    id: 2,
    text: 'هل شعرت بحزن أو ضيق اليوم؟',
    options: [
      { id: 'better', label: 'أقل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'worse', label: 'أكثر من المعتاد', score: 1 },
    ],
  },
  {
    id: 3,
    text: 'هل شعرت بالقلق أو التوتر اليوم؟',
    options: [
      { id: 'better', label: 'أقل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'worse', label: 'أكثر من المعتاد', score: 1 },
    ],
  },
  {
    id: 4,
    text: 'هل واجهت صعوبة في إيقاف التفكير أو القلق؟',
    options: [
      { id: 'better', label: 'أقل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'worse', label: 'أكثر من المعتاد', score: 1 },
    ],
  },
  {
    id: 5,
    text: 'هل تجنبت التحدث أو الاختلاط مع الآخرين اليوم؟',
    options: [
      { id: 'less', label: 'أقل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'more', label: 'أكثر من المعتاد', score: 1 },
    ],
  },
  {
    id: 6,
    text: 'كيف كان تركيزك أثناء مهامك اليوم؟',
    options: [
      { id: 'better', label: 'أفضل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'worse', label: 'أسوأ من المعتاد', score: 1 },
    ],
  },
  {
    id: 7,
    text: 'هل تعرضت لنوبة خوف مفاجئة اليوم؟',
    options: [
      { id: 'no', label: 'لا', score: 3 },
      { id: 'yes', label: 'نعم', score: 1 },
    ],
  },
  {
    id: 8,
    text: 'كيف كانت جودة نومك الليلة الماضية؟',
    options: [
      { id: 'better', label: 'أفضل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'worse', label: 'أسوأ من المعتاد', score: 1 },
    ],
  },
  {
    id: 9,
    text: 'هل تجنبت شيئاً لأنه يسبب لك توتر أو يذكرك بشيء مزعج؟',
    options: [
      { id: 'less', label: 'أقل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'more', label: 'أكثر من المعتاد', score: 1 },
    ],
  },
  {
    id: 10,
    text: 'هل أثرت حالتك النفسية على يومك؟',
    options: [
      { id: 'less', label: 'أقل من المعتاد', score: 3 },
      { id: 'same', label: 'مثل المعتاد', score: 2 },
      { id: 'more', label: 'أكثر من المعتاد', score: 1 },
    ],
  },
  {
    id: 11,
    text: 'مقارنة بالأيام الماضية، حالتك اليوم كانت:',
    options: [
      { id: 'better', label: 'أفضل', score: 3 },
      { id: 'same', label: 'نفس الشيء', score: 2 },
      { id: 'worse', label: 'أسوأ', score: 1 },
    ],
  },
]

// Storage keys
const HISTORY_KEY = 'jessleeker_history'
const BASELINE_KEY = 'jessleeker_baseline'

export function JessLeekerModal({ isOpen, onClose, onComplete, baselineDiagnosis }: JessLeekerModalProps) {
  const [step, setStep] = useState<'prompt' | 'questions' | 'result'>('prompt')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, { id: string; score: number }>>({})
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null)
  const [baselineScore, setBaselineScore] = useState<number>(0)
  const [previousScore, setPreviousScore] = useState<number | null>(null)

  // Load baseline and previous scores on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && isOpen) {
      // Get baseline from بوصلة ليكر diagnosis or stored baseline
      let baseline = 0
      
      // First check if we have a passed baseline from the diagnostic
      if (baselineDiagnosis) {
        baseline = (baselineDiagnosis.dailyLifeScore + baselineDiagnosis.socialScore) / 2
        localStorage.setItem(BASELINE_KEY, JSON.stringify({
          score: baseline,
          dailyLife: baselineDiagnosis.dailyLifeScore,
          social: baselineDiagnosis.socialScore,
          timestamp: Date.now()
        }))
      } else {
        // Otherwise check localStorage
        const storedBaseline = localStorage.getItem(BASELINE_KEY)
        if (storedBaseline) {
          const parsed = JSON.parse(storedBaseline)
          baseline = parsed.score
        }
      }
      setBaselineScore(baseline)

      // Get previous periodic entry score
      const history = localStorage.getItem(HISTORY_KEY)
      if (history) {
        const parsed = JSON.parse(history)
        if (parsed.score) {
          setPreviousScore(parsed.score)
        }
      }
    }
  }, [isOpen, baselineDiagnosis])

  const calculateScore = (answerRecord: Record<number, { id: string; score: number }>): number => {
    const totalPossible = questions.reduce((sum, q) => sum + 3, 0)
    const actual = Object.values(answerRecord).reduce((sum, a) => sum + a.score, 0)
    return Math.round((actual / totalPossible) * 100)
  }

  const analyzeComparison = (currentScore: number): ComparisonResult => {
    // Compare with baseline (بوصلة ليكر)
    const vsBaselineChange = baselineScore > 0 ? currentScore - baselineScore : 0
    
    // Compare with previous periodic entry
    const vsPreviousChange = previousScore ? currentScore - previousScore : null
    
    // Determine overall status based on trend from first day until now
    let status: StatusType
    let statusLabel: string
    let statusColor: string
    let statusIcon: typeof TrendingUp
    let advice: string

    // Primary comparison is against baseline
    if (vsBaselineChange >= 5) {
      status = 'stable'
      statusLabel = 'مستقر - تحسن ملحوظ'
      statusColor = '#306754'
      statusIcon = TrendingUp
      advice = 'حالتك النفسية تتحسن مقارنة ببداية رحلتك! استمر في العناية بنفسك.'
    } else if (vsBaselineChange >= -5 && vsBaselineChange < 5) {
      status = 'slight_change'
      statusLabel = 'تغير بسيط'
      statusColor = '#1E88C3'
      statusIcon = Minus
      advice = 'حالتك مستقرة نسبياً. حاول الاسترخاء وممارسة تمارين التنفس يومياً.'
    } else if (vsBaselineChange >= -15 && vsBaselineChange < -5) {
      status = 'decline'
      statusLabel = 'مؤشرات تراجع'
      statusColor = '#F1BC9A'
      statusIcon = TrendingDown
      advice = 'لاحظنا بعض التراجع منذ بداية رحلتك. ننصح بجلسة مع أخصائي أو التحدث مع شخص تثق به.'
    } else {
      status = 'intervention'
      statusLabel = 'تحتاج تدخل مبكر'
      statusColor = '#E53935'
      statusIcon = AlertTriangle
      advice = 'نلاحظ تغيرات مهمة في حالتك مقارنة ببدايتك معنا. ننصح بالتواصل مع أخصائي نفسي في أقرب وقت.'
    }

    // Determine vs baseline direction
    let vsBaseline: 'better' | 'same' | 'worse' = 'same'
    if (vsBaselineChange > 5) vsBaseline = 'better'
    else if (vsBaselineChange < -5) vsBaseline = 'worse'

    // Determine vs previous direction
    let vsPrevious: 'better' | 'same' | 'worse' | null = null
    if (vsPreviousChange !== null) {
      if (vsPreviousChange > 3) vsPrevious = 'better'
      else if (vsPreviousChange < -3) vsPrevious = 'worse'
      else vsPrevious = 'same'
    }

    return {
      status,
      statusLabel,
      statusColor,
      statusIcon,
      advice,
      scoreChange: vsBaselineChange,
      currentScore,
      baselineScore,
      previousScore,
      vsBaseline,
      vsPrevious,
    }
  }

  const handleAnswer = (option: { id: string; score: number }) => {
    const newAnswers = { ...answers, [questions[currentQuestion].id]: option }
    setAnswers(newAnswers)
    
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1)
      }, 300)
    } else {
      setTimeout(() => {
        const currentScore = calculateScore(newAnswers)
        
        // Save to history
        if (typeof window !== 'undefined') {
          localStorage.setItem(HISTORY_KEY, JSON.stringify({
            answers: newAnswers,
            score: currentScore,
            timestamp: Date.now(),
          }))
        }
        
        const result = analyzeComparison(currentScore)
        setComparisonResult(result)
        setStep('result')
      }, 300)
    }
  }

  const handleStartQuestions = () => {
    setStep('questions')
    setCurrentQuestion(0)
    setAnswers({})
  }

  const handleClose = () => {
    setStep('prompt')
    setCurrentQuestion(0)
    setAnswers({})
    setComparisonResult(null)
    onClose()
  }

  const handleComplete = () => {
    setStep('prompt')
    setCurrentQuestion(0)
    setAnswers({})
    setComparisonResult(null)
    onComplete()
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background"
      >
        {/* Prompt Screen - "Now" or "Later" */}
        {step === 'prompt' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen flex flex-col p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-end mb-8">
              <button
                onClick={handleClose}
                className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-[#1E88C3] to-[#306754] flex items-center justify-center mb-6 shadow-xl shadow-[#1E88C3]/30"
              >
                <Brain className="w-12 h-12 text-white" />
              </motion.div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-foreground mb-4">جسّليكر</h1>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed max-w-sm mb-8">
                جس نبض يومك وشوف كيف الأمور ماشية معك مقارنة برحلتك من البداية
              </p>

              {/* Info Badge */}
              <div className="px-4 py-2 rounded-full bg-[#F1BC9A]/20 text-[#F1BC9A] text-sm mb-8">
                11 سؤال فقط - أقل من 3 دقائق
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleStartQuestions}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#1E88C3] to-[#306754] text-white font-bold text-lg shadow-lg shadow-[#1E88C3]/30"
              >
                جاوب الآن
              </button>
              <button
                onClick={handleClose}
                className="w-full py-4 rounded-2xl bg-muted text-foreground font-medium"
              >
                لاحقاً
              </button>
            </div>
          </motion.div>
        )}

        {/* Questions Screen */}
        {step === 'questions' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col p-6"
          >
            {/* Header with Progress */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => {
                    if (currentQuestion > 0) {
                      setCurrentQuestion(currentQuestion - 1)
                    } else {
                      setStep('prompt')
                    }
                  }}
                  className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-foreground" />
                </button>
                <span className="text-sm text-muted-foreground">
                  {currentQuestion + 1} / {questions.length}
                </span>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#1E88C3] to-[#306754] rounded-full"
                />
              </div>
            </div>

            {/* Question */}
            <div className="flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <h2 className="text-2xl font-bold text-foreground mb-8 leading-relaxed">
                    {questions[currentQuestion].text}
                  </h2>

                  {/* Options */}
                  <div className="space-y-3 max-w-sm mx-auto">
                    {questions[currentQuestion].options.map((option, index) => (
                      <motion.button
                        key={option.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleAnswer(option)}
                        className={cn(
                          "w-full py-4 px-6 rounded-2xl border-2 text-lg font-medium transition-all",
                          answers[questions[currentQuestion].id]?.id === option.id
                            ? "bg-[#1E88C3] border-[#1E88C3] text-white"
                            : "bg-card border-border text-foreground hover:border-[#1E88C3]/50"
                        )}
                      >
                        {option.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Result Screen - Master Comparison */}
        {step === 'result' && comparisonResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 text-center"
          >
            {/* Status Icon with Color */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: `${comparisonResult.statusColor}20` }}
            >
              <comparisonResult.statusIcon 
                className="w-12 h-12" 
                style={{ color: comparisonResult.statusColor }}
              />
            </motion.div>

            {/* Status Label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: `${comparisonResult.statusColor}20` }}
            >
              <span 
                className="font-bold text-lg"
                style={{ color: comparisonResult.statusColor }}
              >
                {comparisonResult.statusLabel}
              </span>
            </motion.div>

            {/* Score Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="w-full max-w-sm p-4 rounded-2xl bg-card border border-border mb-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-muted-foreground">نتيجتك اليوم</span>
                <span className="text-2xl font-bold text-foreground">{comparisonResult.currentScore}%</span>
              </div>
              
              {/* vs Baseline (بوصلة ليكر) */}
              {comparisonResult.baselineScore > 0 && (
                <div className="flex items-center justify-between py-2 border-t border-border">
                  <span className="text-sm text-muted-foreground">مقارنة ببوصلة ليكر</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{comparisonResult.baselineScore}%</span>
                    <span className={cn(
                      "text-sm font-medium px-2 py-0.5 rounded-full",
                      comparisonResult.vsBaseline === 'better' && "bg-[#306754]/20 text-[#306754]",
                      comparisonResult.vsBaseline === 'same' && "bg-[#1E88C3]/20 text-[#1E88C3]",
                      comparisonResult.vsBaseline === 'worse' && "bg-[#E53935]/20 text-[#E53935]"
                    )}>
                      {comparisonResult.vsBaseline === 'better' && 'تحسن'}
                      {comparisonResult.vsBaseline === 'same' && 'مستقر'}
                      {comparisonResult.vsBaseline === 'worse' && 'تراجع'}
                    </span>
                  </div>
                </div>
              )}

              {/* vs Previous Entry */}
              {comparisonResult.previousScore && comparisonResult.vsPrevious && (
                <div className="flex items-center justify-between py-2 border-t border-border">
                  <span className="text-sm text-muted-foreground">مقارنة بآخر جس نبض</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{comparisonResult.previousScore}%</span>
                    <span className={cn(
                      "text-sm font-medium px-2 py-0.5 rounded-full",
                      comparisonResult.vsPrevious === 'better' && "bg-[#306754]/20 text-[#306754]",
                      comparisonResult.vsPrevious === 'same' && "bg-[#1E88C3]/20 text-[#1E88C3]",
                      comparisonResult.vsPrevious === 'worse' && "bg-[#E53935]/20 text-[#E53935]"
                    )}>
                      {comparisonResult.vsPrevious === 'better' && 'تحسن'}
                      {comparisonResult.vsPrevious === 'same' && 'مستقر'}
                      {comparisonResult.vsPrevious === 'worse' && 'تراجع'}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Advice */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground max-w-sm mb-8 leading-relaxed"
            >
              {comparisonResult.advice}
            </motion.p>

            {/* Continue Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              onClick={handleComplete}
              className="w-full max-w-sm py-4 rounded-2xl bg-gradient-to-r from-[#1E88C3] to-[#306754] text-white font-bold text-lg shadow-lg shadow-[#1E88C3]/30"
            >
              متابعة
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
