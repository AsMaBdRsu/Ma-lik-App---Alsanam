"use client"

import { cn } from '@/lib/utils'
import type { ShieldLevel } from '@/lib/app-context'

interface ShieldBadgeProps {
  level: ShieldLevel
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showGlow?: boolean
  children?: React.ReactNode
}

// Shield Levels with Point Requirements:
// 1. Wooden (Starter) - 0 pts
// 2. Silver - 1,000 pts
// 3. Gold - 3,000 pts
// 4. Diamond - 7,000 pts
// 5. Red Ruby (Mastery/Healed) - 15,000 pts

const shieldStyles: Record<ShieldLevel, { gradient: string, glow: string, texture: string, name: string, points: number }> = {
  1: {
    // Wooden Shield - Starter
    name: 'الخشبي',
    points: 0,
    gradient: 'from-amber-700 via-amber-600 to-amber-800',
    glow: 'shadow-amber-900/30',
    texture: 'bg-gradient-to-br from-amber-600/20 via-transparent to-amber-900/30',
  },
  2: {
    // Silver Shield - 1,000 pts
    name: 'الفضي',
    points: 1000,
    gradient: 'from-slate-300 via-slate-100 to-slate-400',
    glow: 'shadow-slate-400/50',
    texture: 'bg-gradient-to-br from-white/40 via-transparent to-slate-500/30',
  },
  3: {
    // Gold Shield - 3,000 pts
    name: 'الذهبي',
    points: 3000,
    gradient: 'from-yellow-500 via-yellow-300 to-yellow-600',
    glow: 'shadow-yellow-500/50',
    texture: 'bg-gradient-to-br from-yellow-200/50 via-transparent to-yellow-700/30',
  },
  4: {
    // Diamond Shield - 7,000 pts
    name: 'الماسي',
    points: 7000,
    gradient: 'from-cyan-300 via-blue-100 to-cyan-400',
    glow: 'shadow-cyan-400/60',
    texture: 'bg-gradient-to-br from-white/60 via-cyan-200/30 to-blue-400/30',
  },
  5: {
    // Red Ruby Shield - 15,000 pts (Mastery/Healed)
    name: 'الياقوت الأحمر',
    points: 15000,
    gradient: 'from-red-500 via-rose-400 to-red-600',
    glow: 'shadow-red-500/60',
    texture: 'bg-gradient-to-br from-rose-300/50 via-transparent to-red-800/30',
  },
}

const sizeClasses = {
  sm: 'w-12 h-14',
  md: 'w-16 h-20',
  lg: 'w-24 h-28',
  xl: 'w-32 h-38',
}

const avatarSizeClasses = {
  sm: 'w-8 h-8 top-2',
  md: 'w-10 h-10 top-3',
  lg: 'w-16 h-16 top-4',
  xl: 'w-20 h-20 top-6',
}

export function ShieldBadge({ level, size = 'md', showGlow = true, children }: ShieldBadgeProps) {
  const style = shieldStyles[level]
  
  return (
    <div className={cn("relative inline-flex items-center justify-center", sizeClasses[size])}>
      {/* Shield Shape */}
      <svg 
        viewBox="0 0 100 120" 
        className={cn(
          "absolute inset-0 w-full h-full drop-shadow-lg",
          showGlow && `shadow-2xl ${style.glow}`
        )}
      >
        <defs>
          <linearGradient id={`shield-gradient-${level}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className={`[stop-color:var(--tw-gradient-from)]`} />
            <stop offset="50%" className={`[stop-color:var(--tw-gradient-via)]`} />
            <stop offset="100%" className={`[stop-color:var(--tw-gradient-to)]`} />
          </linearGradient>
          <filter id={`glow-${level}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <path 
          d="M50 5 L90 20 L90 60 Q90 95 50 115 Q10 95 10 60 L10 20 Z"
          className={cn("fill-current", `bg-gradient-to-br ${style.gradient}`)}
          style={{
            fill: `url(#shield-gradient-${level})`,
          }}
          filter={showGlow && level >= 3 ? `url(#glow-${level})` : undefined}
        />
        {/* Inner highlight */}
        <path 
          d="M50 12 L82 24 L82 58 Q82 88 50 106 Q18 88 18 58 L18 24 Z"
          className="fill-white/10"
        />
        {/* Shine effect */}
        <path 
          d="M30 20 L45 25 L40 50 L25 45 Z"
          className="fill-white/20"
        />
      </svg>
      
      {/* Texture overlay */}
      <div className={cn(
        "absolute inset-0 rounded-full",
        style.texture,
        level >= 4 && "animate-shield-shine"
      )} />
      
      {/* Avatar or content */}
      {children && (
        <div className={cn(
          "absolute rounded-full overflow-hidden bg-card flex items-center justify-center",
          avatarSizeClasses[size]
        )}>
          {children}
        </div>
      )}
    </div>
  )
}

export function ShieldIcon({ level, className }: { level: ShieldLevel, className?: string }) {
  const colors: Record<ShieldLevel, string> = {
    1: '#92400E', // amber-800
    2: '#94A3B8', // slate-400
    3: '#EAB308', // yellow-500
    4: '#22D3EE', // cyan-400
    5: '#EF4444', // red-500
  }
  
  return (
    <svg 
      viewBox="0 0 100 120" 
      className={cn("w-6 h-7", className)}
    >
      <path 
        d="M50 5 L90 20 L90 60 Q90 95 50 115 Q10 95 10 60 L10 20 Z"
        fill={colors[level]}
      />
      <path 
        d="M50 12 L82 24 L82 58 Q82 88 50 106 Q18 88 18 58 L18 24 Z"
        fill="white"
        fillOpacity="0.2"
      />
    </svg>
  )
}
