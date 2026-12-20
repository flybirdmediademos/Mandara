import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { RevealMask } from '../motion/RevealText'
import { Tilt3D } from '../motion/Tilt3D'

const EDITS = [
  {
    id: 'deepam',
    label: '01 · DEEPAM EDIT',
    title: 'A festival, woven in gold.',
    copy: 'Our Deepam collection celebrates the lamps, the flowers, and the folded pallu of a South Indian celebration. Wear it for weddings, Diwali, or a quiet evening at the temple.',
    image: '/images/collections/festival.jpg',
    inset: '/images/products/product-4.jpg',
    to: '/collections/festival',
    cta: 'Shop the Festival Edit',
  },
  {
    id: 'muhurtham',
    label: '02 · MUHURTHAM COUTURE',
    title: 'Bridal red, kissed by 22K zari.',
    copy: 'Handwoven bridal Kanchipuram silks paired with pure silver zari dipped in 22K gold — crafted to honour the sacred hour and remain in the family for generations.',
    image: '/images/collections/bridal.jpg',
    inset: '/images/products/product-1.jpg',
    to: '/collections/bridal',
    cta: 'Explore Bridal Couture',
  },
  {
    id: 'handloom',
    label: '03 · SLOW HANDLOOM',
    title: 'Soft handloom, slow mornings.',
    copy: 'Uppada, Gadwal, Mangalagiri, Pochampally, and Chettinad weaves chosen for quiet elegance, breathability, and honest craftsmanship.',
    image: '/images/collections/handloom.jpg',
    inset: '/images/uploads/turquoise-1.jpg',
    to: '/collections/handloom',
    cta: 'Explore Handloom Weaves',
  },
]

export const Chapter07RoyalEdit: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0)
  const edit = EDITS[activeIdx]

  return (
    <section
      aria-label="The Royal Edit"
      className="relative overflow-hidden bg-[#390D1C]/78 py-24 text-[#FAF5EB] sm:py-32"
    >
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
        {/* Left Sticky Editorial Column */}
        <div className="lg:col-span-6">
          <p className="font-sans-ui mb-3 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#BFA16A]">
            <span className="h-px w-8 bg-[#BFA16A]" />
            Chapter 07 · The Royal Edit
          </p>
          <RevealMask>
            <h2 className="font-editorial text-4xl font-normal leading-tight sm:text-6xl">
              Curated <span className="font-display italic text-[#E5D5B8]">Campaigns.</span>
            </h2>
          </RevealMask>

          {/* Interactive Campaign Selector */}
          <div className="mt-10 divide-y divide-[#BFA16A]/25 border-y border-[#BFA16A]/25">
            {EDITS.map((item, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="block w-full py-6 text-left transition-opacity"
                >
                  <p
                    className={`font-sans-ui text-[10px] uppercase tracking-[0.3em] ${
                      isActive ? 'text-[#BFA16A]' : 'text-[#E5D5B8]/45'
                    }`}
                  >
                    {item.label}
                  </p>
                  <h3
                    className={`font-editorial mt-1.5 text-2xl transition-colors sm:text-4xl ${
                      isActive ? 'text-[#FAF5EB]' : 'text-[#FAF5EB]/45 hover:text-[#FAF5EB]/75'
                    }`}
                  >
                    {item.title}
                  </h3>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.45 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 max-w-lg font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/82">
                        {item.copy}
                      </p>
                      <Link
                        to={item.to}
                        className="gold-link mt-5 font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#BFA16A] hover:text-[#FAF5EB]"
                      >
                        {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </motion.div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Overlapping Split Frame */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-[520px]">
            <Tilt3D intensity={6}>
            <div className="aspect-[3/3.8] overflow-hidden border border-[#BFA16A]/50 bg-[#240711]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={edit.id}
                  src={edit.image}
                  alt={edit.title}
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-top"
                />
              </AnimatePresence>
            </div>
            </Tilt3D>

            <div className="absolute -bottom-8 -left-6 hidden w-44 border border-[#BFA16A]/65 bg-[#240711] p-1.5 shadow-2xl sm:block lg:-left-12">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${edit.id}-inset`}
                  src={edit.inset}
                  alt=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
