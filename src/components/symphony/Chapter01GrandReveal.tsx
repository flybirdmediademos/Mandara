import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { REGIONAL_WEAVES } from '../../data/mandaraData'
import { GoldenParticles } from '../motion/GoldenParticles'
import { CornerFiligree } from '../motion/OrnamentalSVGs'
import { Magnetic } from '../motion/Magnetic'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

export const Chapter01GrandReveal: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null)
  const archRef = useRef<HTMLDivElement | null>(null)
  const bgTypeRef = useRef<HTMLDivElement | null>(null)
  const [perspective, setPerspective] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 })

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      if (archRef.current) {
        gsap.to(archRef.current, {
          yPercent: 12,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
      if (bgTypeRef.current) {
        gsap.to(bgTypeRef.current, {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setPerspective({ rx: -py * 4.5, ry: px * 5, tx: px * 16, ty: py * 12 })
  }

  return (
    <>
      <section
        ref={sectionRef}
        onMouseMove={onMove}
        onMouseLeave={() => setPerspective({ rx: 0, ry: 0, tx: 0, ty: 0 })}
        className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#390D1C] pt-24 text-[#FAF5EB]"
      >
        {/* Subtle Ambient Warm Light Pool */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 72% 45%, rgba(191,161,106,0.16), transparent 68%), radial-gradient(ellipse 45% 45% at 15% 85%, rgba(88,28,45,0.65), transparent 65%)',
          }}
        />
        <GoldenParticles count={30} className="opacity-70" />

        {/* Oversized Layered Background Outline Typography */}
        <div
          ref={bgTypeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] z-[1] select-none overflow-hidden whitespace-nowrap"
        >
          <p className="font-editorial editorial-outline-gold text-[clamp(6rem,18vw,17rem)] leading-none tracking-[0.14em] opacity-45">
            SYMPHONY · SILK
          </p>
        </div>

        {/* Ornamental Golden Corners */}
        <div className="pointer-events-none absolute inset-5 z-[3] hidden sm:inset-9 sm:block">
          <CornerFiligree className="absolute left-0 top-14 h-12 w-12 text-[#BFA16A]/50" />
          <CornerFiligree flip="tr" className="absolute right-0 top-14 h-12 w-12 text-[#BFA16A]/50" />
          <CornerFiligree flip="bl" className="absolute bottom-0 left-0 h-12 w-12 text-[#BFA16A]/50" />
          <CornerFiligree flip="br" className="absolute bottom-0 right-0 h-12 w-12 text-[#BFA16A]/50" />
        </div>

        {/* Asymmetrical Editorial Stage */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-10 px-6 pb-16 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:pb-12">
          {/* Left: Layered Editorial Typography */}
          <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-4">
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans-ui mb-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.38em] text-[#E5D5B8]"
            >
              <span className="h-px w-10 bg-[#BFA16A]" />
              Chapter 01 · The Grand Reveal
            </motion.p>

            <h1 className="font-editorial text-[clamp(2.85rem,5.9vw,5.4rem)] font-normal leading-[1.02] tracking-[-0.015em] text-[#FAF5EB]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Tradition Woven
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-display font-light italic text-[#E5D5B8]"
                >
                  Into Timeless
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  Elegance.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36 }}
              className="mt-6 max-w-lg font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/88 sm:text-base"
            >
              Authentic handwoven South Indian silk sarees from Kanchipuram — where pure mulberry
              silk and gold-dipped zari meet quiet architectural beauty.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48 }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <Magnetic strength={0.28}>
                <Link
                  to="/explore"
                  data-cursor="DISCOVER"
                  className="zari-sweep inline-flex items-center gap-3 border border-[#BFA16A] bg-[#BFA16A] px-8 py-4 font-sans-ui text-[11px] font-medium uppercase tracking-[0.26em] text-[#1C1412] transition-colors hover:bg-[#E5D5B8]"
                >
                  Discover the Collection
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </Link>
              </Magnetic>
              <Link
                to="/about"
                className="gold-link font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#E5D5B8] hover:text-[#FAF5EB]"
              >
                The House of Mandara
              </Link>
            </motion.div>

            {/* Minimal verified provenance line */}
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#BFA16A]/25 pt-5 font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#E5D5B8]/75">
              <span>Est. July 2026</span>
              <span className="h-1 w-1 rotate-45 bg-[#BFA16A]" />
              <span>150+ Master Weavers</span>
              <span className="h-1 w-1 rotate-45 bg-[#BFA16A]" />
              <span>Kanchipuram Studio</span>
            </div>
          </div>

          {/* Right: Oversized Arch-Masked Original Photography + Floating Inset */}
          <div className="order-1 relative flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
            <div
              ref={archRef}
              className="relative will-change-transform"
              style={{
                transform: `perspective(1200px) rotateX(${perspective.rx}deg) rotateY(${perspective.ry}deg)`,
                transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
              }}
            >
              {/* Main Royal Arch Photograph */}
              <motion.div
                initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0.4 }}
                animate={{ clipPath: 'inset(0% 0 0 0)', opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="arch-frame-double relative w-[78vw] max-w-[470px] overflow-hidden border border-[#BFA16A]/55 bg-[#240711] shadow-[0_36px_90px_rgba(0,0,0,0.52)]"
              >
                <div className="aspect-[3/4.05] overflow-hidden">
                  <img
                    src="/images/banners/banner-1.jpg"
                    alt="Mandara Kanchipuram Maroon Heirloom Saree"
                    className="animate-ken-burns h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#390D1C]/65 via-transparent to-transparent" />
                <p className="font-sans-ui absolute bottom-5 left-0 right-0 text-center text-[9px] uppercase tracking-[0.32em] text-[#E5D5B8]">
                  Kanchipuram · Maroon Heirloom
                </p>
              </motion.div>

              {/* Floating Overlapping Secondary Original Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-8 -left-10 hidden w-40 border border-[#BFA16A]/65 bg-[#240711] p-1.5 shadow-2xl md:block lg:-left-16 lg:w-44"
                style={{
                  transform: `translate3d(${perspective.tx * -0.8}px, ${perspective.ty * -0.8}px, 0)`,
                }}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/images/banners/banner-3.jpg"
                    alt="Bridal Muhurtham Crimson Zari"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="mt-1.5 text-center font-sans-ui text-[8px] uppercase tracking-[0.26em] text-[#E5D5B8]">
                  Bridal · 22K Zari
                </p>
              </motion.div>

              {/* Floating Vertical Editorial Caption */}
              <div className="pointer-events-none absolute -right-7 top-16 hidden origin-left rotate-90 lg:block">
                <p className="font-sans-ui text-[9px] uppercase tracking-[0.38em] text-[#BFA16A]/75">
                  Pure Mulberry Silk · Handloom
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        >
          <span className="font-sans-ui text-[8px] uppercase tracking-[0.36em] text-[#E5D5B8]/65">
            Begin
          </span>
          <span className="h-9 w-px bg-[#BFA16A]/30">
            <span className="animate-scroll-line block h-full w-full bg-[#E5D5B8]" />
          </span>
        </div>
      </section>

      {/* Dual-Line Editorial Weaves Marquee */}
      <div className="marquee-wrap relative overflow-hidden border-y border-[#BFA16A]/35 bg-[#FAF5EB] py-3.5 text-[#390D1C]">
        <div className="animate-marquee items-center">
          {[...REGIONAL_WEAVES, ...REGIONAL_WEAVES, ...REGIONAL_WEAVES, ...REGIONAL_WEAVES].map(
            (w, idx) => (
              <span key={`${w}-${idx}`} className="inline-flex items-center">
                <span className="font-display px-8 text-2xl font-light italic tracking-[0.06em] sm:text-3xl">
                  {w}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#BFA16A]" />
              </span>
            )
          )}
        </div>
      </div>
    </>
  )
}
