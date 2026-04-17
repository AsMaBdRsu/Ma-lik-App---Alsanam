"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, 
  Bot, 
  Users, 
  Video, 
  Star, 
  Calendar, 
  Clock, 
  CheckCircle2,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { EmergencyButton } from '@/components/emergency-button'
import { ProMalikerChat } from '@/components/pro-maliker-chat'

const sessionCards = [
  {
    id: 'specialist',
    title: 'الأخصائي النفسي',
    description: 'جلسة شخصية مع أخصائي معتمد',
    icon: User,
    color: 'from-primary to-primary/70',
    bgColor: 'bg-primary/10',
    specialist: {
      name: 'د. أحمد المهدي',
      rating: 4.9,
      reviews: 234,
      image: null,
    },
    action: 'حجز موعد',
    hasBooking: true,
  },
  {
    id: 'ai',
    title: 'أخصائي ذكي برو معليكر',
    subtitle: 'AI',
    description: 'مساعد ذكي متاح على مدار الساعة',
    icon: Bot,
    color: 'from-secondary to-pastel-blue',
    bgColor: 'bg-secondary/20',
    badge: 'متاح 24/7',
    action: 'ابدأ الجلسة',
    isGlowing: true,
    hasBooking: false,
  },
  {
    id: 'peer',
    title: 'معليكر',
    subtitle: 'دعم الأقران',
    description: 'تحدث مع شخص مر بتجربة مشابهة',
    icon: Users,
    color: 'from-soft-teal to-accent',
    bgColor: 'bg-accent/10',
    peers: [
      { name: 'سارة', badge: 'متعافي' },
      { name: 'خالد', badge: 'متعافي' },
    ],
    action: 'حجز موعد',
    hasBooking: true,
  },
  {
    id: 'group',
    title: 'مجلس الليكرز',
    subtitle: 'جلسة جماعية',
    description: 'انضم لجلسة جماعية مع مجتمع داعم',
    icon: Video,
    color: 'from-chart-4 to-cream',
    bgColor: 'bg-chart-4/10',
    nextSession: {
      time: '8:00 مساءً',
      participants: 12,
    },
    action: 'انضم للجلسة',
    hasBooking: false,
  },
]

const timeSlots = [
  '9:00 ص', '10:00 ص', '11:00 ص', '12:00 م',
  '2:00 م', '3:00 م', '4:00 م', '5:00 م',
  '6:00 م', '7:00 م', '8:00 م', '9:00 م',
]

const daysOfWeek = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']

