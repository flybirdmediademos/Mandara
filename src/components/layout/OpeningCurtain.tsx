import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND } from '../../data/mandaraData'
import { prefersReducedMotion } from '../../lib/utils'

const SESSION_KEY = 'mandara_atelier_intro_v3'

/**
 * Completely redesigned Opening Sequence — "The Atelier Arch Reveal".
 * Inspired by Sabyasachi / Dior / Cartier editorial film openings:
 * - Warm Royal Ivory cotton-paper canvas (zero spaghetti lines, zero clutter)
 * - Original Mandara botanical emblem blended directly onto ivory like stamped ink
 * - A serene temple-arch window reveals authentic Mandara silk photography
 * - Smooth minimalist 00 → 100 progress counter
 * - Seamless scale-out dissolve straight into the live 3D Silk World homepage
 */
export const OpeningCurtain: React.FC = () => {
  const [stage, setStage] = useState<'check' | 'open' | 'exit' | 'done'>('check')
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setStage('done')
      return
    }
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        setStage('done')
        return
      }
    } catch {
      // ignore storage errors
    }

    setStage('open')

    // Smooth 0 → 100 atelier counter over ~1.95s
    const start = performance.now()
    const duration = 1950
    let rafId = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))
      if (t < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    const exitTimer = window.setTimeout(() => {
      setStage('exit')
    }, 2350)

    const doneTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // ignore
      }
      setStage('done')
    }, 3350)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [])

  const skip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1')
    } catch {
      // ignore
    }
    setStage('exit')
    window.setTimeout(() => setStage('done'), 850)
  }

  if (stage === 'check' || stage === 'done') return null

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-label="Mandara Opening"
        initial={{ opacity: 1 }}
        animate={{
          opacity: stage === 'exit' ? 0 : 1,
          scale: stage === 'exit' ? 1.04 : 1,
        }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[260] flex flex-col justify-between overflow-hidden bg-[#FAF5EB] px-6 py-7 text-[#390D1C] sm:px-12 sm:py-9"
      >
        {/* Top Minimal Editorial Line */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            {/* Blend original maroon emblem straight into ivory paper — NO white sticker disc */}
            <img
              src={BRAND.logo}
              alt="Mandara Emblem"
              className="h-9 w-9 object-contain mix-blend-multiply"
            />
            <div className="flex flex-col leading-none">
              <span className="font-telugu text-[11px] text-[#581C2D]">{BRAND.telugu}</span>
              <span className="font-editorial text-[13px] tracking-[0.28em] text-[#390D1C]">
                {BRAND.name}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={skip}
            className="font-sans-ui text-[10px] uppercase tracking-[0.3em] text-[#390D1C]/60 transition-colors hover:text-[#390D1C]"
          >
            Skip
          </button>
        </motion.div>

        {/* Centerpiece: Clean Architectural Arch Opening Authentic Silk Photography */}
        <div className="relative flex flex-1 flex-col items-center justify-center py-6">
          <div className="relative flex items-center justify-center">
            {/* Quiet left/right vertical typographic whispers */}
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 0.55, x: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="font-sans-ui mr-12 hidden text-[9px] uppercase tracking-[0.38em] text-[#581C2D] md:inline-block"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              Kanchipuram · Est. 2026
            </motion.span>

            {/* The Rising Royal Arch Frame */}
            <motion.div
              initial={{ clipPath: 'inset(100% 0% 0% 0% round 9999px 9999px 0px 0px)' }}
              animate={{
                clipPath:
                  stage === 'exit'
                    ? 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)'
                    : 'inset(0% 0% 0% 0% round 9999px 9999px 0px 0px)',
                scale: stage === 'exit' ? 1.18 : 1,
              }}
              transition={{ duration: stage === 'exit' ? 0.9 : 1.35, ease: [0.76, 0, 0.24, 1] }}
              className="relative h-[46vh] max-h-[430px] w-[74vw] max-w-[360px] overflow-hidden bg-[#EAE0CE] shadow-[0_32px_90px_rgba(57,13,28,0.16)] sm:h-[52vh] sm:w-[370px]"
            >
              <motion.img
                src="/images/brand/about-hero.png"
                alt="Mandara Founders Manasa and Ramya"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1.0 }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-[50%_20%]"
              />
              {/* Subtle warm vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#390D1C]/35 via-transparent to-transparent" />
            </motion.div>

            <motion.span
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 0.55, x: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="font-sans-ui ml-12 hidden text-[9px] uppercase tracking-[0.38em] text-[#581C2D] md:inline-block"
              style={{ writingMode: 'vertical-rl' }}
            >
              Pure Mulberry &amp; Zari
            </motion.span>
          </div>

          {/* Crisp Editorial Brand Title Underneath */}
          <div className="mt-7 overflow-hidden text-center">
            <motion.h1
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-4xl font-normal tracking-[0.32em] text-[#390D1C] sm:text-5xl"
            >
              MANDARA
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.72, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="font-display mt-1.5 text-lg italic tracking-[0.06em] text-[#581C2D] sm:text-xl"
          >
            Handwoven South Indian Silk
          </motion.p>
        </div>

        {/* Bottom Hairline Progress & Clean Counter */}
        <div className="space-y-3">
          <div className="h-px w-full overflow-hidden bg-[#390D1C]/12">
            <div
              className="h-full origin-left bg-[#BFA16A] transition-transform duration-100 ease-out"
              style={{ transform: `scaleX(${count / 100})` }}
            />
          </div>
          <div className="flex items-center justify-between font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#390D1C]/65">
            <span>The Silk Symphony</span>
            <span className="font-editorial text-sm tracking-[0.14em] text-[#390D1C]">
              {String(count).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
