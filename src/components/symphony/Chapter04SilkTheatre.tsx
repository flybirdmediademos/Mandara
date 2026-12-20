import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { prefersReducedMotion } from '../../lib/utils'
import { Tilt3D } from '../motion/Tilt3D'

gsap.registerPlugin(ScrollTrigger)

const THEATRE_SCENES = [
  {
    id: 'act-1',
    act: 'ACT I',
    title: 'Pure Mulberry',
    bg: 'rgba(28, 20, 18, 0.72)',
    image: '/images/uploads/ivory-bloom-2.jpg',
    copy: 'Every Mandara weave begins with luminous mulberry silk chosen for its calm natural drape and enduring grace.',
    to: '/collections/wedding',
    cta: 'View Wedding Edit',
  },
  {
    id: 'act-2',
    act: 'ACT II',
    title: 'Deepam Gold',
    bg: 'rgba(24, 48, 38, 0.72)',
    image: '/images/banners/banner-2.jpg',
    copy: 'Real silver dipped in 22K gold — catching brass lamps and evening gatherings with quiet regal glow.',
    to: '/collections/festival',
    cta: 'Explore Festival Edit',
  },
  {
    id: 'act-3',
    act: 'ACT III',
    title: 'Sacred Crimson',
    bg: 'rgba(57, 13, 28, 0.74)',
    image: '/images/banners/banner-3.jpg',
    copy: 'Heirloom bridal drapes composed in Kanchipuram crimson and antique gold for the unforgettable hour.',
    to: '/collections/bridal',
    cta: 'Explore Bridal Couture',
  },
  {
    id: 'act-4',
    act: 'ACT IV',
    title: 'Slow Handloom',
    bg: 'rgba(59, 40, 22, 0.74)',
    image: '/images/banners/banner-4.jpg',
    copy: 'Soft cotton-silks from South India’s historic looms — woven to be lived in, cherished, and handed down.',
    to: '/collections/handloom',
    cta: 'Discover Handloom',
  },
]

export const Chapter04SilkTheatre: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [actIdx, setActIdx] = useState(0)

  useEffect(() => {
    if (!ref.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          setProgress(self.progress)
          const idx = Math.min(
            THEATRE_SCENES.length - 1,
            Math.floor(self.progress * THEATRE_SCENES.length)
          )
          setActIdx(idx)
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const scene = THEATRE_SCENES[actIdx]
  // Within each act, smoothly expand the framed photo toward fullscreen
  const localScale = 0.86 + Math.min(0.18, (progress * THEATRE_SCENES.length - Math.floor(progress * THEATRE_SCENES.length)) * 0.2)

  return (
    <section
      ref={ref}
      aria-label="The Silk Theatre"
      className="relative transition-colors duration-1000 ease-out"
      style={{ minHeight: '320vh', backgroundColor: scene.bg }}
    >
      <div className="sticky top-0 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-[#FAF5EB] sm:px-10">
        {/* Background Oversized Typography Emerging Behind the Photograph */}
        <AnimatePresence mode="wait">
          <motion.p
            key={scene.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 0.16, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="font-editorial pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[clamp(4.5rem,14vw,13rem)] leading-none tracking-[0.06em] text-[#E5D5B8]"
          >
            {scene.title}
          </motion.p>
        </AnimatePresence>

        {/* Golden Connecting Thread SVG */}
        <svg
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          aria-hidden="true"
        >
          <path
            d="M0 400 C 320 200, 620 620, 960 320 C 1180 120, 1340 480, 1440 360"
            stroke="#BFA16A"
            strokeWidth="1.2"
            strokeDasharray="2400"
            strokeDashoffset={2400 - progress * 2400}
          />
        </svg>

        {/* Chapter Top Label */}
        <div className="absolute top-24 z-20 flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.36em] text-[#BFA16A]">
            Chapter 04 · The Silk Theatre
          </p>
          <div className="flex gap-2">
            {THEATRE_SCENES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActIdx(i)}
                className={`border px-2.5 py-1 font-sans-ui text-[9px] uppercase tracking-[0.22em] transition-all ${
                  i === actIdx
                    ? 'border-[#BFA16A] bg-[#BFA16A] text-[#1C1412]'
                    : 'border-[#BFA16A]/35 text-[#E5D5B8]/70'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Expanding Centre Cinematic Frame */}
        <div
          className="relative z-10 flex w-full max-w-[520px] flex-col items-center transition-transform duration-300 ease-out"
          style={{ transform: `scale(${localScale})` }}
        >
          <Tilt3D intensity={6} className="w-full">
          <div className="relative aspect-[3/3.9] w-full overflow-hidden border border-[#BFA16A]/55 bg-[#1C1412] shadow-[0_38px_100px_rgba(0,0,0,0.6)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={scene.id}
                src={scene.image}
                alt={scene.title}
                initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)', scale: 1.08 }}
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', scale: 1 }}
                exit={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="h-full w-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1412]/78 via-transparent to-transparent" />
            <div className="absolute inset-x-7 bottom-7 text-center">
              <p className="font-sans-ui text-[9px] uppercase tracking-[0.36em] text-[#BFA16A]">
                {scene.act}
              </p>
              <h3 className="font-editorial mt-1 text-3xl font-normal text-[#FAF5EB] sm:text-4xl">
                {scene.title}
              </h3>
            </div>
          </div>
          </Tilt3D>
        </div>

        {/* Bottom Caption & CTA */}
        <div className="relative z-20 mt-8 max-w-xl text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/88">
                {scene.copy}
              </p>
              <Link
                to={scene.to}
                className="gold-link mt-5 font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#BFA16A] hover:text-[#FAF5EB]"
              >
                {scene.cta} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
