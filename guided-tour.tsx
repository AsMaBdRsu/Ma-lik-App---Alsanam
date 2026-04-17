"use client"

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Home,
  Calendar,
  BookOpen,
  Users,
  User,
  PhoneCall,
  Hand
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface GuidedTourProps {
  isOpen: boolean
  onClose: () => void
}

const tourSteps = [
  {
    id: 'home',
    title: 'الصفحة الرئيسية',
    description: 'هنا ترى نظرة عامة على حالتك، جلساتك القادمة، وآخر الأنشطة في المجتمع.',
    icon: Home,
    position: { bottom: '80px', left: '50%', transform: 'translateX(-50%)' },
    handPosition: { bottom: '160px', left: '50%' },
    handRotation: 180,
  },
  {
    id: 'sessions',
    title: 'جلساتي',
    description: 'هنا تجد جلساتك مع الأخصائيين. احجز مع معالج محترف، أو تحدث مع برو معليكر الذكي، أو تواصل مع معليكرين متعافين.',
    icon: Calendar,
    position: { bottom: '80px', right: '70px' },
    handPosition: { bottom: '160px', right: '80px' },
    handRotation: 180,
  },
  {
    id: 'unsliker',
    title: 'أُنسليكر',
    description: 'مساحتك الشخصية للتدوين وكتابة أفكارك، الاستماع لبودكاست ملهمة، وممارسة تمارين التنفس والاسترخاء.',
    icon: BookOpen,
    position: { bottom: '80px', left: '50%', transform: 'translateX(-50%)' },
    handPosition: { bottom: '160px', left: '50%' },
    handRotation: 180,
  },
  {
    id: 'community',
    title: 'ليكرز',
    description: 'انضم للمجتمع! شارك في المنتديات، استمع لمساحات صوتية مباشرة، وشارك في تحدي منصة ليكر.',
    icon: Users,
    position: { bottom: '80px', left: '70px' },
    handPosition: { bottom: '160px', left: '80px' },
    handRotation: 180,
  },
  {
    id: 'profile',
    title: 'حسابي',
    description: 'تابع تقدمك، شاهد إنجازاتك ودرعك، وخصص إعداداتك. هنا أيضاً تجد زر دليكر للجولة!',
    icon: User,
    position: { bottom: '80px', left: '20px' },
    handPosition: { bottom: '160px', left: '30px' },
    handRotation: 180,
  },
  {
    id: 'emergency',
    title: 'جلسة طوارئ',
    description: 'في صفحة جلساتي، ستجد زر جلسة طارئة. في أي وقت تحتاج دعماً فورياً، اضغط عليه للتواصل مع متخصص فوراً.',
    icon: PhoneCall,
    position: { bottom: '200px', left: '50%', transform: 'translateX(-50%)' },
    handPosition: { bottom: '280px', left: '50%' },
    handRotation: 180,
  },
]

export function GuidedTour({ isOpen, onClose }: GuidedTourProps) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0)
    }
  }, [isOpen])

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onClose()
    }
  }

  const step = tourSteps[currentStep]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100]"
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-foreground/90" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 rounded-xl bg-card text-foreground z-20 hover:bg-muted transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Progress */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {tourSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={cn(
                  "w-8 h-1.5 rounded-full transition-colors",
                  index <= currentStep ? "bg-primary" : "bg-card/30"
                )}
              />
            ))}
          </div>

          {/* Spotlight Effect with highlighted icon */}
          <motion.div
            key={`spotlight-${step.id}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute z-10"
            style={step.position as React.CSSProperties}
          >
            <div className="relative">
              {/* Glow rings */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 w-16 h-16 rounded-full bg-primary/30 -translate-x-1/2 -translate-y-1/2"
                style={{ left: '50%', top: '50%' }}
              />
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                className="absolute inset-0 w-20 h-20 rounded-full bg-primary/20 -translate-x-1/2 -translate-y-1/2"
                style={{ left: '50%', top: '50%' }}
              />
              
              {/* Icon */}
              <div className="relative w-14 h-14 rounded-2xl bg-card shadow-lg flex items-center justify-center">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
            </div>
          </motion.div>

          {/* Animated Hand Pointer */}
          <motion.div
            key={`hand-${step.id}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ 
              opacity: 1, 
              y: [0, -10, 0],
            }}
            transition={{ 
              y: { duration: 1, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute z-30"
            style={{
              ...step.handPosition as React.CSSProperties,
              transform: `translateX(-50%) rotate(${step.handRotation}deg)`,
            }}
          >
            <Hand className="w-12 h-12 text-secondary drop-shadow-lg" fill="currentColor" />
          </motion.div>

          {/* Explanation Card */}
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="absolute left-4 right-4 top-1/2 -translate-y-1/2 p-6 rounded-3xl bg-card shadow-2xl z-20"
          >
            {/* Step indicator */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-primary/10">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <div>
                <span className="text-sm text-muted-foreground block">
                  الخطوة {currentStep + 1} من {tourSteps.length}
                </span>
                <h2 className="text-xl font-bold text-foreground">{step.title}</h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              {step.description}
            </p>

            {/* Click to continue hint */}
            <motion.button
              onClick={handleNext}
              className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-colors"
              whileTap={{ scale: 0.98 }}
            >
              {currentStep < tourSteps.length - 1 ? (
                <span className="flex items-center justify-center gap-2">
                  <span>التالي</span>
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    ←
                  </motion.span>
                </span>
              ) : (
                'ابدأ استخدام التطبيق'
              )}
            </motion.button>
            
            {/* Skip option */}
            {currentStep < tourSteps.length - 1 && (
              <button 
                onClick={onClose}
                className="w-full mt-3 py-2 text-muted-foreground text-sm hover:text-foreground transition-colors"
              >
                تخطي الجولة
              </button>
            )}
          </motion.div>

          {/* Bottom Navigation Preview (darkened) */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-card/20 backdrop-blur-sm border-t border-border/20" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
