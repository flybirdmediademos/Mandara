import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { COLLECTIONS } from '../../data/mandaraData'
import { RevealMask } from '../motion/RevealText'

export const Chapter02RoyalDoors: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string>(COLLECTIONS[0].slug)
  const activeCol = COLLECTIONS.find((c) => c.slug === activeSlug) || COLLECTIONS[0]

  return (
    <section
      aria-label="The Royal Collection Doors"
      className="relative overflow-hidden py-24 text-[#FAF5EB] transition-colors duration-1000 ease-out sm:py-28"
      style={{ backgroundColor: activeCol.accent === '#8D6E3C' ? 'rgba(59,40,22,0.82)' : activeCol.accent === '#A66B70' ? 'rgba(76,38,43,0.82)' : 'rgba(57,13,28,0.8)' }}
    >
      {/* Subtle architectural line pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #BFA16A 0, #BFA16A 1px, transparent 1px, transparent 120px)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-sans-ui mb-3 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#E5D5B8]">
              <span className="h-px w-8 bg-[#BFA16A]" />
              Chapter 02 · Architectural Discovery
            </p>
            <RevealMask>
              <h2 className="font-editorial text-4xl font-normal leading-[1.02] sm:text-6xl">
                The Royal Collection <span className="font-display italic text-[#E5D5B8]">Doors.</span>
              </h2>
            </RevealMask>
          </div>
          <p className="max-w-sm font-sans-ui text-sm font-light text-[#E5D5B8]/80">
            Step through six arched doorways — hover or tap any portal to unfold its world.
          </p>
        </div>

        {/* Desktop Interactive Expanding Royal Archway Doors */}
        <div className="hidden h-[560px] gap-3 lg:flex">
          {COLLECTIONS.map((col) => {
            const isOpen = col.slug === activeSlug
            return (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                onMouseEnter={() => setActiveSlug(col.slug)}
                onFocus={() => setActiveSlug(col.slug)}
                data-cursor="ENTER"
                className="arch-door group relative flex flex-col overflow-hidden border border-[#BFA16A]/45 bg-[#1C1412] transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ flex: isOpen ? 3.2 : 1 }}
              >
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className={`h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? 'scale-104' : 'scale-112 brightness-75'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isOpen
                      ? 'bg-gradient-to-t from-[#1C1412]/88 via-[#1C1412]/18 to-transparent opacity-100'
                      : 'bg-[#1C1412]/55 opacity-100'
                  }`}
                />

                {/* Animated Inner Gold Arch Outline */}
                <span
                  aria-hidden="true"
                  className={`arch-door pointer-events-none absolute inset-2 border transition-opacity duration-500 ${
                    isOpen ? 'border-[#BFA16A]/75 opacity-100' : 'border-[#BFA16A]/25 opacity-60'
                  }`}
                />

                {/* Closed Door Vertical Title */}
                {!isOpen && (
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
                    <span className="font-display mb-4 text-lg italic text-[#E5D5B8]">
                      {col.roman}
                    </span>
                    <span
                      className="font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#FAF5EB]/90"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {col.shortName}
                    </span>
                  </div>
                )}

                {/* Open Door Editorial Content */}
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: 0.14 }}
                    className="absolute inset-x-8 bottom-9 text-[#FAF5EB]"
                  >
                    <p className="font-sans-ui text-[9px] uppercase tracking-[0.34em] text-[#BFA16A]">
                      Portal {col.roman} · {col.weaveCountLabel}
                    </p>
                    <h3 className="font-editorial mt-1.5 text-4xl font-normal leading-tight">
                      {col.name}
                    </h3>
                    <p className="mt-2 max-w-md font-sans-ui text-sm font-light text-[#E5D5B8]/88">
                      {col.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 border-b border-[#BFA16A] pb-1 font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#E5D5B8]">
                      Enter Collection <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </motion.div>
                )}
              </Link>
            )
          })}
        </div>

        {/* Mobile / Tablet Swipeable Arched Doors */}
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:hidden">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              className="arch-door relative w-[76vw] max-w-[310px] shrink-0 snap-center overflow-hidden border border-[#BFA16A]/55 bg-[#1C1412]"
            >
              <div className="aspect-[3/4.2]">
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1412]/88 via-[#1C1412]/15 to-transparent" />
                <div className="absolute inset-x-5 bottom-7 text-[#FAF5EB]">
                  <p className="font-sans-ui text-[9px] uppercase tracking-[0.3em] text-[#BFA16A]">
                    {col.roman} · {col.weaveCountLabel}
                  </p>
                  <h3 className="font-editorial mt-1 text-3xl">{col.name}</h3>
                  <p className="mt-1 font-sans-ui text-xs text-[#E5D5B8]/85">{col.tagline}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
