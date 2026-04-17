"use client"

import { ShieldBadge } from '@/components/shield-badge'
import type { ShieldLevel } from '@/lib/app-context'
import type { AvatarConfig } from '@/components/onboarding/avatar-builder-screen'
import { cn } from '@/lib/utils'

interface UserAvatarProps {
  avatar: AvatarConfig | null
  shieldLevel: ShieldLevel
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showShield?: boolean
  showGlow?: boolean
}

// Realistic skin tones with gradients
const skinColors: Record<string, { base: string; highlight: string; shadow: string }> = {
  fair: { base: '#FFE5D4', highlight: '#FFF2EB', shadow: '#E8C9B8' },
  light: { base: '#F5D0B9', highlight: '#FFE4D6', shadow: '#D4A88A' },
  medium: { base: '#D4A574', highlight: '#E8C4A0', shadow: '#B8845A' },
  tan: { base: '#C4956A', highlight: '#D8B08A', shadow: '#A47550' },
  brown: { base: '#8B5A3C', highlight: '#A87A5C', shadow: '#6B3A1C' },
  dark: { base: '#5C3A28', highlight: '#7C5A48', shadow: '#3C2A18' },
}

// Natural eye colors
const eyeColors: Record<string, { iris: string; highlight: string }> = {
  darkBrown: { iris: '#2D1810', highlight: '#5A3020' },
  brown: { iris: '#5D3A1A', highlight: '#8B5A2A' },
  hazel: { iris: '#8B7355', highlight: '#A89070' },
  green: { iris: '#4A7A5A', highlight: '#6A9A7A' },
  blue: { iris: '#4A7C9B', highlight: '#6A9CBB' },
  gray: { iris: '#6A7A8A', highlight: '#8A9AAA' },
}

// Hair colors with gradients
const hairColors: Record<string, { base: string; highlight: string }> = {
  black: { base: '#1a1a1a', highlight: '#3a3a3a' },
  darkBrown: { base: '#3a2515', highlight: '#5a4535' },
  brown: { base: '#5a3a25', highlight: '#7a5a45' },
  auburn: { base: '#8B4513', highlight: '#AB6533' },
  blonde: { base: '#C4A574', highlight: '#E4C594' },
}

// Headwear colors
const headwearColors: Record<string, string> = {
  shemagh: '#8B2020',
  ghutra: '#FFFFFF',
  hijab_black: '#1a1a1a',
  hijab_navy: '#1a2a4a',
  hijab_burgundy: '#5a1a2a',
  hijab_beige: '#C4A574',
  hijab_teal: '#1a4a4a',
}

const avatarSizes = {
  sm: { svg: 40, face: 16, eye: 3 },
  md: { svg: 56, face: 22, eye: 4 },
  lg: { svg: 80, face: 32, eye: 6 },
  xl: { svg: 112, face: 45, eye: 8 },
}

