import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { BRAND } from '../../data/mandaraData'
import { Magnetic } from '../motion/Magnetic'
import { Tilt3D } from '../motion/Tilt3D'

interface StoryBeat {
  id: string
  num: string
  eyebrow: string
  headline: string
  accent: string
  copy: string
  tint: string
  cta?: { label: string; to: string }
}

const BEATS: StoryBeat[] = [
  {
    id: 'beat-1',
    num: '01',
    eyebrow: 'Chapter I · The Royal Silk Odyssey',
    headline: 'Tradition woven',
    accent: 'into timeless elegance.',
    copy: 'Scroll gracefully to journey through a living 3D silk world — built piece by piece with Mandara’s original Kanchipuram heirlooms.',
    tint: 'rgba(36, 7, 17, 0.56)',
  },
  {
    id: 'beat-2',
    num: '02',
    eyebrow: 'Chapter II · Paired in Harmony',
    headline: 'Pure mulberry silk,',
    accent: 'balanced with zari.',
    copy: 'Every border, every selvedge, and every fold is balanced by hand across South India’s historic looms.',
    tint: 'rgba(54, 22, 26, 0.52)',
  },
  {
    id: 'beat-3',
    num: '03',
    eyebrow: 'Chapter III · Deepam Festival',
    headline: 'Luminous emerald,',
    accent: 'kissed by 22K gold.',
    copy: 'Inspired by brass lamps, temple evenings, and celebrations carried warmly in memory.',
    tint: 'rgba(18, 42, 33, 0.56)',
  },
  {
    id: 'beat-4',
    num: '04',
    eyebrow: 'Chapter IV · Slow Handloom',
    headline: 'Six yards,',
    accent: 'moving like liquid light.',
    copy: 'Breathable handloom textures that flow effortlessly from sunlit mornings to quiet festive nights.',
    tint: 'rgba(44, 30, 14, 0.52)',
  },
  {
    id: 'beat-5',
    num: '05',
    eyebrow: 'Chapter V · Three Worlds',
    headline: 'Bridal, festival',
    accent: 'and everyday grace.',
    copy: 'Authentic original Mandara drapes presented in architectural royal arches — pure, unedited, and timeless.',
    tint: 'rgba(57, 13, 28, 0.54)',
  },
  {
    id: 'beat-6',
    num: '06',
    eyebrow: 'Chapter VI · Welcome',
    headline: 'House of',
    accent: 'Mandara.',
    copy: 'Founded by Manasa and Ramya in July 2026 — step inside and keep scrolling through our complete 3D exhibition.',
    tint: 'rgba(30, 6, 15, 0.58)',
    cta: { label: 'Discover the Collection', to: '/explore' },
  },
]

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Clean, museum-grade scroll-driven 3D banner choreography.
 * Runs transparently over the global Three.js silk ribbons & orbiting gold halo rings
 * so there is zero visual clutter — only sculpted 3D silk + rising original Mandara arches.
 */
