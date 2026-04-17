"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Crown, 
  Check, 
  Sparkles,
  Shield,
  MessageCircle,
  Brain,
  Clock,
  X
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SubscriptionScreenProps {
  onStartTrial: () => void
  onSubscribe: () => void
  onSkip: () => void
}

const features = [
  { icon: Clock, text: 'مرونة في الدفع والإلغاء في أي وقت' },
  { icon: Brain, text: 'أخصائي ذكي برو معليكر 24/7' },
  { icon: Shield, text: 'دعم متخصص من المحترفين' },
  { icon: MessageCircle, text: 'تمارين وبودكاست حصرية' },
]

const plans = [
  {
    id: 'trial',
    name: 'تجربة مجانية',
    price: 'مجاني',
    duration: '7 أيام',
    highlight: true,
    features: ['كل المميزات', 'بدون التزام', 'تذكير قبل انتهاء التجربة بيومين'],
  },
  {
    id: 'weekly',
    name: 'أسبوعي',
    price: '75',
    currency: 'ر.س',
    duration: '/أسبوع',
    highlight: false,
    features: ['مرونة في الدفع', 'إلغاء في أي وقت', 'دعم متخصص'],
  },
  {
    id: 'monthly',
    name: 'شهري',
    price: '150',
    currency: 'ر.س',
    duration: '/شهر',
    highlight: false,
    badge: 'الأفضل قيمة',
    features: ['كل المميزات', 'دعم أولوية', 'وفر 50%'],
  },
]

export function SubscriptionScreen({ onStartTrial, onSubscribe, onSkip }: SubscriptionScreenProps) {
  const [selectedPlan, setSelectedPlan] = useState('trial')

  const handleContinue = () => {
    if (selectedPlan === 'trial') {
      onStartTrial()
    } else {
      onSubscribe()
    }
  }

  return (
    <div className="min-h-screen bg-background px-6 py-8 flex flex-col">
      {/* Skip Button */}
      <div className="flex justify-end mb-4">
        <button 
          onClick={onSkip}
          className="p-2 rounded-xl text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 mb-4">
          <Crown className="w-10 h-10 text-amber-600" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          معليك
        </h1>
        <p className="text-muted-foreground">
          ابدأ رحلة التعافي الكاملة
        </p>
      </motion.div>

      {/* Features List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20">
          <div className="grid gap-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary/10">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Plans */}
      <div className="flex-1 space-y-3">
        {plans.map((plan, index) => (
          <motion.button
            key={plan.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            onClick={() => setSelectedPlan(plan.id)}
            className={cn(
              "w-full p-4 rounded-2xl border-2 transition-all text-right relative",
              selectedPlan === plan.id
                ? plan.highlight 
                  ? "border-primary bg-primary/5"
                  : "border-primary bg-primary/5"
                : "border-border bg-card hover:border-primary/50"
            )}
          >
            {plan.badge && (
              <span className="absolute -top-2 left-4 px-3 py-1 text-xs font-bold bg-secondary text-secondary-foreground rounded-full">
                {plan.badge}
              </span>
            )}
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                selectedPlan === plan.id 
                  ? "border-primary bg-primary" 
                  : "border-muted-foreground"
              )}>
                {selectedPlan === plan.id && (
                  <Check className="w-4 h-4 text-primary-foreground" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-foreground">{plan.name}</span>
                  {plan.highlight && (
                    <Sparkles className="w-4 h-4 text-primary" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.features.join(' • ')}
                </p>
              </div>
              <div className="text-left">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-foreground">{plan.price}</span>
                  {plan.currency && (
                    <span className="text-sm text-muted-foreground">{plan.currency}</span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">{plan.duration}</span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 space-y-3"
      >
        <button
          onClick={handleContinue}
          className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-lg shadow-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
        >
          {selectedPlan === 'trial' ? (
            <>
              <Sparkles className="w-5 h-5" />
              <span>ابدأ التجربة المجانية</span>
            </>
          ) : (
            <>
              <Crown className="w-5 h-5" />
              <span>اشترك الآن</span>
            </>
          )}
        </button>
        <p className="text-center text-xs text-muted-foreground">
          بالاستمرار، أنت توافق على شروط الاستخدام وسياسة الخصوصية
        </p>
      </motion.div>
    </div>
  )
}
