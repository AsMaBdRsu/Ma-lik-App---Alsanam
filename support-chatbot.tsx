"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageCircle, 
  X, 
  Send, 
  HelpCircle, 
  FileText, 
  ChevronLeft,
  Bot,
  Headphones
} from 'lucide-react'
import { cn } from '@/lib/utils'

const quickActions = [
  { id: 'faq', icon: HelpCircle, label: 'الأسئلة الشائعة' },
  { id: 'ticket', icon: FileText, label: 'إنشاء تذكرة دعم' },
  { id: 'tech', icon: Headphones, label: 'الدعم التقني' },
]

const faqs = [
  { q: 'كيف أحجز جلسة؟', a: 'يمكنك حجز جلسة من صفحة "جلساتي" واختيار المعالج أو نوع الجلسة المناسب.' },
  { q: 'كيف أرفع مستوى درعي؟', a: 'اربح نقاط من خلال الجلسات، كتابة اليوميات، والمشاركة في المجتمع.' },
  { q: 'هل بياناتي آمنة؟', a: 'نعم، جميع بياناتك مشفرة ومحمية وفقاً لأعلى معايير الأمان.' },
  { q: 'كيف ألغي اشتراكي؟', a: 'يمكنك إلغاء اشتراكك في أي وقت من صفحة الإعدادات > الدفع والاشتراك.' },
]

export function SupportChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeView, setActiveView] = useState<'menu' | 'faq' | 'ticket' | 'chat'>('menu')
  const [message, setMessage] = useState('')
  const [ticketSubject, setTicketSubject] = useState('')
  const [ticketMessage, setTicketMessage] = useState('')
  const [ticketSubmitted, setTicketSubmitted] = useState(false)

  const handleSubmitTicket = () => {
    if (ticketSubject && ticketMessage) {
      setTicketSubmitted(true)
      setTimeout(() => {
        setTicketSubmitted(false)
        setTicketSubject('')
        setTicketMessage('')
        setActiveView('menu')
      }, 2000)
    }
  }

  return (
    <>
      {/* Floating Button - Bottom Left */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 left-4 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-6 h-6 text-white" />
        {/* Notification dot */}
        <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-accent border-2 border-white" />
      </motion.button>

      {/* Chatbot Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed inset-x-4 bottom-24 z-50 max-w-md mx-auto"
          >
            <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden max-h-[70vh] flex flex-col">
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-primary to-secondary flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="font-bold">أخصائي معليك</h3>
                    <p className="text-xs text-white/80">الدعم الفني</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {activeView === 'menu' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <p className="text-muted-foreground text-center mb-4">
                      كيف يمكنني مساعدتك اليوم؟
                    </p>
                    
                    {quickActions.map((action) => (
                      <button
                        key={action.id}
                        onClick={() => setActiveView(action.id as 'faq' | 'ticket')}
                        className="w-full flex items-center gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                      >
                        <div className="p-2 rounded-xl bg-primary/10">
                          <action.icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{action.label}</span>
                        <ChevronLeft className="w-5 h-5 text-muted-foreground mr-auto" />
                      </button>
                    ))}
                  </motion.div>
                )}

                {activeView === 'faq' && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-3"
                  >
                    <button
                      onClick={() => setActiveView('menu')}
                      className="flex items-center gap-2 text-primary font-medium mb-4"
                    >
                      <ChevronLeft className="w-4 h-4 rotate-180" />
                      <span>الرجوع</span>
                    </button>
                    
                    <h3 className="font-bold text-foreground mb-4">الأسئلة الشائعة</h3>
                    
                    {faqs.map((faq, i) => (
                      <div key={i} className="p-4 rounded-2xl bg-muted/50">
                        <p className="font-semibold text-foreground mb-2">{faq.q}</p>
                        <p className="text-sm text-muted-foreground">{faq.a}</p>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeView === 'ticket' && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <button
                      onClick={() => setActiveView('menu')}
                      className="flex items-center gap-2 text-primary font-medium mb-4"
                    >
                      <ChevronLeft className="w-4 h-4 rotate-180" />
                      <span>الرجوع</span>
                    </button>

                    {ticketSubmitted ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                          <FileText className="w-8 h-8 text-secondary" />
                        </div>
                        <h3 className="font-bold text-foreground mb-2">تم إرسال التذكرة!</h3>
                        <p className="text-muted-foreground">سنرد عليك في أقرب وقت</p>
                      </div>
                    ) : (
                      <>
                        <h3 className="font-bold text-foreground">إنشاء تذكرة دعم</h3>
                        
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            الموضوع
                          </label>
                          <input
                            type="text"
                            value={ticketSubject}
                            onChange={(e) => setTicketSubject(e.target.value)}
                            placeholder="اكتب موضوع التذكرة..."
                            className="w-full p-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:border-primary outline-none"
                            dir="rtl"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            الرسالة
                          </label>
                          <textarea
                            value={ticketMessage}
                            onChange={(e) => setTicketMessage(e.target.value)}
                            placeholder="صف مشكلتك بالتفصيل..."
                            rows={4}
                            className="w-full p-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:border-primary outline-none resize-none"
                            dir="rtl"
                          />
                        </div>
                        
                        <button
                          onClick={handleSubmitTicket}
                          disabled={!ticketSubject || !ticketMessage}
                          className={cn(
                            "w-full py-3 rounded-xl font-bold transition-colors",
                            ticketSubject && ticketMessage
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground cursor-not-allowed"
                          )}
                        >
                          إرسال التذكرة
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
