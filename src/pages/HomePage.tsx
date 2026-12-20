import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { MandaraWorld3D } from '../components/world3d/MandaraWorld3D'
import { Magnetic } from '../components/motion/Magnetic'

interface StopInfo {
  id: string
  num: string
  telugu: string
  english: string
  badge?: string
  tags?: { te: string; to: string }[]
  align: 'left' | 'right' | 'center'
  cta: { label: string; to: string }
  range: [number, number]
}

const STOPS: StopInfo[] = [
  {
    id: 'stop-1',
    num: '01',
    telugu: 'మందార',
    english: 'KANCHIPURAM · EST. 2026',
    align: 'left', // 3D Logo Medallion is on the RIGHT
    cta: { label: 'చీరలు చూడండి', to: '/explore' },
    range: [0.0, 0.11],
  },
  {
    id: 'stop-2',
    num: '02',
    telugu: 'కంచిపట్టు',
    english: 'KANCHIPURAM & BRIDAL',
    tags: [
      { te: 'కంచిపట్టు', to: '/collections/kanchipuram' },
      { te: 'వధువు పట్టు', to: '/collections/bridal' },
    ],
    align: 'right', // Alternates cleanly to RIGHT
    cta: { label: 'కంచిపట్టు చూడండి', to: '/collections/kanchipuram' },
    range: [0.11, 0.22],
  },
  {
    id: 'stop-3',
    num: '03',
    telugu: 'పండుగ చీరలు',
    english: 'SIGNATURE SILKS',
    tags: [
      { te: 'కంచిపట్టు', to: '/collections/kanchipuram' },
      { te: 'పండుగ చీరలు', to: '/collections/festival' },
      { te: 'వధువు పట్టు', to: '/collections/bridal' },
      { te: 'చేనేత చీరలు', to: '/collections/handloom' },
    ],
    align: 'left', // Alternates cleanly back to LEFT
    cta: { label: 'పండుగ చీరలు', to: '/collections/festival' },
    range: [0.22, 0.39],
  },
  {
    id: 'stop-4',
    num: '04',
    telugu: 'ఆరు కలెక్షన్లు',
    english: 'CURATED COLLECTIONS',
    tags: [
      { te: 'కంచిపట్టు', to: '/collections/kanchipuram' },
      { te: 'వధువు', to: '/collections/bridal' },
      { te: 'వివాహం', to: '/collections/wedding' },
      { te: 'పండుగ', to: '/collections/festival' },
      { te: 'చేనేత', to: '/collections/handloom' },
      { te: 'రోజువారీ', to: '/collections/daily-wear' },
    ],
    align: 'right', // Alternates to RIGHT opposite the circular colonnade
    cta: { label: 'అన్నీ చూడండి', to: '/explore' },
    range: [0.39, 0.56],
  },
  {
    id: 'stop-5',
    num: '05',
    telugu: 'చేనేత చీరలు',
    english: 'HANDLOOM & DAILY WEAR',
    tags: [
      { te: 'చేనేత', to: '/collections/handloom' },
      { te: 'రోజువారీ', to: '/collections/daily-wear' },
    ],
    align: 'left', // Alternates cleanly to LEFT
    cta: { label: 'షాప్ చేయండి', to: '/explore' },
    range: [0.56, 0.74],
  },
  {
    id: 'stop-6',
    num: '06',
    telugu: 'మానస & రమ్య',
    english: 'BUSINESS PARTNERS · EST. 2026',
    align: 'right', // Alternates RIGHT cleanly beside centered Manasa & Ramya frame (zero overlap!)
    cta: { label: 'మా గురించి', to: '/about' },
    range: [0.74, 0.88],
  },
  {
    id: 'stop-7',
    num: '07',
    badge: 'LAUNCHING SOON',
    telugu: 'మందార',
    english: 'చీరలు · HERITAGE · నేతలు',
    align: 'center',
    cta: { label: 'అన్ని చీరలు చూడండి', to: '/explore' },
    range: [0.88, 1.01],
  },
]

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

