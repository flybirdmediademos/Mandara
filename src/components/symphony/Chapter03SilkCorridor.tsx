import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { COLLECTIONS } from '../../data/mandaraData'
import { RevealMask } from '../motion/RevealText'
import { prefersReducedMotion } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

export const Chapter03SilkCorridor: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const mobileRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()
    if (!sectionRef.current || !trackRef.current || prefersReducedMotion()) return

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current!
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => setProgress(self.progress),
        },
      })
    })
    return () => mm.revert()
  }, [])

  const scrollMobile = (dir: -1 | 1) => {
    mobileRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      aria-label="The Infinite Silk Corridor"
      className="relative overflow-hidden bg-[#FAF5EB]/90 py-20 text-[#1C1412] lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-14"
    >
      <div className="mx-auto flex w-full max-w-[1480px] flex-col justify-between gap-6 px-6 sm:px-10 md:flex-row md:items-end lg:px-14">
        <div>
          <p className="font-sans-ui mb-2 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#581C2D]">
            <span className="h-px w-8 bg-[#BFA16A]" />
            Chapter 03 · Horizontal Exhibition
          </p>
          <RevealMask>
            <h2 className="font-editorial text-4xl font-normal leading-tight text-[#390D1C] sm:text-6xl">
              The Infinite <span className="font-display italic text-[#581C2D]">Silk Corridor.</span>
            </h2>
          </RevealMask>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3 lg:flex">
            <span className="font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#390D1C]/60">
              Corridor Progress
            </span>
            <div className="h-[2px] w-36 bg-[#390D1C]/15">
              <div
                className="h-full origin-left bg-[#BFA16A]"
                style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
              />
            </div>
          </div>
          <div className="flex gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => scrollMobile(-1)}
              aria-label="Previous corridor piece"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BFA16A] text-[#390D1C]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobile(1)}
              aria-label="Next corridor piece"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BFA16A] text-[#390D1C]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Horizontal Track */}
      <div className="mt-12 hidden lg:block">
        <div
          ref={trackRef}
          className="flex items-center gap-14 pl-14 pr-28 will-change-transform"
        >
          {COLLECTIONS.map((col, idx) => (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              data-cursor="CORRIDOR"
              className="group relative flex shrink-0 items-center gap-8"
            >
              <span className="font-editorial editorial-outline-burgundy select-none text-[130px] leading-none">
                0{idx + 1}
              </span>
              <div className="relative -ml-14 w-[390px] overflow-hidden border border-[#BFA16A]/45 bg-[#F2EADD] p-3 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:scale-[1.03]">
                <div className="aspect-[4/4.6] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-1000 group-hover:scale-108"
                  />
                </div>
                <div className="flex items-end justify-between px-1 pb-1 pt-4">
                  <div>
                    <p className="font-sans-ui text-[9px] uppercase tracking-[0.28em] text-[#581C2D]">
                      {col.weaveCountLabel}
                    </p>
                    <h3 className="font-editorial mt-0.5 text-2xl text-[#390D1C]">
                      {col.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#BFA16A] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile Swipe Corridor */}
      <div
        ref={mobileRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:px-10 lg:hidden"
      >
        {COLLECTIONS.map((col, idx) => (
          <Link
            key={col.slug}
            to={`/collections/${col.slug}`}
            className="w-[80vw] max-w-[330px] shrink-0 snap-center border border-[#BFA16A]/40 bg-[#F2EADD] p-2.5"
          >
            <div className="relative aspect-[4/4.7] overflow-hidden">
              <img src={col.image} alt={col.name} loading="lazy" className="h-full w-full object-cover object-top" />
              <span className="font-editorial absolute left-3 top-2 text-3xl text-[#FAF5EB] drop-shadow">
                0{idx + 1}
              </span>
            </div>
            <div className="flex items-center justify-between px-1 pb-1 pt-3">
              <div>
                <p className="font-sans-ui text-[9px] uppercase tracking-[0.24em] text-[#581C2D]">
                  {col.weaveCountLabel}
                </p>
                <h3 className="font-editorial text-xl text-[#390D1C]">{col.name}</h3>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#BFA16A]" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
