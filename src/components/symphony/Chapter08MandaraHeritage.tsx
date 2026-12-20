import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Award, RotateCcw, ShieldCheck, Star, Truck } from 'lucide-react'
import { BRAND, PROMISE_PILLARS, SOCIAL_GALLERY, TESTIMONIALS } from '../../data/mandaraData'
import { MandalaOrnament, SilkDivider } from '../motion/OrnamentalSVGs'
import { BlurReveal, RevealMask } from '../motion/RevealText'
import { Tilt3D } from '../motion/Tilt3D'

const ICONS = [Award, ShieldCheck, Truck, RotateCcw]

export const Chapter08MandaraHeritage: React.FC = () => {
  return (
    <>
      <section
        aria-label="The Mandara Heritage"
        className="relative overflow-hidden bg-[#FAF5EB]/90 py-24 text-[#1C1412] sm:py-32"
      >
        <MandalaOrnament className="animate-slow-spin pointer-events-none absolute -left-48 top-1/2 h-[540px] w-[540px] -translate-y-1/2 text-[#BFA16A]/18" />

        <div className="relative z-10 mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          <div className="lg:col-span-5">
            <Tilt3D intensity={6} className="mx-auto max-w-[420px]">
            <div className="arch-frame-double overflow-hidden border border-[#BFA16A]/50 bg-[#F2EADD]">
              <img
                src={BRAND.aboutHero}
                alt="Handloom artisan at the Mandara loom"
                loading="lazy"
                className="arch-frame aspect-[3/4] w-full object-cover object-center"
              />
            </div>
            </Tilt3D>
          </div>

          <div className="lg:col-span-7">
            <p className="font-sans-ui mb-3 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#581C2D]">
              <span className="h-px w-8 bg-[#BFA16A]" />
              Chapter 08 · The Mandara Heritage
            </p>
            <RevealMask>
              <h2 className="font-editorial text-4xl font-normal leading-tight text-[#390D1C] sm:text-6xl">
                A quiet ode to <span className="font-display italic text-[#581C2D]">handwoven heritage.</span>
              </h2>
            </RevealMask>
            <BlurReveal delay={0.1}>
              <p className="mt-6 max-w-2xl font-sans-ui text-base font-light leading-relaxed text-[#1C1412]/78">
                {BRAND.storyVerbatim}
              </p>
            </BlurReveal>
            <p className="mt-4 font-display text-2xl font-light italic text-[#581C2D]">
              “Every Mandara drape carries 18 days of prayers, patience, and living art.”
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#BFA16A]/30 py-7 sm:grid-cols-3">
              <div>
                <p className="font-editorial text-4xl text-[#390D1C]">150+</p>
                <p className="font-sans-ui mt-1 text-[10px] uppercase tracking-[0.22em] text-[#581C2D]">
                  Master Weavers
                </p>
              </div>
              <div>
                <p className="font-editorial text-4xl text-[#390D1C]">22K</p>
                <p className="font-sans-ui mt-1 text-[10px] uppercase tracking-[0.22em] text-[#581C2D]">
                  Gold-Dipped Zari
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-editorial text-4xl text-[#390D1C]">100%</p>
                <p className="font-sans-ui mt-1 text-[10px] uppercase tracking-[0.22em] text-[#581C2D]">
                  Silk Mark Certified
                </p>
              </div>
            </div>

            <Link
              to="/about"
              className="zari-sweep mt-9 inline-flex items-center gap-3 border border-[#390D1C] px-8 py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#390D1C] transition-colors hover:bg-[#390D1C] hover:text-[#FAF5EB]"
            >
              Read Our Story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promise Pillars */}
      <section className="border-y border-[#BFA16A]/30 bg-[#F2EADD] py-20">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISE_PILLARS.map((pillar, idx) => {
              const Icon = ICONS[idx]
              return (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className="border-t border-[#BFA16A]/60 pt-6"
                >
                  <div className="flex items-center justify-between text-[#BFA16A]">
                    <span className="font-editorial text-lg">{pillar.number}</span>
                    <Icon className="h-5 w-5" strokeWidth={1.3} />
                  </div>
                  <h3 className="font-editorial mt-3 text-2xl text-[#390D1C]">{pillar.title}</h3>
                  <p className="mt-2 font-sans-ui text-sm font-light text-[#1C1412]/72">
                    {pillar.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Patron Testimonials */}
      <section className="bg-[#FAF5EB] py-24 sm:py-28">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="text-center">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#581C2D]">
              From Our Patrons
            </p>
            <h2 className="font-editorial mt-2 text-4xl font-normal text-[#390D1C] sm:text-5xl">
              Stories <span className="font-display italic text-[#581C2D]">in silk.</span>
            </h2>
          </div>
          <SilkDivider className="mx-auto my-10 max-w-md" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.blockquote
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="flex flex-col justify-between border border-[#BFA16A]/40 bg-[#F2EADD]/55 p-8"
              >
                <div>
                  <div className="mb-4 flex gap-1 text-[#BFA16A]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={1} />
                    ))}
                  </div>
                  <p className="font-display text-2xl font-light italic leading-relaxed text-[#390D1C]">
                    “{t.quote}”
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#BFA16A]/25 pt-4">
                  <p className="font-sans-ui text-xs font-medium uppercase tracking-[0.2em] text-[#390D1C]">
                    {t.name} · {t.city}
                  </p>
                  <p className="font-sans-ui mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#581C2D]">
                    {t.occasion}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Draped by You */}
      <section className="bg-[#F2EADD] py-20">
        <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#581C2D]">
                {BRAND.instagramHandle}
              </p>
              <h2 className="font-editorial mt-1 text-3xl text-[#390D1C] sm:text-5xl">
                Draped <span className="font-display italic text-[#581C2D]">by you.</span>
              </h2>
            </div>
            <Link to="/explore" className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#390D1C]">
              Explore Archive →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SOCIAL_GALLERY.map((tile) => (
              <Link
                key={tile.label}
                to={tile.to}
                data-cursor="VIEW"
                className="group relative aspect-[3/4] overflow-hidden border border-[#BFA16A]/35 bg-[#390D1C]"
              >
                <img
                  src={tile.image}
                  alt={tile.label}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#390D1C]/80 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="font-sans-ui text-[9px] uppercase tracking-[0.24em] text-[#E5D5B8]">
                    {tile.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
