import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useStore } from '../../context/StoreContext'

export const GlobalFeedback: React.FC = () => {
  const { toasts, dismissToast, flyParticles } = useStore()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      {/* Top Antique-Gold Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[180] h-[2px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C5A059] via-[#E4D2AC] to-[#C5A059]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Add-to-Bag Fly Particles */}
      {flyParticles.map((p) => {
        const bagEl =
          typeof document !== 'undefined' ? document.getElementById('mandara-bag-target') : null
        const target = bagEl?.getBoundingClientRect()
        const endX = target ? target.left + target.width / 2 : window.innerWidth - 48
        const endY = target ? target.top + target.height / 2 : 36

        return (
          <motion.img
            key={p.id}
            src={p.image}
            alt=""
            aria-hidden="true"
            initial={{
              position: 'fixed',
              left: p.startX - 28,
              top: p.startY - 36,
              width: 56,
              height: 72,
              opacity: 0.95,
              scale: 1,
              borderRadius: '4px',
              zIndex: 250,
              pointerEvents: 'none',
            }}
            animate={{
              left: endX - 10,
              top: endY - 12,
              width: 20,
              height: 24,
              opacity: 0.15,
              scale: 0.4,
            }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="border border-[#C5A059] object-cover shadow-xl"
          />
        )
      })}

      {/* Luxury Toast Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 right-6 z-[240] flex max-w-sm flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-3 border border-[#C5A059]/60 bg-[#420D1B] px-5 py-3.5 text-[#FAF5E9] shadow-[0_18px_40px_rgba(24,5,10,0.45)]"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#C5A059]" strokeWidth={1.5} />
              <p className="font-sans-ui text-xs leading-snug tracking-[0.04em]">{t.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                aria-label="Dismiss notification"
                className="ml-1 text-[#E4D2AC]/60 hover:text-[#FAF5E9]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
