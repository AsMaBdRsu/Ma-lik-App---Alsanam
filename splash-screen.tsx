"use client"

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    // Splash duration: 2 seconds
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#EEE8DF] via-[#F2EBDB] to-[#E8D4D1]"
        >
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-20 right-10 w-32 h-32 rounded-full bg-[#1E88C3]/20 blur-3xl"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-32 left-10 w-40 h-40 rounded-full bg-[#306754]/20 blur-3xl"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.2 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#F1BC9A]/30 blur-3xl"
            />
          </div>

          {/* Logo with Meteor Motion Animation */}
          <motion.div
            initial={{ scale: 0, x: 200, y: -200, opacity: 0 }}
            animate={{ 
              scale: [0, 1.2, 1],
              x: [200, 0, 0],
              y: [-200, 0, 0],
              opacity: 1,
            }}
            transition={{ 
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
              times: [0, 0.6, 1],
            }}
            className="relative mb-6"
          >
            {/* Meteor trail effect */}
            <motion.div
              initial={{ opacity: 0.8, scale: 1 }}
              animate={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-gradient-to-br from-[#F1BC9A] to-transparent blur-xl"
            />
            
            {/* Glow Effect */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
              className="absolute inset-0 w-28 h-28 rounded-3xl bg-[#1E88C3]/30 blur-xl animate-pulse"
            />
            
            {/* Logo Container with bounce */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ delay: 0.7, duration: 0.4, ease: "easeOut" }}
              className="relative w-28 h-28 rounded-3xl overflow-hidden shadow-2xl shadow-[#1E88C3]/40"
            >
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2wVD0cDvgfRlgMYWRvrO6iF5xraNOZ.png" 
                alt="معليك" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* App Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-[#1a1a1a] mb-2">معليك</h1>
            <p className="text-lg text-[#5a5a5a] tracking-wider">Ma&apos;lik 2026</p>
          </motion.div>

          {/* Loading Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.3 }}
            className="absolute bottom-20 flex gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.2,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
                className="w-2 h-2 rounded-full bg-[#1E88C3]"
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