export const SilkWorldScrollExperience: React.FC = () => {
  const trackRef = useRef<HTMLElement | null>(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    let target = 0
    let current = 0
    let rafId = 0

    const updateTarget = () => {
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const max = Math.max(1, el.offsetHeight - window.innerHeight)
      target = clamp01(-rect.top / max)
    }

    const tick = () => {
      current = lerp(current, target, 0.085)
      setP((prev) => (Math.abs(prev - current) > 0.0012 ? current : prev))
      rafId = requestAnimationFrame(tick)
    }

    updateTarget()
    window.addEventListener('scroll', updateTarget, { passive: true })
    window.addEventListener('resize', updateTarget, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateTarget)
      window.removeEventListener('resize', updateTarget)
    }
  }, [])

  const beatIdx = Math.min(BEATS.length - 1, Math.floor(p * BEATS.length))
  const beat = BEATS[beatIdx]

  const jumpToBeat = (idx: number) => {
    const el = trackRef.current
    if (!el) return
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    window.scrollTo({
      top: el.offsetTop + (idx / BEATS.length) * scrollable + 20,
      behavior: 'smooth',
    })
  }

  const skipStory = () => {
    const el = trackRef.current
    if (!el) return
    window.scrollTo({ top: el.offsetTop + el.offsetHeight - 20, behavior: 'smooth' })
  }

  // Smooth 3D card choreography across the 6 beats
  const arch1 = 1 - smooth(0.28, 0.38, p)
  const archPair = smooth(0.14, 0.24, p) * (1 - smooth(0.32, 0.42, p))
  const arch2 = smooth(0.32, 0.42, p) * (1 - smooth(0.52, 0.62, p))
  const arch4 = smooth(0.50, 0.60, p) * (1 - smooth(0.68, 0.78, p))
  const fan = smooth(0.66, 0.76, p) * (1 - smooth(0.84, 0.92, p))
  const finale = smooth(0.84, 0.94, p)

  return (
    <section
      ref={trackRef}
      aria-label="Mandara 3D Scroll Story"
      className="relative w-full"
      style={{ height: '500vh' }}
    >
      {/* Semi-transparent sticky stage letting the global neat 3D silk ribbons glow right through */}
      <div
        className="sticky top-0 flex h-[100svh] w-full items-center overflow-hidden text-[#FAF5EB] transition-colors duration-700 ease-out"
        style={{ backgroundColor: beat.tint }}
      >
        <div className="relative z-10 mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-8 px-6 pt-16 sm:px-10 lg:grid-cols-12 lg:px-14">
          {/* Left Narrative Typography */}
          <div className="lg:col-span-6">
            <div key={beat.id} className="transition-all duration-500">
              <p className="font-sans-ui mb-4 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#E5D5B8]">
                <span className="h-px w-10 bg-[#BFA16A]" />
                {beat.eyebrow}
              </p>

              <h1 className="font-editorial text-[clamp(2.6rem,5.5vw,5.1rem)] font-normal leading-[1.03] tracking-[-0.015em] text-[#FAF5EB] drop-shadow-[0_6px_28px_rgba(0,0,0,0.48)]">
                {beat.headline}
                <span className="block font-display font-light italic text-[#E5D5B8]">
                  {beat.accent}
                </span>
              </h1>

              <p className="mt-5 max-w-lg font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/90 drop-shadow-[0_2px_14px_rgba(0,0,0,0.48)] sm:text-base">
                {beat.copy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                {beat.cta ? (
                  <Magnetic strength={0.28}>
                    <Link
                      to={beat.cta.to}
                      data-cursor="DISCOVER"
                      className="zari-sweep inline-flex items-center gap-3 border border-[#BFA16A] bg-[#BFA16A] px-8 py-4 font-sans-ui text-[11px] font-medium uppercase tracking-[0.26em] text-[#1C1412] transition-colors hover:bg-[#E5D5B8]"
                    >
                      {beat.cta.label}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </Link>
                  </Magnetic>
                ) : (
                  <span className="inline-flex items-center gap-2.5 font-sans-ui text-[10px] uppercase tracking-[0.3em] text-[#E5D5B8]/90">
                    <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#BFA16A]" />
                    Scroll to unfold
                  </span>
                )}
                <Link
                  to="/explore"
                  className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#E5D5B8]/82 hover:text-[#FAF5EB]"
                >
                  Browse Archive
                </Link>
              </div>
            </div>
          </div>

          {/* Right True-3D Choreographed Original Mandara Banners */}
          <div
            className="relative flex h-[40vh] items-center justify-center sm:h-[52vh] lg:col-span-6 lg:h-[72vh]"
            style={{ perspective: '1300px' }}
          >
            {/* Beat 01–02: Primary Maroon Heirloom Arch */}
            <div
              className="absolute w-[60vw] max-w-[365px]"
              style={{
                opacity: arch1,
                pointerEvents: arch1 > 0.2 ? 'auto' : 'none',
                transform: `translate3d(${lerp(0, -64, archPair)}px, ${lerp(0, -14, archPair)}px, ${lerp(0, 30, arch1)}px) rotateY(${lerp(-6, -16, archPair)}deg) scale(${0.92 + arch1 * 0.08})`,
                transition: 'opacity 0.2s linear',
              }}
            >
              <Tilt3D intensity={6}>
                <div className="arch-frame-double overflow-hidden border border-[#BFA16A]/65 bg-[#240711] shadow-[0_34px_90px_rgba(0,0,0,0.58)]">
                  <div className="aspect-[3/4]">
                    <img
                      src="/images/banners/banner-1.jpg"
                      alt="Kanchipuram Maroon Heirloom"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240711]/75 via-transparent to-transparent" />
                  <p className="font-sans-ui absolute inset-x-0 bottom-4 text-center text-[9px] uppercase tracking-[0.28em] text-[#E5D5B8]">
                    Kanchipuram · Maroon Heirloom
                  </p>
                </div>
              </Tilt3D>
            </div>

            {/* Beat 02: Secondary Rose Pink Handloom Card gliding forward in 3D */}
            <div
              className="absolute hidden w-[230px] md:block lg:w-[255px]"
              style={{
                opacity: archPair,
                pointerEvents: 'none',
                transform: `translate3d(${lerp(130, 105, archPair)}px, ${lerp(90, 48, archPair)}px, 60px) rotateY(${lerp(24, 14, archPair)}deg)`,
                transition: 'opacity 0.2s linear',
              }}
            >
              <div className="overflow-hidden border border-[#BFA16A]/70 bg-[#240711] p-1.5 shadow-[0_28px_70px_rgba(0,0,0,0.58)]">
                <div className="aspect-[3/4]">
                  <img
                    src="/images/uploads/rose-pink-2.jpg"
                    alt="Rose Pink Golden Weave"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <p className="py-2 text-center font-sans-ui text-[8px] uppercase tracking-[0.24em] text-[#E5D5B8]">
                  Rose Pink · Gold Weave
                </p>
              </div>
            </div>

            {/* Beat 03: Deepam Emerald Arch rotating cleanly into center */}
            <div
              className="absolute w-[60vw] max-w-[355px]"
              style={{
                opacity: arch2,
                pointerEvents: arch2 > 0.2 ? 'auto' : 'none',
                transform: `translate3d(0, ${(1 - arch2) * 56}px, 20px) rotateY(${(1 - arch2) * 20 - 4}deg) scale(${0.92 + arch2 * 0.08})`,
                transition: 'opacity 0.2s linear',
              }}
            >
              <Tilt3D intensity={6}>
                <div className="arch-frame-double overflow-hidden border border-[#BFA16A]/65 bg-[#122A21] shadow-[0_34px_90px_rgba(0,0,0,0.58)]">
                  <div className="aspect-[3/4]">
                    <img
                      src="/images/banners/banner-2.jpg"
                      alt="Deepam Marakatha Green"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#122A21]/78 via-transparent to-transparent" />
                  <p className="font-sans-ui absolute inset-x-0 bottom-4 text-center text-[9px] uppercase tracking-[0.28em] text-[#E5D5B8]">
                    Deepam · Marakatha Green
                  </p>
                </div>
              </Tilt3D>
            </div>

            {/* Beat 04: Handloom Manjal Mustard */}
            <div
              className="absolute w-[58vw] max-w-[345px]"
              style={{
                opacity: arch4,
                pointerEvents: arch4 > 0.2 ? 'auto' : 'none',
                transform: `translate3d(${(1 - arch4) * -45}px, ${(1 - arch4) * 50}px, 20px) rotateY(${(1 - arch4) * -18 + 4}deg) scale(${0.92 + arch4 * 0.08})`,
                transition: 'opacity 0.2s linear',
              }}
            >
              <Tilt3D intensity={6}>
                <div className="arch-frame-double overflow-hidden border border-[#BFA16A]/65 bg-[#2A1D0E] shadow-[0_34px_90px_rgba(0,0,0,0.58)]">
                  <div className="aspect-[3/4]">
                    <img
                      src="/images/banners/banner-4.jpg"
                      alt="Handloom Manjal Mustard"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#24180B]/78 via-transparent to-transparent" />
                  <p className="font-sans-ui absolute inset-x-0 bottom-4 text-center text-[9px] uppercase tracking-[0.28em] text-[#E5D5B8]">
                    Handloom · Manjal Mustard
                  </p>
                </div>
              </Tilt3D>
            </div>

            {/* Beat 05: True 3D Fanned Royal Banner Triptych */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              style={{
                opacity: fan,
                transform: `translate3d(0, ${(1 - fan) * 44}px, 0)`,
                transition: 'opacity 0.2s linear',
              }}
            >
              <div
                className="arch-frame w-[29vw] max-w-[190px] overflow-hidden border border-[#BFA16A]/70 bg-[#240711] shadow-2xl"
                style={{
                  transform: `translateX(${-fan * 78}px) translateY(20px) rotateY(22deg) rotateZ(-5deg)`,
                }}
              >
                <div className="aspect-[3/4.2]">
                  <img src="/images/banners/banner-2.jpg" alt="Festival" className="h-full w-full object-cover object-top" />
                </div>
                <div className="bg-[#390D1C]/92 py-1.5 text-center font-sans-ui text-[8px] uppercase tracking-[0.24em] text-[#E5D5B8]">
                  Festival
                </div>
              </div>

              <div
                className="arch-frame absolute z-10 w-[33vw] max-w-[215px] overflow-hidden border border-[#BFA16A]/85 bg-[#240711] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
                style={{
                  transform: `translateY(${-fan * 12}px) translateZ(50px) scale(${0.95 + fan * 0.08})`,
                }}
              >
                <div className="aspect-[3/4.2]">
                  <img src="/images/banners/banner-3.jpg" alt="Bridal" className="h-full w-full object-cover object-top" />
                </div>
                <div className="bg-[#390D1C]/95 py-1.5 text-center font-sans-ui text-[8px] uppercase tracking-[0.24em] text-[#E5D5B8]">
                  Bridal Couture
                </div>
              </div>

              <div
                className="arch-frame w-[29vw] max-w-[190px] overflow-hidden border border-[#BFA16A]/70 bg-[#240711] shadow-2xl"
                style={{
                  transform: `translateX(${fan * 78}px) translateY(20px) rotateY(-22deg) rotateZ(5deg)`,
                }}
              >
                <div className="aspect-[3/4.2]">
                  <img src="/images/banners/banner-4.jpg" alt="Handloom" className="h-full w-full object-cover object-top" />
                </div>
                <div className="bg-[#390D1C]/92 py-1.5 text-center font-sans-ui text-[8px] uppercase tracking-[0.24em] text-[#E5D5B8]">
                  Handloom
                </div>
              </div>
            </div>

            {/* Beat 06: Original Mandara Emblem Floating inside the Orbiting 3D Halo */}
            <div
              className="pointer-events-none absolute flex flex-col items-center justify-center text-center"
              style={{
                opacity: finale,
                transform: `scale(${0.82 + finale * 0.18}) translateZ(40px)`,
                transition: 'opacity 0.25s linear',
              }}
            >
              <img
                src={BRAND.logo}
                alt="Mandara Original Mark"
                className="h-28 w-28 rounded-full border-2 border-[#BFA16A] bg-[#FAF5EB] p-2 shadow-[0_0_55px_rgba(191,161,106,0.38)] sm:h-36 sm:w-36"
              />
              <p className="font-telugu mt-4 text-2xl text-[#E5D5B8]">{BRAND.telugu}</p>
              <p className="font-editorial text-4xl tracking-[0.28em] text-[#FAF5EB] sm:text-5xl">
                {BRAND.name}
              </p>
              <p className="mt-2 font-sans-ui text-[9px] uppercase tracking-[0.36em] text-[#BFA16A]">
                Est. {BRAND.established} · {BRAND.addressShort}
              </p>
            </div>
          </div>
        </div>

        {/* Minimal Vertical Chapter Rail */}
        <div
          aria-label="Story progress"
          className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 sm:right-8 md:flex"
        >
          {BEATS.map((b, i) => {
            const active = i === beatIdx
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => jumpToBeat(i)}
                aria-label={`Jump to chapter ${b.num}`}
                className="group flex items-center gap-2"
              >
                <span
                  className={`font-sans-ui text-[9px] tracking-[0.22em] transition-opacity ${
                    active ? 'text-[#E5D5B8] opacity-100' : 'text-[#E5D5B8]/40 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {b.num}
                </span>
                <span
                  className={`block w-[3px] transition-all duration-300 ${
                    active ? 'h-8 bg-[#BFA16A]' : 'h-3 bg-[#E5D5B8]/32 group-hover:bg-[#E5D5B8]/75'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Bottom Hairline Progress & Skip */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-6 pb-5 sm:px-10 lg:px-14">
          <div className="flex items-center gap-3 font-sans-ui text-[9px] uppercase tracking-[0.28em] text-[#E5D5B8]/78">
            <span>{beat.num} / 0{BEATS.length}</span>
            <span className="hidden h-[2px] w-32 overflow-hidden bg-[#FAF5EB]/18 sm:block">
              <span
                className="block h-full origin-left bg-[#BFA16A]"
                style={{ transform: `scaleX(${Math.max(0.05, p)})` }}
              />
            </span>
          </div>
          <button
            type="button"
            onClick={skipStory}
            className="font-sans-ui text-[9px] uppercase tracking-[0.3em] text-[#E5D5B8]/78 transition-colors hover:text-[#FAF5EB]"
          >
            Skip to Collections ↓
          </button>
        </div>
      </div>
    </section>
  )
}