export function SessionsPage() {
  const [showBooking, setShowBooking] = useState(false)
  const [showAIChat, setShowAIChat] = useState(false)
  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const today = new Date()
    const dayOfWeek = today.getDay()
    const start = new Date(today)
    start.setDate(today.getDate() - dayOfWeek)
    return start
  })
  const [bookingConfirmed, setBookingConfirmed] = useState(false)

  const getWeekDates = () => {
    const dates = []
    for (let i = 0; i < 7; i++) {
      const date = new Date(currentWeekStart)
      date.setDate(currentWeekStart.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const handleOpenBooking = (cardId: string) => {
    setSelectedCard(cardId)
    setShowBooking(true)
    setSelectedDate(null)
    setSelectedTime(null)
    setBookingConfirmed(false)
  }

  const handleConfirmBooking = () => {
    if (selectedDate && selectedTime) {
      setBookingConfirmed(true)
      setTimeout(() => {
        setShowBooking(false)
        setBookingConfirmed(false)
      }, 2000)
    }
  }

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newStart = new Date(currentWeekStart)
    newStart.setDate(currentWeekStart.getDate() + (direction === 'next' ? 7 : -7))
    setCurrentWeekStart(newStart)
  }

  const weekDates = getWeekDates()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return (
    <div className="px-4 py-6 pb-32 relative">
      {/* Emergency Button - Only visible in Sessions page */}
      <EmergencyButton />
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground mb-1">جلساتي</h1>
        <p className="text-muted-foreground">اختر نوع الدعم المناسب لك</p>
      </div>

      {/* Session Cards Grid */}
      <div className="grid grid-cols-1 gap-4">
        {sessionCards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className={cn(
              "relative overflow-hidden rounded-3xl p-5 bg-card border border-border",
              card.isGlowing && "animate-pulse-glow"
            )}
          >
            {/* Card Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br",
                card.color
              )}>
                <card.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-foreground">{card.title}</h3>
                  {card.subtitle && (
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {card.subtitle}
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{card.description}</p>
              </div>
              {card.badge && (
                <span className="flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  {card.badge}
                </span>
              )}
            </div>

            {/* Card Content - Specialist */}
            {card.specialist && (
              <div className="flex items-center gap-3 mb-4 p-3 rounded-2xl bg-muted/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{card.specialist.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-chart-4 fill-chart-4" />
                      <span className="text-sm font-medium text-foreground">{card.specialist.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({card.specialist.reviews} تقييم)</span>
                  </div>
                </div>
                <Calendar className="w-5 h-5 text-muted-foreground" />
              </div>
            )}

            {/* Card Content - Peers */}
            {card.peers && (
              <div className="flex gap-2 mb-4">
                {card.peers.map((peer, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 rounded-2xl bg-muted/50 flex-1">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 flex items-center justify-center">
                      <User className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{peer.name}</p>
                      <span className="flex items-center gap-1 text-xs text-soft-teal">
                        <CheckCircle2 className="w-3 h-3" />
                        {peer.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Card Content - Group Session */}
            {card.nextSession && (
              <div className="flex items-center gap-4 mb-4 p-3 rounded-2xl bg-muted/50">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span className="font-medium text-foreground">{card.nextSession.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{card.nextSession.participants} مشارك</span>
                </div>
              </div>
            )}

            {/* Action Button */}
            <button 
              onClick={() => {
                if (card.id === 'ai') {
                  setShowAIChat(true)
                } else if (card.hasBooking) {
                  handleOpenBooking(card.id)
                }
              }}
              className={cn(
                "w-full py-3 rounded-2xl font-semibold transition-all",
                card.id === 'ai' 
                  ? "bg-gradient-to-r from-secondary to-pastel-blue text-secondary-foreground"
                  : "bg-primary text-primary-foreground"
              )}
            >
              {card.action}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4"
            onClick={() => setShowBooking(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-card rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
            >
              {bookingConfirmed ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10 text-secondary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">تم الحجز بنجاح!</h2>
                  <p className="text-muted-foreground">
                    {selectedDate?.toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'long' })} - {selectedTime}
                  </p>
                </motion.div>
              ) : (
                <>
                  {/* Modal Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-foreground">حجز موعد</h2>
                    <button 
                      onClick={() => setShowBooking(false)}
                      className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
                    >
                      <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>

                  {/* Date Picker */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-foreground">اختر اليوم</h3>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => navigateWeek('prev')}
                          className="p-1.5 rounded-lg bg-muted hover:bg-muted/80"
                        >
                          <ChevronRight className="w-4 h-4 text-foreground" />
                        </button>
                        <button 
                          onClick={() => navigateWeek('next')}
                          className="p-1.5 rounded-lg bg-muted hover:bg-muted/80"
                        >
                          <ChevronLeft className="w-4 h-4 text-foreground" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {weekDates.map((date, i) => {
                        const isSelected = selectedDate?.toDateString() === date.toDateString()
                        const isPast = date < today
                        const isToday = date.toDateString() === today.toDateString()
                        
                        return (
                          <button
                            key={i}
                            onClick={() => !isPast && setSelectedDate(date)}
                            disabled={isPast}
                            className={cn(
                              "flex flex-col items-center py-3 rounded-xl transition-all",
                              isSelected 
                                ? "bg-primary text-primary-foreground" 
                                : isPast
                                  ? "opacity-40 cursor-not-allowed bg-muted"
                                  : "bg-muted/50 hover:bg-muted",
                              isToday && !isSelected && "ring-2 ring-primary/50"
                            )}
                          >
                            <span className="text-xs text-current mb-1">{daysOfWeek[date.getDay()]}</span>
                            <span className="text-lg font-bold">{date.getDate()}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Time Picker */}
                  {selectedDate && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-6"
                    >
                      <h3 className="font-semibold text-foreground mb-4">اختر الوقت</h3>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={cn(
                              "py-2.5 rounded-xl text-sm font-medium transition-all",
                              selectedTime === time
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted/50 text-foreground hover:bg-muted"
                            )}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Confirm Button */}
                  <button
                    onClick={handleConfirmBooking}
                    disabled={!selectedDate || !selectedTime}
                    className={cn(
                      "w-full py-4 rounded-2xl font-bold text-lg transition-all",
                      selectedDate && selectedTime
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    )}
                  >
                    تأكيد الحجز
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pro Ma'liker AI Chat Modal */}
      <ProMalikerChat 
        isOpen={showAIChat}
        onClose={() => setShowAIChat(false)}
      />
    </div>
  )
}