export function UserAvatar({ 
  avatar, 
  shieldLevel, 
  size = 'md', 
  showShield = true,
  showGlow = false 
}: UserAvatarProps) {
  const sizeConfig = avatarSizes[size]
  const skinKey = avatar?.skinColor || 'medium'
  const skin = skinColors[skinKey] || skinColors.medium
  const eyeKey = avatar?.eyeColor || 'brown'
  const eye = eyeColors[eyeKey] || eyeColors.brown
  const hairKey = avatar?.hairColor || 'black'
  const hair = hairColors[hairKey] || hairColors.black
  const headwear = avatar?.headwear || 'none'
  const gender = avatar?.gender || 'male'
  const hasHeadwear = headwear !== 'none'
  const headwearColor = headwearColors[headwear] || '#1a1a1a'
  const isShemagh = headwear === 'shemagh'
  const isGhutra = headwear === 'ghutra'
  const isHijab = headwear?.startsWith('hijab')
  
  const svgSize = sizeConfig.svg
  const centerX = svgSize / 2
  const centerY = svgSize / 2
  const faceRadius = sizeConfig.face
  const eyeRadius = sizeConfig.eye

  const avatarContent = (
    <div className={cn("relative")} style={{ width: svgSize, height: svgSize }}>
      <svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`}>
        <defs>
          {/* Skin gradient */}
          <radialGradient id={`skin-${size}`} cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor={skin.highlight} />
            <stop offset="60%" stopColor={skin.base} />
            <stop offset="100%" stopColor={skin.shadow} />
          </radialGradient>
          
          {/* Eye iris gradient */}
          <radialGradient id={`iris-${size}`} cx="45%" cy="35%" r="55%">
            <stop offset="0%" stopColor={eye.highlight} />
            <stop offset="100%" stopColor={eye.iris} />
          </radialGradient>
          
          {/* Hair gradient */}
          <linearGradient id={`hair-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={hair.highlight} />
            <stop offset="100%" stopColor={hair.base} />
          </linearGradient>
          
          {/* Shemagh pattern */}
          <pattern id={`shemagh-${size}`} patternUnits="userSpaceOnUse" width="4" height="4">
            <rect width="4" height="4" fill="#FFFFFF"/>
            <rect width="2" height="2" fill="#8B2020"/>
            <rect x="2" y="2" width="2" height="2" fill="#8B2020"/>
          </pattern>
        </defs>

        {/* Hair behind face (when no headwear) */}
        {!hasHeadwear && (
          <ellipse
            cx={centerX}
            cy={centerY - faceRadius * 0.3}
            rx={faceRadius + 4}
            ry={faceRadius * 0.7}
            fill={`url(#hair-${size})`}
          />
        )}

        {/* Shemagh */}
        {isShemagh && (
          <g>
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={faceRadius + 6}
              ry={faceRadius + 4}
              fill={`url(#shemagh-${size})`}
            />
            {/* Aghal */}
            <ellipse
              cx={centerX}
              cy={centerY - faceRadius * 0.8}
              rx={faceRadius * 0.8}
              ry={faceRadius * 0.2}
              fill="#1a1a1a"
            />
          </g>
        )}

        {/* Ghutra */}
        {isGhutra && (
          <g>
            <ellipse
              cx={centerX}
              cy={centerY}
              rx={faceRadius + 6}
              ry={faceRadius + 4}
              fill="#FFFFFF"
            />
            {/* Aghal */}
            <ellipse
              cx={centerX}
              cy={centerY - faceRadius * 0.8}
              rx={faceRadius * 0.8}
              ry={faceRadius * 0.2}
              fill="#1a1a1a"
            />
          </g>
        )}

        {/* Hijab */}
        {isHijab && (
          <ellipse
            cx={centerX}
            cy={centerY}
            rx={faceRadius + 6}
            ry={faceRadius + 4}
            fill={headwearColor}
          />
        )}

        {/* Face */}
        <ellipse
          cx={centerX}
          cy={centerY}
          rx={faceRadius}
          ry={faceRadius * 1.1}
          fill={`url(#skin-${size})`}
        />

        {/* Cheek blush */}
        {gender === 'female' && (
          <>
            <ellipse
              cx={centerX - faceRadius * 0.4}
              cy={centerY + faceRadius * 0.15}
              rx={faceRadius * 0.15}
              ry={faceRadius * 0.08}
              fill="#E8A090"
              opacity="0.2"
            />
            <ellipse
              cx={centerX + faceRadius * 0.4}
              cy={centerY + faceRadius * 0.15}
              rx={faceRadius * 0.15}
              ry={faceRadius * 0.08}
              fill="#E8A090"
              opacity="0.2"
            />
          </>
        )}

        {/* Eyes */}
        <g>
          {/* Left eye */}
          <ellipse
            cx={centerX - faceRadius * 0.35}
            cy={centerY - faceRadius * 0.1}
            rx={eyeRadius}
            ry={eyeRadius * 0.8}
            fill="white"
          />
          <circle
            cx={centerX - faceRadius * 0.35}
            cy={centerY - faceRadius * 0.08}
            r={eyeRadius * 0.55}
            fill={`url(#iris-${size})`}
          />
          <circle
            cx={centerX - faceRadius * 0.35}
            cy={centerY - faceRadius * 0.08}
            r={eyeRadius * 0.25}
            fill="#000"
          />
          <circle
            cx={centerX - faceRadius * 0.35 - eyeRadius * 0.15}
            cy={centerY - faceRadius * 0.12}
            r={eyeRadius * 0.18}
            fill="white"
            opacity="0.95"
          />

          {/* Right eye */}
          <ellipse
            cx={centerX + faceRadius * 0.35}
            cy={centerY - faceRadius * 0.1}
            rx={eyeRadius}
            ry={eyeRadius * 0.8}
            fill="white"
          />
          <circle
            cx={centerX + faceRadius * 0.35}
            cy={centerY - faceRadius * 0.08}
            r={eyeRadius * 0.55}
            fill={`url(#iris-${size})`}
          />
          <circle
            cx={centerX + faceRadius * 0.35}
            cy={centerY - faceRadius * 0.08}
            r={eyeRadius * 0.25}
            fill="#000"
          />
          <circle
            cx={centerX + faceRadius * 0.35 - eyeRadius * 0.15}
            cy={centerY - faceRadius * 0.12}
            r={eyeRadius * 0.18}
            fill="white"
            opacity="0.95"
          />
        </g>

        {/* Mouth */}
        {gender === 'female' ? (
          <ellipse
            cx={centerX}
            cy={centerY + faceRadius * 0.4}
            rx={faceRadius * 0.22}
            ry={faceRadius * 0.1}
            fill="#C4756D"
          />
        ) : (
          <path
            d={`M ${centerX - faceRadius * 0.2} ${centerY + faceRadius * 0.35} Q ${centerX} ${centerY + faceRadius * 0.45} ${centerX + faceRadius * 0.2} ${centerY + faceRadius * 0.35}`}
            stroke="#B46560"
            strokeWidth={Math.max(1.5, faceRadius * 0.05)}
            fill="none"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  )

  if (!showShield) {
    return avatarContent
  }

  return (
    <ShieldBadge level={shieldLevel} size={size} showGlow={showGlow}>
      {avatarContent}
    </ShieldBadge>
  )
}
