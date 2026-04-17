"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Radio,
  Globe,
  Lock,
  Shuffle,
  Mic,
  Users
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface CreateSpaceModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (config: SpaceConfig) => void
}

export interface SpaceConfig {
  title: string
  topic: string
  privacy: 'public' | 'private' | 'random'
}

const privacyOptions = [
  {
    id: 'public' as const,
    title: 'عام',
    description: 'أي شخص يمكنه الانضمام والاستماع',
    icon: Globe,
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
  {
    id: 'private' as const,
    title: 'خاص',
    description: 'فقط من تدعوهم يمكنهم الانضمام',
    icon: Lock,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
  },
  {
    id: 'random' as const,
    title: 'عشوائي',
    description: 'يتم اختيار المشاركين عشوائياً',
    icon: Shuffle,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
]

const topicSuggestions = [
  'التعافي',
  'القلق',
  'الاكتئاب',
  'الإلهام',
  'التأمل',
  'قصص نجاح',
]

export function CreateSpaceModal({ isOpen, onClose, onCreate }: CreateSpaceModalProps) {
  const [title, setTitle] = useState('')
  const [topic, setTopic] = useState('')
  const [privacy, setPrivacy] = useState<'public' | 'private' | 'random'>('public')

  const handleCreate = () => {
    if (title.trim()) {
      onCreate({ title, topic, privacy })
      setTitle('')
      setTopic('')
      setPrivacy('public')
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-foreground/50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-0 left-0 right-0 z-50 p-6 rounded-t-3xl bg-card max-h-[90vh] overflow-y-auto"
          >
            {/* Handle */}
            <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-6" />

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-primary/10">
                  <Radio className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">أنشئ مساحتك</h2>
                  <p className="text-sm text-muted-foreground">شارك صوتك مع المجتمع</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-muted text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">
                اسم المساحة
              </label>
              <div className="relative">
                <Mic className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: مساء الهدوء"
                  className="w-full py-4 pr-12 pl-4 rounded-2xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            {/* Topic */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">
                الموضوع
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {topicSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setTopic(suggestion)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                      topic === suggestion
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-primary/20"
                    )}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="أو اكتب موضوعك الخاص..."
                className="w-full py-3 px-4 rounded-2xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Privacy Options */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-foreground mb-3">
                نوع المساحة
              </label>
              <div className="space-y-3">
                {privacyOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setPrivacy(option.id)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-right",
                      privacy === option.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/50"
                    )}
                  >
                    <div className={cn("p-3 rounded-xl", option.bg)}>
                      <option.icon className={cn("w-5 h-5", option.color)} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground">{option.title}</h4>
                      <p className="text-sm text-muted-foreground">{option.description}</p>
                    </div>
                    <div className={cn(
                      "w-5 h-5 rounded-full border-2 transition-colors",
                      privacy === option.id
                        ? "border-primary bg-primary"
                        : "border-muted-foreground"
                    )}>
                      {privacy === option.id && (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Create Button */}
            <button
              onClick={handleCreate}
              disabled={!title.trim()}
              className={cn(
                "w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2",
                title.trim()
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              <Users className="w-5 h-5" />
              <span>أنشئ المساحة</span>
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
