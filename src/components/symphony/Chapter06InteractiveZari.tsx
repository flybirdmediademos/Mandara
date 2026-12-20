import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, Waves } from 'lucide-react'
import { TEXTURE_SWATCHES } from '../../data/mandaraData'
import { RevealMask } from '../motion/RevealText'
import { SilkRippleOverlay } from '../motion/SilkRippleOverlay'
import { isTouchDevice } from '../../lib/utils'

export const Chapter06InteractiveZari: React.FC = () => {
  const [selected, setSelected] = useState(TEXTURE_SWATCHES[0])
  const [lens, setLens] = useState({ x: 50, y: 50, px: 0.5, py: 0.5, active: false })
  const [rippleOn, setRippleOn] = useState(true)
  const frameRef = useRef<HTMLDivElement | null>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current || isTouchDevice()) return
    const rect = frameRef.current.getBoundingClientRect()
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    setLens({ x: px * 100, y: py * 100, px, py, active: true })
  }

  return (
    <section
      aria-label="The Interactive Zari Experience"
      className="relative overflow-hidden bg-[#1C1412]/78 py-24 text-[#FAF5EB] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-sans-ui mb-3 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#BFA16A]">
              <span className="h-px w-8 bg-[#BFA16A]" />
              Chapter 06 · Zari Study
            </p>
            <RevealMask>
              <h2 className="font-editorial text-4xl font-normal leading-tight sm:text-6xl">
                The Interactive <span className="font-display italic text-[#E5D5B8]">Zari Experience.</span>
              </h2>
            </RevealMask>
            <p className="mt-5 font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/82">
              Glide your cursor across authentic unedited Mandara photographs to inspect the real
              weave, border motifs, and natural sheen through the antique-gold magnifying loupe.
            </p>

            <div className="mt-8 space-y-2.5">
              {TEXTURE_SWATCHES.map((sw) => {
                const isActive = sw.id === selected.id
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => setSelected(sw)}
                    className={`flex w-full items-center justify-between border px-4 py-3 text-left transition-all ${
                      isActive
                        ? 'border-[#BFA16A] bg-[#390D1C] text-[#FAF5EB]'
                        : 'border-[#BFA16A]/28 bg-[#241A18] text-[#E5D5B8]/85 hover:border-[#BFA16A]/70'
                    }`}
                  >
                    <div>
                      <p className="font-display text-lg">{sw.label}</p>
                      <p className="font-sans-ui text-[9px] uppercase tracking-[0.22em] text-[#BFA16A]">
                        {sw.fabric}
                      </p>
                    </div>
                    <img
                      src={sw.image}
                      alt=""
                      className="h-10 w-10 border border-[#BFA16A]/45 object-cover"
                    />
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setRippleOn((r) => !r)}
                className="inline-flex items-center gap-2 border border-[#BFA16A]/55 px-4 py-2 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#E5D5B8] hover:bg-[#BFA16A]/15"
              >
                <Waves className="h-3.5 w-3.5 text-[#BFA16A]" />
                {rippleOn ? 'Pause Silk Ripple' : 'Enable Silk Ripple'}
              </button>
              <Link
                to={`/products/${selected.slug}`}
                className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#BFA16A]"
              >
                Open Product Page <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#BFA16A]/45 bg-[#2A1F1C] p-3 sm:p-4">
              <div
                ref={frameRef}
                onMouseMove={handleMove}
                onMouseEnter={() => setLens((p) => ({ ...p, active: true }))}
                onMouseLeave={() => setLens((p) => ({ ...p, active: false }))}
                data-cursor="ZARI LOUPE"
                className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#1C1412] sm:aspect-[5/4.6]"
              >
                <img
                  src={selected.image}
                  alt={selected.label}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out"
                  style={{
                    transform: lens.active
                      ? `perspective(1200px) rotateX(${(0.5 - lens.py) * 4}deg) rotateY(${(lens.px - 0.5) * 4}deg) scale(1.03)`
                      : 'scale(1)',
                  }}
                />

                {rippleOn && (
                  <SilkRippleOverlay active={lens.active} pointerX={lens.px} pointerY={lens.py} />
                )}

                {lens.active && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute hidden h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#E5D5B8] shadow-[0_14px_40px_rgba(0,0,0,0.55)] md:block"
                    style={{
                      left: `${lens.x}%`,
                      top: `${lens.y}%`,
                      backgroundImage: `url(${selected.image})`,
                      backgroundRepeat: 'no-repeat',
                      backgroundSize: '275% auto',
                      backgroundPosition: `${lens.x}% ${lens.y}%`,
                    }}
                  />
                )}

                <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 bg-[#390D1C]/88 px-3.5 py-2 font-sans-ui text-[9px] uppercase tracking-[0.26em] text-[#E5D5B8] backdrop-blur-sm">
                  <Search className="h-3 w-3 text-[#BFA16A]" />
                  Hover to inspect authentic weave
                </div>
              </div>
              <div className="flex flex-col justify-between gap-2 px-2 pb-1 pt-4 sm:flex-row sm:items-center">
                <p className="font-display text-xl text-[#E5D5B8]">{selected.label}</p>
                <p className="font-sans-ui text-xs text-[#FAF5EB]/65">{selected.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
