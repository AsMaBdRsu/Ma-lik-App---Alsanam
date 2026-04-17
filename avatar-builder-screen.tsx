"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Glasses } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AvatarBuilderScreenProps {
  gender: 'male' | 'female'
  onComplete: (avatar: AvatarConfig) => void
  onBack: () => void
}

export interface AvatarConfig {
  gender: 'male' | 'female'
  faceShape: string
  skinColor: string
  headwear: string
  hairStyle: string
  hairColor: string
  eyeColor: string
  facialHair: string
  eyewear: string
  nickname: string
  hobbies: string[]
  preferredName: string
}

// Face shapes
const faceShapes = [
  { id: 'oval', label: 'بيضاوي' },
  { id: 'round', label: 'دائري' },
  { id: 'square', label: 'مربع' },
  { id: 'heart', label: 'قلب' },
]

// Realistic skin tones
const skinColors = [
  { id: 'fair', base: '#FFE5D4', highlight: '#FFF2EB', shadow: '#E8C9B8', label: 'فاتح جداً' },
  { id: 'light', base: '#F5D0B9', highlight: '#FFE4D6', shadow: '#D4A88A', label: 'فاتح' },
  { id: 'medium', base: '#D4A574', highlight: '#E8C4A0', shadow: '#B8845A', label: 'متوسط' },
  { id: 'tan', base: '#C4956A', highlight: '#D8B08A', shadow: '#A47550', label: 'حنطي' },
  { id: 'brown', base: '#8B5A3C', highlight: '#A87A5C', shadow: '#6B3A1C', label: 'بني' },
  { id: 'dark', base: '#5C3A28', highlight: '#7C5A48', shadow: '#3C2A18', label: 'داكن' },
]

// Natural eye colors
const eyeColors = [
  { id: 'darkBrown', iris: '#2D1810', highlight: '#5A3020', label: 'بني داكن' },
  { id: 'brown', iris: '#5D3A1A', highlight: '#8B5A2A', label: 'بني' },
  { id: 'hazel', iris: '#8B7355', highlight: '#A89070', label: 'عسلي' },
  { id: 'green', iris: '#4A7A5A', highlight: '#6A9A7A', label: 'أخضر' },
  { id: 'blue', iris: '#4A7C9B', highlight: '#6A9CBB', label: 'أزرق' },
  { id: 'gray', iris: '#6A7A8A', highlight: '#8A9AAA', label: 'رمادي' },
]

// Male headwear - Saudi cultural
const maleHeadwear = [
  { id: 'shemagh', label: 'شماغ أحمر', color: '#8B2020' },
  { id: 'ghutra', label: 'غترة بيضاء', color: '#FFFFFF' },
  { id: 'none', label: 'بدون', color: 'none' },
]

// Female headwear
const femaleHeadwear = [
  { id: 'hijab_black', label: 'حجاب أسود', color: '#1a1a1a' },
  { id: 'hijab_navy', label: 'حجاب كحلي', color: '#1a2a4a' },
  { id: 'hijab_burgundy', label: 'حجاب عنابي', color: '#5a1a2a' },
  { id: 'hijab_beige', label: 'حجاب بيج', color: '#C4A574' },
  { id: 'hijab_teal', label: 'حجاب فيروزي', color: '#1a4a4a' },
  { id: 'none', label: 'بدون حجاب', color: 'none' },
]

// Male hair styles (full coverage)
const maleHairStyles = [
  { id: 'short', label: 'قصير' },
  { id: 'medium', label: 'متوسط' },
  { id: 'curly', label: 'مجعد' },
  { id: 'wavy', label: 'مموج' },
  { id: 'slicked', label: 'مسرح للخلف' },
]

// Female hair styles (full coverage)
const femaleHairStyles = [
  { id: 'long_straight', label: 'طويل ناعم' },
  { id: 'long_wavy', label: 'طويل مموج' },
  { id: 'medium', label: 'متوسط' },
  { id: 'curly', label: 'مجعد' },
  { id: 'bun', label: 'كعكة' },
]

