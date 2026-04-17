"use client"

import { Phone, X, User } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

export function EmergencyButton() {
  const [showPulse, setShowPulse] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [isCalling, setIsCalling] = useState(false)
  const [waitTime] = useState(Math.floor(Math.random() * 5) + 3) // 3-7 minutes

  // Subtle attention pulse every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPulse(true)
      setTimeout(() => setShowPulse(false), 2000)
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  const handlePress = () => {
    setShowConfirm(true)
  }

  const handleConfirm = () => {
    setIsCalling(true)
  }

  const handleCancel = () => {
    setShowConfirm(false)
    setIsCalling(false)
  }

  return (
    <>
      {/* Floating Emergency Button */}
      <div className="fixed bottom-24 left-4 z-50">
        {/* Pulse ring effect */}
        {showPulse && (
          <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
        )}
        <button
          onClick={handlePress}
          className={cn(
            "relative flex items-center gap-2 px-5 py-3 rounded-full",
            "bg-primary text-primary-foreground shadow-lg shadow-primary/30",
            "transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/40",
            "active:scale-95"
          )}
        >
          <Phone className="w-5 h-5" />
          <span className="font-semibold text-sm">جلسة طارئة</span>
        </button>
      </div>

      {/* Confirmation / Calling Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/20 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-3xl p-6 mx-4 max-w-sm w-full shadow-2xl"
            >
              {!isCalling ? (
                /* Confirmation View */
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">جلسة طارئة</h3>
                  <p className="text-muted-foreground mb-6">
                    سيتم توصيلك فوراً بأخصائي متاح للدعم الفوري
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={handleCancel}
                      className="flex-1 py-3 px-4 rounded-xl bg-muted text-foreground font-medium transition-colors hover:bg-muted/80"
                    >
                      إلغاء
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="flex-1 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold transition-all hover:opacity-90"
                    >
                      تأكيد
                    </button>
                  </div>
                </div>
              ) : (
                /* Calling View */
                <div className="text-center py-4">
                  {/* Close Button */}
                  <button
                    onClick={handleCancel}
                    className="absolute top-4 right-4 p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <X className="w-5 h-5 text-foreground" />
                  </button>

                  {/* Animated Avatar with calling rings */}
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    {/* Pulsing rings */}
                    <motion.div
                      animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-primary/30"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1.3], opacity: [0.5, 0, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      className="absolute inset-0 rounded-full bg-primary/40"
                    />
                    
                    {/* Avatar */}
                    <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border-4 border-primary/30">
                      <User className="w-12 h-12 text-primary" />
                    </div>
                  </div>

                  {/* Connecting Text */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-4"
                  >
                    <h3 className="text-xl font-bold text-foreground mb-2">جاري الاتصال...</h3>
                    <motion.div
                      className="flex items-center justify-center gap-1"
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Wait Time */}
                  <div className="p-4 rounded-2xl bg-secondary/20 border border-secondary/30 mb-6">
                    <p className="text-sm text-muted-foreground mb-1">وقت الانتظار المتوقع</p>
                    <p className="text-2xl font-bold text-foreground">
                      أقل من {waitTime} دقائق
                    </p>
                  </div>

                  {/* Status Text */}
                  <p className="text-sm text-muted-foreground">
                    نبحث عن أخصائي متاح لمساعدتك...
                  </p>

                  {/* Cancel Call Button */}
                  <button
                    onClick={handleCancel}
                    className="mt-6 w-full py-3 rounded-xl bg-destructive/10 text-destructive font-medium hover:bg-destructive/20 transition-colors"
                  >
                    إلغاء الاتصال
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