export const HomePage: React.FC = () => {
  const scrollAreaRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef(0)
  const [activeStop, setActiveStop] = useState(0)
  const [progressUI, setProgressUI] = useState(0)

  useEffect(() => {
    let lastStop = -1
    let lastP = -1

    const onScroll = () => {
      const el = scrollAreaRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const max = Math.max(1, el.offsetHeight - window.innerHeight)
      const p = clamp01(-rect.top / max)
      progressRef.current = p

      const idx = STOPS.findIndex((s) => p >= s.range[0] && p < s.range[1])
      const resolved = idx >= 0 ? idx : STOPS.length - 1
      if (resolved !== lastStop) {
        lastStop = resolved
        setActiveStop(resolved)
      }
      if (Math.abs(p - lastP) > 0.008) {
        lastP = p
        setProgressUI(p)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const jumpTo = (idx: number) => {
    const el = scrollAreaRef.current
    if (!el) return
    const max = Math.max(1, el.offsetHeight - window.innerHeight)
    const mid = (STOPS[idx].range[0] + Math.min(1, STOPS[idx].range[1])) / 2
    const targetP = idx === 0 ? 0 : idx === STOPS.length - 1 ? 1 : mid
    window.scrollTo({ top: el.offsetTop + targetP * max, behavior: 'smooth' })
  }

  const stop = STOPS[activeStop]
  // Only show the category title smoothly once that zone's actual 3D sarees are in view!
  const localSpan = Math.max(0.01, Math.min(1, stop.range[1]) - stop.range[0])
  const localP = clamp01((progressUI - stop.range[0]) / localSpan)
  const labelOpacity =
    activeStop === 0
      ? 1
      : activeStop === STOPS.length - 1
        ? Math.min(1, localP * 4)
        : Math.min(1, localP * 5) * Math.min(1, (1 - localP) * 5)

  return (
    <main className="relative bg-[#18050B]">
      {/* LIVE 3D MANDARA PALACE */}
      <MandaraWorld3D progressRef={progressRef} />

      {/* Snappy 3D Scroll Track */}
      <div ref={scrollAreaRef} className="relative z-10" style={{ height: '560vh' }}>
        <div className="pointer-events-none sticky top-0 flex h-[100svh] w-full flex-col justify-end gap-5 px-5 pb-6 pt-20 sm:px-10 md:justify-between md:gap-0 md:pb-8 md:pt-28 lg:px-16">
          {/* Mobile bottom readability gradient so Telugu labels pop cleanly below the 3D scene */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[44vh] bg-gradient-to-t from-[#17040a]/92 via-[#17040a]/60 to-transparent md:hidden"
          />
          <div className="hidden md:block" />

          {/* Desktop: Alternating Left ↔ Right ↔ Center | Mobile: Clean Bottom Dock (zero overlap with 3D sarees!) */}
          <div
            className={`mx-auto w-full max-w-[1440px] ${
              stop.align === 'center'
                ? 'flex justify-center text-center'
                : stop.align === 'right'
                  ? 'flex justify-center text-center md:justify-end md:pr-12 md:text-right'
                  : 'flex justify-center text-center md:justify-start md:pl-0 md:text-left'
            }`}
          >
            <div
              key={stop.id}
              className={`pointer-events-auto w-full transition-opacity duration-300 ease-out ${
                stop.badge ? 'max-w-2xl' : 'max-w-md'
              }`}
              style={{
                textShadow: '0 4px 24px rgba(0, 0, 0, 0.82)',
                opacity: labelOpacity,
                transform: `translate3d(0, ${(1 - labelOpacity) * 14}px, 0)`,
              }}
            >
              {/* Oversized Swaying Royal "LAUNCHING SOON" Boutique Hang-Tag */}
              {stop.badge && (
                <div
                  className={`mb-5 flex ${
                    stop.align === 'center' ? 'justify-center' : 'justify-start'
                  }`}
                >
                  <div className="animate-tag-swing flex flex-col items-center">
                    {/* Thin hanging golden silk string */}
                    <span
                      aria-hidden="true"
                      className="block h-8 w-[2px] bg-gradient-to-b from-transparent via-[#BFA16A] to-[#E5D5B8] sm:h-11"
                    />
                    {/* Brass eyelet ring */}
                    <span
                      aria-hidden="true"
                      className="z-10 -mb-2.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#E5D5B8] bg-[#390D1C] shadow-md"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#BFA16A]" />
                    </span>
                    {/* Grand hanging royal tag plaque */}
                    <div className="relative overflow-hidden border-2 border-[#E5C682] bg-[#300816]/98 px-7 py-4 shadow-[0_26px_70px_rgba(0,0,0,0.72),0_0_40px_rgba(191,161,106,0.22)] backdrop-blur-sm sm:px-12 sm:py-5">
                      {/* Inner delicate gold frame line */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1.5 border border-[#F0D9A3]/55"
                      />
                      <div className="relative flex flex-col items-center gap-1.5">
                        <span className="inline-flex items-center gap-2 font-sans-ui text-[9px] font-medium uppercase tracking-[0.42em] text-[#F0D9A3] sm:text-[10px]">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFF5DA]" />
                          Mandara Online
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FFF5DA]" />
                        </span>
                        <span className="font-editorial zari-shimmer-text whitespace-nowrap text-2xl font-semibold uppercase tracking-[0.2em] sm:text-4xl lg:text-5xl">
                          {stop.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <p
                className={`font-sans-ui mb-1.5 inline-flex items-center justify-center gap-2.5 text-[9px] uppercase tracking-[0.28em] text-[#E5D5B8]/92 md:mb-2 md:gap-3 md:text-[10px] md:tracking-[0.34em] ${
                  stop.align === 'center'
                    ? 'md:justify-center'
                    : stop.align === 'right'
                      ? 'md:flex-row-reverse md:justify-end'
                      : 'md:justify-start'
                }`}
              >
                <span className="h-px w-6 bg-[#BFA16A] md:w-8" />
                {stop.num} · {stop.english}
              </p>

              <h1 className="font-telugu text-[clamp(2.35rem,9.5vw,5rem)] font-normal leading-[1.06] tracking-[0.02em] text-[#FAF5EB]">
                {stop.telugu}
              </h1>

              {/* Clean interactive Telugu category pills */}
              {stop.tags && stop.tags.length > 0 && (
                <div
                  className={`mt-3 flex flex-wrap justify-center gap-1.5 md:mt-4 md:gap-2 ${
                    stop.align === 'center'
                      ? 'md:justify-center'
                      : stop.align === 'right'
                        ? 'md:justify-end'
                        : 'md:justify-start'
                  }`}
                >
                  {stop.tags.map((tag) => (
                    <Link
                      key={tag.te}
                      to={tag.to}
                      className="font-telugu border border-[#BFA16A]/55 bg-[#240711]/78 px-3 py-1 text-xs text-[#E5D5B8] backdrop-blur-[2px] transition-colors hover:border-[#BFA16A] hover:bg-[#BFA16A] hover:text-[#1C1412] md:px-3.5 md:text-sm"
                    >
                      {tag.te}
                    </Link>
                  ))}
                </div>
              )}

              <div
                className={`mt-5 flex justify-center md:mt-7 ${
                  stop.align === 'center'
                    ? 'md:justify-center'
                    : stop.align === 'right'
                      ? 'md:justify-end'
                      : 'md:justify-start'
                }`}
              >
                <Magnetic strength={0.26}>
                  <Link
                    to={stop.cta.to}
                    data-cursor="OPEN"
                    className="zari-sweep font-telugu inline-flex items-center gap-2 border border-[#BFA16A] bg-[#BFA16A] px-6 py-2.5 text-sm font-normal tracking-[0.04em] text-[#1C1412] shadow-2xl transition-colors hover:bg-[#E5D5B8] md:gap-2.5 md:px-7 md:py-3 md:text-base"
                  >
                    {stop.cta.label} <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Bottom Minimal Progress Bar */}
          <div className="pointer-events-auto mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-t border-[#BFA16A]/20 pt-3 md:border-t-0 md:pt-0">
            <div className="flex items-center gap-3 font-sans-ui text-[9px] uppercase tracking-[0.3em] text-[#E5D5B8]/88">
              <span>{stop.num} / 0{STOPS.length}</span>
              <span className="block h-[2px] w-24 overflow-hidden bg-[#FAF5EB]/22 sm:w-36">
                <span
                  className="block h-full origin-left bg-[#BFA16A]"
                  style={{ transform: `scaleX(${Math.max(0.04, progressUI)})` }}
                />
              </span>
            </div>

            <Link
              to="/explore"
              className="font-telugu text-xs text-[#E5D5B8]/92 transition-colors hover:text-[#FAF5EB] sm:text-sm"
            >
              అన్ని చీరలు →
            </Link>
          </div>
        </div>

        {/* Right Vertical Chapter Rail */}
        <nav
          aria-label="3D Palace Chapters"
          className={`fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-300 sm:right-7 md:flex ${
            progressUI >= 0.99 ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          {STOPS.map((s, idx) => {
            const active = idx === activeStop
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpTo(idx)}
                aria-label={s.telugu}
                className="group flex items-center gap-2.5"
              >
                <span
                  className={`font-telugu text-xs transition-opacity ${
                    active ? 'text-[#E5D5B8] opacity-100' : 'text-[#E5D5B8]/55 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {s.telugu}
                </span>
                <span
                  className={`block w-[3px] transition-all duration-300 ${
                    active ? 'h-8 bg-[#BFA16A]' : 'h-3 bg-[#FAF5EB]/30 group-hover:bg-[#E5D5B8]'
                  }`}
                />
              </button>
            )
          })}
        </nav>
      </div>
    </main>
  )
}
