import React from 'react'
import { Link } from 'react-router-dom'
import { BRAND } from '../data/mandaraData'
import { RevealMask, BlurReveal } from '../components/motion/RevealText'
import { MandalaOrnament, SilkDivider } from '../components/motion/OrnamentalSVGs'

export const AboutPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#420D1B] py-20 text-[#FAF5E9] sm:py-28">
        <MandalaOrnament className="animate-slow-spin pointer-events-none absolute -right-44 top-1/2 h-[540px] w-[540px] -translate-y-1/2 text-[#C5A059]/12" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.36em] text-[#C5A059]">
            A Quiet Ode to Handwoven Heritage
          </p>
          <RevealMask>
            <h1 className="font-display mt-3 text-5xl font-light leading-tight sm:text-7xl">
              The House of <span className="italic text-[#E4D2AC]">Mandara.</span>
            </h1>
          </RevealMask>
          <p className="mt-5 max-w-2xl font-display text-2xl font-light italic text-[#E4D2AC]/90">
            “Every Mandara drape carries 18 days of prayers, patience, and living art.”
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-28">
        <div className="lg:col-span-5">
          <div className="arch-frame-double overflow-hidden border border-[#C5A059]/45 bg-[#F3ECDB]">
            <img
              src={BRAND.aboutHero}
              alt="Mandara weaving heritage"
              className="arch-frame aspect-[3/4] w-full object-cover object-center"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
            Our Story · Est. {BRAND.established}
          </p>
          <h2 className="font-display mt-3 text-4xl font-light text-[#420D1B] sm:text-5xl">
            Born from a shared love for <span className="italic text-[#A66B70]">tradition &amp; grace.</span>
          </h2>
          <BlurReveal>
            <p className="mt-6 max-w-2xl font-sans-ui text-base font-light leading-relaxed text-[#211613]/80">
              {BRAND.storyVerbatim}
            </p>
          </BlurReveal>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#C5A059]/30 pt-8 sm:grid-cols-4">
            {[
              { value: '150+', label: 'Master Weavers' },
              { value: '22K', label: 'Pure Gold-Plated Zari' },
              { value: '100%', label: 'Silk Mark Certified' },
              { value: 'Ethical', label: '& Sustainable Craft' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-[#420D1B]">{stat.value}</p>
                <p className="font-sans-ui mt-1 text-[10px] uppercase tracking-[0.18em] text-[#A66B70]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SilkDivider className="mx-auto max-w-4xl px-6" />

      {/* Authentic Anchored Sections */}
      <section className="mx-auto max-w-[1440px] space-y-20 px-6 py-20 sm:px-10 lg:px-14">
        <div id="the-weavers" className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">01</p>
            <h3 className="font-display mt-2 text-4xl font-light text-[#420D1B]">The Weavers</h3>
          </div>
          <p className="font-sans-ui text-base font-light leading-relaxed text-[#211613]/75 md:col-span-8">
            We partner with over 150 master weavers across South India&apos;s historic clusters —
            Kanchipuram, Uppada, and Gadwal — celebrating dignified livelihoods and generational
            skill carried gracefully through every shuttle pass.
          </p>
        </div>

        <div id="craftsmanship" className="grid grid-cols-1 gap-8 border-t border-[#C5A059]/25 pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">02</p>
            <h3 className="font-display mt-2 text-4xl font-light text-[#420D1B]">Craftsmanship</h3>
          </div>
          <p className="font-sans-ui text-base font-light leading-relaxed text-[#211613]/75 md:col-span-8">
            From pure mulberry silk strands and tested zari (real silver dipped in 22K gold) to
            crisp temple borders and balanced hand-finished edges, every saree is inspected carefully
            so it endures as a treasured family heirloom.
          </p>
        </div>

        <div id="journal" className="grid grid-cols-1 gap-8 border-t border-[#C5A059]/25 pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">03</p>
            <h3 className="font-display mt-2 text-4xl font-light text-[#420D1B]">Journal</h3>
          </div>
          <p className="font-sans-ui text-base font-light leading-relaxed text-[#211613]/75 md:col-span-8">
            Our seasonal lookbooks and weave essays are shared twice a month through The Mandara
            Letter — highlighting regional weaving traditions, festival edits, and care wisdom.
          </p>
        </div>

        <div id="press" className="grid grid-cols-1 gap-8 border-t border-[#C5A059]/25 pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">04</p>
            <h3 className="font-display mt-2 text-4xl font-light text-[#420D1B]">Press &amp; Inquiries</h3>
          </div>
          <p className="font-sans-ui text-base font-light leading-relaxed text-[#211613]/75 md:col-span-8">
            For editorial features, styling collaborations, or bridal trousseau press requests, reach
            our Kanchipuram studio at{' '}
            <a href={BRAND.emailHref} className="text-[#420D1B] underline decoration-[#C5A059]">
              {BRAND.email}
            </a>
            .
          </p>
        </div>

        <div id="careers" className="grid grid-cols-1 gap-8 border-t border-[#C5A059]/25 pt-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">05</p>
            <h3 className="font-display mt-2 text-4xl font-light text-[#420D1B]">Careers</h3>
          </div>
          <div className="md:col-span-8">
            <p className="font-sans-ui text-base font-light leading-relaxed text-[#211613]/75">
              We are always delighted to meet storytellers, textile lovers, and detail-obsessed
              craft advocates. Write to us at{' '}
              <a href={BRAND.emailHref} className="text-[#420D1B] underline decoration-[#C5A059]">
                {BRAND.email}
              </a>
              .
            </p>
            <Link
              to="/explore"
              className="zari-sweep mt-8 inline-block bg-[#420D1B] px-8 py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9]"
            >
              Explore Our Weaves
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