// Hair colors
const hairColors = [
  { id: 'black', base: '#1a1a1a', highlight: '#3a3a3a', label: 'أسود' },
  { id: 'darkBrown', base: '#3a2515', highlight: '#5a4535', label: 'بني داكن' },
  { id: 'brown', base: '#5a3a25', highlight: '#7a5a45', label: 'بني' },
  { id: 'auburn', base: '#8B4513', highlight: '#AB6533', label: 'كستنائي' },
  { id: 'blonde', base: '#C4A574', highlight: '#E4C594', label: 'أشقر' },
]

// Facial hair (male only)
const facialHairOptions = [
  { id: 'none', label: 'بدون' },
  { id: 'stubble', label: 'ذقن خفيف' },
  { id: 'short_beard', label: 'لحية قصيرة' },
  { id: 'full_beard', label: 'لحية كاملة' },
  { id: 'goatee', label: 'سكسوكة' },
  { id: 'mustache', label: 'شارب' },
]

// Eyewear
const eyewearOptions = [
  { id: 'none', label: 'بدون' },
  { id: 'glasses_round', label: 'نظارة مستديرة' },
  { id: 'glasses_square', label: 'نظارة مربعة' },
  { id: 'glasses_aviator', label: 'نظارة طيار' },
  { id: 'sunglasses', label: 'نظارة شمسية' },
]

type TabType = 'face' | 'headwear' | 'hair' | 'eyes' | 'facial' | 'eyewear'

