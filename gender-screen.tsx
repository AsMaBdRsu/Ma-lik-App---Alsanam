"use client"

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GenderScreenProps {
  onSelect: (gender: 'male' | 'female') => void
  onBack: () => void
}

export function GenderScreen({ onSelect, onBack }: GenderScreenProps) {
  return (
    <div className="min-h-screen bg-background px-6 py-8 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={onBack}
          className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
        >
          <ArrowRight className="w-5 h-5 text-foreground" />
        </button>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div 
              key={i} 
              className={cn(
                "w-2 h-2 rounded-full",
                i <= 3 ? "bg-[#1E88C3]" : "bg-muted"
              )} 
            />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-2xl font-bold text-foreground mb-3">
          اختر جنسك
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          لنعرض لك الخيارات المناسبة لشخصيتك
        </p>
      </motion.div>

      {/* Gender Options - Memoji Style */}
      <div className="flex-1 flex flex-col gap-6 max-w-sm mx-auto w-full">
        {/* Male Option */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => onSelect('male')}
          className="flex-1 min-h-[200px] p-6 rounded-3xl bg-gradient-to-br from-[#1E88C3]/10 to-[#1E88C3]/5 border-2 border-[#1E88C3]/20 hover:border-[#1E88C3]/50 transition-all group"
        >
          <div className="flex flex-col items-center justify-center h-full gap-4">
            {/* Male Memoji with Shemagh */}
            <div className="w-28 h-28 relative">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <defs>
                  <radialGradient id="maleSkinG" cx="40%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#FFE4D6" />
                    <stop offset="60%" stopColor="#F5D0B9" />
                    <stop offset="100%" stopColor="#D4A88A" />
                  </radialGradient>
                  <linearGradient id="ghutraG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="50%" stopColor="#F8F8F8" />
                    <stop offset="100%" stopColor="#EEEEEE" />
                  </linearGradient>
                  <linearGradient id="aghalG" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2a2a2a" />
                    <stop offset="100%" stopColor="#1a1a1a" />
                  </linearGradient>
                  <radialGradient id="eyeIrisM" cx="45%" cy="40%" r="50%">
                    <stop offset="0%" stopColor="#8B5A2A" />
                    <stop offset="60%" stopColor="#5D3A1A" />
                    <stop offset="100%" stopColor="#3D2510" />
                  </radialGradient>
                </defs>
                
                {/* Ghutra (white headcover) */}
                <ellipse cx="60" cy="52" rx="48" ry="46" fill="url(#ghutraG)" />
                <ellipse cx="32" cy="90" rx="24" ry="30" fill="#F5F5F5" />
                <ellipse cx="88" cy="90" rx="24" ry="30" fill="#F5F5F5" />
                {/* Ghutra texture lines */}
                <path d="M30 50 Q25 70 28 95" stroke="#E0E0E0" strokeWidth="1" fill="none" opacity="0.5"/>
                <path d="M90 50 Q95 70 92 95" stroke="#E0E0E0" strokeWidth="1" fill="none" opacity="0.5"/>
                
                {/* Aghal (black cord) */}
                <ellipse cx="60" cy="24" rx="35" ry="10" fill="url(#aghalG)" />
                <ellipse cx="60" cy="24" rx="30" ry="6" fill="none" stroke="#1a1a1a" strokeWidth="4" />
                
                {/* Face */}
                <ellipse cx="60" cy="58" rx="32" ry="38" fill="url(#maleSkinG)" />
                
                {/* Eyebrows - thick, masculine */}
                <path d="M42 48 Q50 44 58 48" stroke="#3a2515" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M62 48 Q70 44 78 48" stroke="#3a2515" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                
                {/* Eyes - large, expressive Memoji style */}
                <ellipse cx="48" cy="56" rx="7" ry="6" fill="white" />
                <circle cx="48" cy="57" r="4.5" fill="url(#eyeIrisM)" />
                <circle cx="48" cy="57" r="2.2" fill="#1a1a1a" />
                <circle cx="46" cy="55" r="2" fill="white" opacity="0.95" />
                <circle cx="50" cy="58" r="1" fill="white" opacity="0.6" />
                
                <ellipse cx="72" cy="56" rx="7" ry="6" fill="white" />
                <circle cx="72" cy="57" r="4.5" fill="url(#eyeIrisM)" />
                <circle cx="72" cy="57" r="2.2" fill="#1a1a1a" />
                <circle cx="70" cy="55" r="2" fill="white" opacity="0.95" />
                <circle cx="74" cy="58" r="1" fill="white" opacity="0.6" />
                
                {/* Nose */}
                <path d="M60 58 L57 70 Q60 73 63 70 L60 58" fill="#D4A88A" opacity="0.25" />
                
                {/* Smile */}
                <path d="M50 78 Q60 86 70 78" stroke="#B46560" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                
                {/* Beard hint */}
                <ellipse cx="60" cy="85" rx="18" ry="10" fill="#3a2515" opacity="0.12" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground group-hover:text-[#1E88C3] transition-colors">
              ذكر
            </span>
            <span className="text-sm text-muted-foreground">شماغ، لحية، وأكثر</span>
          </div>
        </motion.button>

        {/* Female Option */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => onSelect('female')}
          className="flex-1 min-h-[200px] p-6 rounded-3xl bg-gradient-to-br from-[#F1BC9A]/10 to-[#F1BC9A]/5 border-2 border-[#F1BC9A]/20 hover:border-[#F1BC9A]/50 transition-all group"
        >
          <div className="flex flex-col items-center justify-center h-full gap-4">
            {/* Female Memoji with Hijab */}
            <div className="w-28 h-28 relative">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <defs>
                  <radialGradient id="femaleSkinG" cx="40%" cy="35%" r="70%">
                    <stop offset="0%" stopColor="#FFE4D6" />
                    <stop offset="60%" stopColor="#F5D0B9" />
                    <stop offset="100%" stopColor="#D4A88A" />
                  </radialGradient>
                  <linearGradient id="hijabG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1a2a4a" />
                    <stop offset="50%" stopColor="#152040" />
                    <stop offset="100%" stopColor="#0a1530" />
                  </linearGradient>
                  <radialGradient id="eyeIrisF" cx="45%" cy="40%" r="50%">
                    <stop offset="0%" stopColor="#8B5A2A" />
                    <stop offset="60%" stopColor="#5D3A1A" />
                    <stop offset="100%" stopColor="#3D2510" />
                  </radialGradient>
                </defs>
                
                {/* Hijab - elegant wrap */}
                <ellipse cx="60" cy="55" rx="50" ry="52" fill="url(#hijabG)" />
                <ellipse cx="32" cy="95" rx="26" ry="30" fill="#1a2a4a" />
                <ellipse cx="88" cy="95" rx="26" ry="30" fill="#1a2a4a" />
                {/* Hijab fabric folds */}
                <path d="M25 45 Q20 70 25 100" stroke="#0a1530" strokeWidth="2" fill="none" opacity="0.3"/>
                <path d="M95 45 Q100 70 95 100" stroke="#0a1530" strokeWidth="2" fill="none" opacity="0.3"/>
                <path d="M40 25 Q60 18 80 25" stroke="#2a3a5a" strokeWidth="1.5" fill="none" opacity="0.4"/>
                
                {/* Face */}
                <ellipse cx="60" cy="58" rx="32" ry="36" fill="url(#femaleSkinG)" />
                
                {/* Cheek blush */}
                <ellipse cx="42" cy="68" rx="10" ry="5" fill="#E8A090" opacity="0.25" />
                <ellipse cx="78" cy="68" rx="10" ry="5" fill="#E8A090" opacity="0.25" />
                
                {/* Eyebrows - arched, feminine */}
                <path d="M40 46 Q48 41 56 46" stroke="#3a2515" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                <path d="M64 46 Q72 41 80 46" stroke="#3a2515" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                
                {/* Eyes - larger, more expressive */}
                <ellipse cx="48" cy="55" rx="8" ry="7" fill="white" />
                <circle cx="48" cy="56" r="5" fill="url(#eyeIrisF)" />
                <circle cx="48" cy="56" r="2.5" fill="#1a1a1a" />
                <circle cx="46" cy="54" r="2.2" fill="white" opacity="0.95" />
                <circle cx="50" cy="57" r="1.2" fill="white" opacity="0.6" />
                {/* Eyelashes */}
                <path d="M40 52 L38 50" stroke="#3a2515" strokeWidth="1.2" />
                <path d="M42 51 L41 48" stroke="#3a2515" strokeWidth="1.2" />
                
                <ellipse cx="72" cy="55" rx="8" ry="7" fill="white" />
                <circle cx="72" cy="56" r="5" fill="url(#eyeIrisF)" />
                <circle cx="72" cy="56" r="2.5" fill="#1a1a1a" />
                <circle cx="70" cy="54" r="2.2" fill="white" opacity="0.95" />
                <circle cx="74" cy="57" r="1.2" fill="white" opacity="0.6" />
                {/* Eyelashes */}
                <path d="M80 52 L82 50" stroke="#3a2515" strokeWidth="1.2" />
                <path d="M78 51 L79 48" stroke="#3a2515" strokeWidth="1.2" />
                
                {/* Nose */}
                <path d="M60 58 L57 68 Q60 71 63 68 L60 58" fill="#D4A88A" opacity="0.2" />
                
                {/* Lips - fuller, feminine */}
                <ellipse cx="60" cy="80" rx="10" ry="5" fill="#C4756D" />
                <path d="M50 79 Q60 77 70 79" fill="#D4847A" />
                <ellipse cx="60" cy="81" rx="7" ry="3" fill="#B46560" opacity="0.6" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground group-hover:text-[#F1BC9A] transition-colors">
              أنثى
            </span>
            <span className="text-sm text-muted-foreground">حجاب، تسريحات، وأكثر</span>
          </div>
        </motion.button>
      </div>

      {/* Privacy Note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center text-sm text-muted-foreground mt-6"
      >
        هذه المعلومات لتخصيص التجربة فقط ولن تُشارك مع أحد
      </motion.p>
    </div>
  )
}