export function AvatarBuilderScreen({ gender, onComplete, onBack }: AvatarBuilderScreenProps) {
  const [activeTab, setActiveTab] = useState<TabType>('face')
  const [faceShape, setFaceShape] = useState('oval')
  const [skinColor, setSkinColor] = useState('medium')
  const [headwear, setHeadwear] = useState(gender === 'male' ? 'shemagh' : 'hijab_navy')
  const [hairStyle, setHairStyle] = useState(gender === 'male' ? 'short' : 'long_straight')
  const [hairColor, setHairColor] = useState('black')
  const [eyeColor, setEyeColor] = useState('brown')
  const [facialHair, setFacialHair] = useState('none')
  const [eyewear, setEyewear] = useState('none')

  const selectedSkin = skinColors.find(s => s.id === skinColor)!
  const selectedEye = eyeColors.find(e => e.id === eyeColor)!
  const selectedHair = hairColors.find(h => h.id === hairColor)!
  const headwearOptions = gender === 'male' ? maleHeadwear : femaleHeadwear
  const hairStyleOptions = gender === 'male' ? maleHairStyles : femaleHairStyles
  const selectedHeadwear = headwearOptions.find(h => h.id === headwear)

  const tabs: { id: TabType; label: string }[] = [
    { id: 'face', label: 'الوجه' },
    { id: 'headwear', label: gender === 'male' ? 'الرأس' : 'الحجاب' },
    { id: 'hair', label: 'الشعر' },
    { id: 'eyes', label: 'العيون' },
    ...(gender === 'male' ? [{ id: 'facial' as TabType, label: 'اللحية' }] : []),
    { id: 'eyewear', label: 'النظارة' },
  ]

  const handleComplete = () => {
    onComplete({
      gender,
      faceShape,
      skinColor,
      headwear,
      hairStyle,
      hairColor,
      eyeColor,
      facialHair: gender === 'male' ? facialHair : 'none',
      eyewear,
      nickname: '',
      hobbies: [],
      preferredName: '',
    })
  }

  // Check if hair should be visible
  const showHair = (gender === 'male' && headwear === 'none') || 
                   (gender === 'female' && headwear === 'none')

  return (
    <div className="min-h-screen bg-background px-4 py-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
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
                i <= 4 ? "bg-[#1E88C3]" : "bg-muted"
              )} 
            />
          ))}
        </div>
        <div className="w-9" />
      </div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-3"
      >
        <h1 className="text-xl font-bold text-foreground">
          أنشئ شخصيتك
        </h1>
      </motion.div>

      {/* Memoji-Style Avatar Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex justify-center mb-4"
      >
        <div className="relative bg-gradient-to-b from-[#1E88C3]/10 to-[#306754]/10 rounded-3xl p-3">
          <svg width="180" height="200" viewBox="0 0 180 200">
            <defs>
              {/* Skin gradient */}
              <radialGradient id="skinGrad" cx="40%" cy="35%" r="70%">
                <stop offset="0%" stopColor={selectedSkin.highlight} />
                <stop offset="60%" stopColor={selectedSkin.base} />
                <stop offset="100%" stopColor={selectedSkin.shadow} />
              </radialGradient>
              
              {/* Eye iris gradient */}
              <radialGradient id="irisGrad" cx="45%" cy="40%" r="55%">
                <stop offset="0%" stopColor={selectedEye.highlight} />
                <stop offset="60%" stopColor={selectedEye.iris} />
                <stop offset="100%" stopColor={selectedEye.iris} />
              </radialGradient>
              
              {/* Hair gradient */}
              <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={selectedHair.highlight} />
                <stop offset="50%" stopColor={selectedHair.base} />
                <stop offset="100%" stopColor={selectedHair.base} />
              </linearGradient>
              
              {/* Headwear gradient */}
              {selectedHeadwear && selectedHeadwear.color !== 'none' && (
                <linearGradient id="headwearGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={selectedHeadwear.color} />
                  <stop offset="100%" stopColor={`${selectedHeadwear.color}99`} />
                </linearGradient>
              )}
              
              {/* Aghal gradient */}
              <linearGradient id="aghalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2a2a2a" />
                <stop offset="100%" stopColor="#1a1a1a" />
              </linearGradient>
              
              {/* Lip gradient */}
              <linearGradient id="lipGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#D4847A" />
                <stop offset="100%" stopColor="#B46560" />
              </linearGradient>
              
              {/* Shemagh pattern */}
              <pattern id="shemagPattern" patternUnits="userSpaceOnUse" width="8" height="8">
                <rect width="8" height="8" fill="#FFFFFF"/>
                <rect width="4" height="4" fill="#8B2020"/>
                <rect x="4" y="4" width="4" height="4" fill="#8B2020"/>
              </pattern>
            </defs>

            {/* Hair behind (when no headwear) */}
            {showHair && (
              <g>
                {hairStyle === 'short' && (
                  <ellipse cx="90" cy="70" rx="50" ry="40" fill="url(#hairGrad)" />
                )}
                {hairStyle === 'medium' && (
                  <>
                    <ellipse cx="90" cy="65" rx="55" ry="50" fill="url(#hairGrad)" />
                    <ellipse cx="50" cy="100" rx="18" ry="40" fill={selectedHair.base} />
                    <ellipse cx="130" cy="100" rx="18" ry="40" fill={selectedHair.base} />
                  </>
                )}
                {(hairStyle === 'curly' || hairStyle === 'long_wavy') && (
                  <>
                    <ellipse cx="90" cy="60" rx="60" ry="55" fill="url(#hairGrad)" />
                    <ellipse cx="45" cy="110" rx="22" ry="50" fill={selectedHair.base} />
                    <ellipse cx="135" cy="110" rx="22" ry="50" fill={selectedHair.base} />
                    {/* Curl texture */}
                    {[-40, -20, 0, 20, 40].map((x, i) => (
                      <circle key={i} cx={90 + x} cy={45 + Math.abs(x) * 0.2} r={10} fill={selectedHair.highlight} opacity="0.5" />
                    ))}
                  </>
                )}
                {(hairStyle === 'long_straight' || hairStyle === 'wavy') && (
                  <>
                    <ellipse cx="90" cy="60" rx="55" ry="50" fill="url(#hairGrad)" />
                    <ellipse cx="48" cy="115" rx="20" ry="55" fill={selectedHair.base} />
                    <ellipse cx="132" cy="115" rx="20" ry="55" fill={selectedHair.base} />
                  </>
                )}
                {hairStyle === 'slicked' && (
                  <ellipse cx="90" cy="68" rx="48" ry="38" fill="url(#hairGrad)" />
                )}
                {hairStyle === 'bun' && (
                  <>
                    <ellipse cx="90" cy="65" rx="50" ry="40" fill="url(#hairGrad)" />
                    <circle cx="90" cy="35" r="20" fill={selectedHair.base} />
                  </>
                )}
              </g>
            )}

            {/* Headwear - Male Shemagh/Ghutra */}
            {gender === 'male' && headwear === 'shemagh' && (
              <g>
                <ellipse cx="90" cy="85" rx="60" ry="55" fill="url(#shemagPattern)" />
                <ellipse cx="50" cy="140" rx="30" ry="45" fill="url(#shemagPattern)" />
                <ellipse cx="130" cy="140" rx="30" ry="45" fill="url(#shemagPattern)" />
                {/* Aghal */}
                <ellipse cx="90" cy="42" rx="42" ry="12" fill="url(#aghalGrad)" />
                <ellipse cx="90" cy="42" rx="36" ry="7" fill="none" stroke="#1a1a1a" strokeWidth="5" />
              </g>
            )}
            {gender === 'male' && headwear === 'ghutra' && (
              <g>
                <ellipse cx="90" cy="85" rx="60" ry="55" fill="#FFFFFF" />
                <ellipse cx="50" cy="140" rx="30" ry="45" fill="#F8F8F8" />
                <ellipse cx="130" cy="140" rx="30" ry="45" fill="#F8F8F8" />
                {/* Aghal */}
                <ellipse cx="90" cy="42" rx="42" ry="12" fill="url(#aghalGrad)" />
                <ellipse cx="90" cy="42" rx="36" ry="7" fill="none" stroke="#1a1a1a" strokeWidth="5" />
                {/* Texture lines */}
                <path d="M45 70 Q40 100 45 145" stroke="#E8E8E8" strokeWidth="1.5" fill="none" opacity="0.6"/>
                <path d="M135 70 Q140 100 135 145" stroke="#E8E8E8" strokeWidth="1.5" fill="none" opacity="0.6"/>
              </g>
            )}

            {/* Headwear - Female Hijab */}
            {gender === 'female' && headwear !== 'none' && selectedHeadwear && (
              <g>
                <ellipse cx="90" cy="85" rx="62" ry="58" fill="url(#headwearGrad)" />
                <ellipse cx="48" cy="145" rx="32" ry="50" fill={selectedHeadwear.color} />
                <ellipse cx="132" cy="145" rx="32" ry="50" fill={selectedHeadwear.color} />
                {/* Fabric folds */}
                <path d="M40 65 Q32 100 38 155" stroke={`${selectedHeadwear.color}88`} strokeWidth="2" fill="none"/>
                <path d="M140 65 Q148 100 142 155" stroke={`${selectedHeadwear.color}88`} strokeWidth="2" fill="none"/>
                <path d="M55 40 Q90 30 125 40" stroke={`${selectedHeadwear.color}AA`} strokeWidth="1.5" fill="none"/>
              </g>
            )}

            {/* Face */}
            <ellipse cx="90" cy="95" rx="42" ry="50" fill="url(#skinGrad)" />
            
            {/* Cheek blush */}
            <ellipse cx="60" cy="105" rx="12" ry="6" fill="#E8A090" opacity="0.2"/>
            <ellipse cx="120" cy="105" rx="12" ry="6" fill="#E8A090" opacity="0.2"/>

            {/* Eyebrows */}
            <path 
              d={gender === 'male' 
                ? "M60 75 Q72 69 84 75" 
                : "M58 74 Q72 68 86 74"
              }
              stroke={selectedHair.base} 
              strokeWidth={gender === 'male' ? "3" : "2"} 
              fill="none" 
              strokeLinecap="round"
            />
            <path 
              d={gender === 'male'
                ? "M96 75 Q108 69 120 75"
                : "M94 74 Q108 68 122 74"
              }
              stroke={selectedHair.base} 
              strokeWidth={gender === 'male' ? "3" : "2"} 
              fill="none" 
              strokeLinecap="round"
            />

            {/* Eyes - Large, expressive Memoji style */}
            <g>
              {/* Left eye */}
              <ellipse cx="70" cy="88" rx="10" ry="9" fill="white" />
              <circle cx="70" cy="89" r="6.5" fill="url(#irisGrad)" />
              <circle cx="70" cy="89" r="3.2" fill="#1a1a1a" />
              <circle cx="68" cy="86" r="2.5" fill="white" opacity="0.95" />
              <circle cx="72" cy="91" r="1.3" fill="white" opacity="0.5" />
              
              {/* Right eye */}
              <ellipse cx="110" cy="88" rx="10" ry="9" fill="white" />
              <circle cx="110" cy="89" r="6.5" fill="url(#irisGrad)" />
              <circle cx="110" cy="89" r="3.2" fill="#1a1a1a" />
              <circle cx="108" cy="86" r="2.5" fill="white" opacity="0.95" />
              <circle cx="112" cy="91" r="1.3" fill="white" opacity="0.5" />
              
              {/* Eyelashes for female */}
              {gender === 'female' && (
                <>
                  <path d="M60 84 L58 81" stroke={selectedHair.base} strokeWidth="1.2" />
                  <path d="M63 82 L62 79" stroke={selectedHair.base} strokeWidth="1.2" />
                  <path d="M120 84 L122 81" stroke={selectedHair.base} strokeWidth="1.2" />
                  <path d="M117 82 L118 79" stroke={selectedHair.base} strokeWidth="1.2" />
                </>
              )}
            </g>

            {/* Nose */}
            <path d="M90 92 L86 108 Q90 112 94 108 L90 92" fill={selectedSkin.shadow} opacity="0.2" />

            {/* Mouth/Lips */}
            {gender === 'female' ? (
              <g>
                <ellipse cx="90" cy="122" rx="12" ry="6" fill="url(#lipGrad)" />
                <path d="M78 121 Q90 118 102 121" fill="#D4847A" />
              </g>
            ) : (
              <path d="M78 120 Q90 128 102 120" stroke="#B46560" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}

            {/* Facial Hair (Male only) */}
            {gender === 'male' && facialHair !== 'none' && (
              <g opacity="0.7">
                {facialHair === 'stubble' && (
                  <ellipse cx="90" cy="130" rx="25" ry="15" fill={selectedHair.base} opacity="0.15" />
                )}
                {facialHair === 'short_beard' && (
                  <>
                    <ellipse cx="90" cy="135" rx="28" ry="18" fill={selectedHair.base} opacity="0.4" />
                    <ellipse cx="90" cy="140" rx="22" ry="12" fill={selectedHair.base} opacity="0.5" />
                  </>
                )}
                {facialHair === 'full_beard' && (
                  <>
                    <ellipse cx="90" cy="138" rx="35" ry="25" fill={selectedHair.base} opacity="0.5" />
                    <ellipse cx="90" cy="145" rx="28" ry="18" fill={selectedHair.base} opacity="0.6" />
                    {/* Beard texture */}
                    <ellipse cx="75" cy="130" rx="8" ry="12" fill={selectedHair.highlight} opacity="0.3" />
                    <ellipse cx="105" cy="130" rx="8" ry="12" fill={selectedHair.highlight} opacity="0.3" />
                  </>
                )}
                {facialHair === 'goatee' && (
                  <ellipse cx="90" cy="135" rx="15" ry="18" fill={selectedHair.base} opacity="0.5" />
                )}
                {facialHair === 'mustache' && (
                  <path d="M75 115 Q90 122 105 115" stroke={selectedHair.base} strokeWidth="5" fill="none" strokeLinecap="round" />
                )}
              </g>
            )}

            {/* Eyewear */}
            {eyewear !== 'none' && (
              <g>
                {eyewear === 'glasses_round' && (
                  <>
                    <circle cx="70" cy="88" r="14" fill="none" stroke="#3a3a3a" strokeWidth="2.5" />
                    <circle cx="110" cy="88" r="14" fill="none" stroke="#3a3a3a" strokeWidth="2.5" />
                    <path d="M84 88 L96 88" stroke="#3a3a3a" strokeWidth="2" />
                    <path d="M56 85 L50 82" stroke="#3a3a3a" strokeWidth="2" />
                    <path d="M124 85 L130 82" stroke="#3a3a3a" strokeWidth="2" />
                  </>
                )}
                {eyewear === 'glasses_square' && (
                  <>
                    <rect x="55" y="78" width="28" height="20" rx="3" fill="none" stroke="#3a3a3a" strokeWidth="2.5" />
                    <rect x="97" y="78" width="28" height="20" rx="3" fill="none" stroke="#3a3a3a" strokeWidth="2.5" />
                    <path d="M83 88 L97 88" stroke="#3a3a3a" strokeWidth="2" />
                    <path d="M55 85 L48 82" stroke="#3a3a3a" strokeWidth="2" />
                    <path d="M125 85 L132 82" stroke="#3a3a3a" strokeWidth="2" />
                  </>
                )}
                {eyewear === 'glasses_aviator' && (
                  <>
                    <ellipse cx="70" cy="90" rx="16" ry="14" fill="none" stroke="#8B7355" strokeWidth="2" />
                    <ellipse cx="110" cy="90" rx="16" ry="14" fill="none" stroke="#8B7355" strokeWidth="2" />
                    <path d="M86 88 L94 88" stroke="#8B7355" strokeWidth="1.5" />
                    <path d="M54 86 L45 82" stroke="#8B7355" strokeWidth="1.5" />
                    <path d="M126 86 L135 82" stroke="#8B7355" strokeWidth="1.5" />
                  </>
                )}
                {eyewear === 'sunglasses' && (
                  <>
                    <ellipse cx="70" cy="88" rx="16" ry="12" fill="#1a1a1a" opacity="0.85" />
                    <ellipse cx="110" cy="88" rx="16" ry="12" fill="#1a1a1a" opacity="0.85" />
                    <path d="M86 88 L94 88" stroke="#1a1a1a" strokeWidth="2" />
                    <path d="M54 85 L45 80" stroke="#1a1a1a" strokeWidth="2" />
                    <path d="M126 85 L135 80" stroke="#1a1a1a" strokeWidth="2" />
                    {/* Glare */}
                    <ellipse cx="65" cy="85" rx="4" ry="2" fill="white" opacity="0.3" />
                    <ellipse cx="105" cy="85" rx="4" ry="2" fill="white" opacity="0.3" />
                  </>
                )}
              </g>
            )}
          </svg>
        </div>
      </motion.div>

      {/* Customization Tabs */}
      <div className="flex gap-1 mb-4 overflow-x-auto pb-2 px-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors",
              activeTab === tab.id
                ? "bg-[#1E88C3] text-white"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Options Panel */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'face' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-2">شكل الوج��</h3>
              <div className="grid grid-cols-4 gap-2">
                {faceShapes.map((shape) => (
                  <button
                    key={shape.id}
                    onClick={() => setFaceShape(shape.id)}
                    className={cn(
                      "p-3 rounded-xl text-sm font-medium transition-all",
                      faceShape === shape.id
                        ? "bg-[#1E88C3] text-white"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    )}
                  >
                    {shape.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground mb-2">لون البشرة</h3>
              <div className="flex gap-2 flex-wrap">
                {skinColors.map((skin) => (
                  <button
                    key={skin.id}
                    onClick={() => setSkinColor(skin.id)}
                    className={cn(
                      "w-12 h-12 rounded-full transition-all border-2",
                      skinColor === skin.id ? "border-[#1E88C3] scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: skin.base }}
                    title={skin.label}
                  >
                    {skinColor === skin.id && (
                      <Check className="w-5 h-5 text-white mx-auto" style={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.5))' }} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'headwear' && (
          <div className="grid grid-cols-2 gap-2">
            {headwearOptions.map((hw) => (
              <button
                key={hw.id}
                onClick={() => setHeadwear(hw.id)}
                className={cn(
                  "p-4 rounded-xl text-sm font-medium transition-all flex items-center gap-3",
                  headwear === hw.id
                    ? "bg-[#1E88C3] text-white"
                    : "bg-muted text-foreground hover:bg-muted/80"
                )}
              >
                {hw.color !== 'none' && (
                  <div 
                    className="w-6 h-6 rounded-full border border-border"
                    style={{ backgroundColor: hw.color }}
                  />
                )}
                <span>{hw.label}</span>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'hair' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-foreground mb-2">تسريحة الشعر</h3>
              <div className="grid grid-cols-2 gap-2">
                {hairStyleOptions.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setHairStyle(style.id)}
                    className={cn(
                      "p-3 rounded-xl text-sm font-medium transition-all",
                      hairStyle === style.id
                        ? "bg-[#1E88C3] text-white"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    )}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground mb-2">لون الشعر</h3>
              <div className="flex gap-2 flex-wrap">
                {hairColors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setHairColor(color.id)}
                    className={cn(
                      "w-10 h-10 rounded-full transition-all border-2",
                      hairColor === color.id ? "border-[#1E88C3] scale-110" : "border-transparent"
                    )}
                    style={{ backgroundColor: color.base }}
                    title={color.label}
                  >
                    {hairColor === color.id && (
                      <Check className="w-4 h-4 text-white mx-auto" style={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.5))' }} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'eyes' && (
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">لون العيون</h3>
            <div className="flex gap-3 flex-wrap">
              {eyeColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setEyeColor(color.id)}
                  className={cn(
                    "w-12 h-12 rounded-full transition-all border-2 flex items-center justify-center",
                    eyeColor === color.id ? "border-[#1E88C3] scale-110" : "border-muted"
                  )}
                  style={{ backgroundColor: color.iris }}
                  title={color.label}
                >
                  <div 
                    className="w-4 h-4 rounded-full bg-black"
                  />
                  {eyeColor === color.id && (
                    <div className="absolute">
                      <Check className="w-4 h-4 text-white" style={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.8))' }} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'facial' && gender === 'male' && (
          <div className="grid grid-cols-2 gap-2">
            {facialHairOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setFacialHair(option.id)}
                className={cn(
                  "p-3 rounded-xl text-sm font-medium transition-all",
                  facialHair === option.id
                    ? "bg-[#1E88C3] text-white"
                    : "bg-muted text-foreground hover:bg-muted/80"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}

        {activeTab === 'eyewear' && (
          <div className="grid grid-cols-2 gap-2">
            {eyewearOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setEyewear(option.id)}
                className={cn(
                  "p-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2 justify-center",
                  eyewear === option.id
                    ? "bg-[#1E88C3] text-white"
                    : "bg-muted text-foreground hover:bg-muted/80"
                )}
              >
                {option.id !== 'none' && <Glasses className="w-4 h-4" />}
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onClick={handleComplete}
        className="w-full py-4 mt-4 rounded-2xl bg-[#1E88C3] text-white font-bold text-lg hover:bg-[#1E88C3]/90 transition-colors"
      >
        متابعة
      </motion.button>
    </div>
  )
}
