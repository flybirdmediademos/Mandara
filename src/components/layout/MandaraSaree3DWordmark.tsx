import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

interface SareeLetter {
  char: string
  image: string
  label: string
  to: string
  pos: string
  size: string
}

// Zoomed directly onto PURE SILK SAREE FABRIC & ZARI BORDERS (Zero faces, zero walls, zero mannequins!)
const LETTERS: SareeLetter[] = [
  {
    char: 'M',
    image: '/images/products/product-1.jpg',
    label: 'Rukmini Kanchipuram · Crimson Silk',
    to: '/collections/kanchipuram',
    pos: '54% 72%',
    size: '240%',
  },
  {
    char: 'A',
    image: '/images/products/product-4.jpg',
    label: 'Marakatha Green · Gold Zari',
    to: '/collections/festival',
    pos: '68% 52%',
    size: '240%',
  },
  {
    char: 'N',
    image: '/images/products/product-5.jpg',
    label: 'Manjal Mustard · Handloom Silk',
    to: '/collections/handloom',
    pos: '56% 52%',
    size: '220%',
  },
  {
    char: 'D',
    image: '/images/products/product-10.png',
    label: 'Mahalakshmi Korvai · Brocade Zari',
    to: '/collections/kanchipuram',
    pos: '56% 58%',
    size: '270%',
  },
  {
    char: 'A',
    image: '/images/products/product-2.jpg',
    label: 'Neelambari Silk · Royal Blue',
    to: '/products/neelambari-silk',
    pos: '48% 66%',
    size: '230%',
  },
  {
    char: 'R',
    image: '/images/products/product-6.jpg',
    label: 'Rose Whisper · Soft Silk',
    to: '/products/rose-whisper',
    pos: '52% 48%',
    size: '165%',
  },
  {
    char: 'A',
    image: '/images/products/product-12.png',
    label: 'Suvarna Muhurtham · Bridal Pallu',
    to: '/collections/bridal',
    pos: '74% 66%',
    size: '270%',
  },
]

// Stacked extrusion depths giving true cast-gold 3D thickness behind each silk saree letter
const EXTRUSION_LAYERS = [
  { z: -2, color: '#dfbf7c' },
  { z: -4, color: '#c49d56' },
  { z: -6, color: '#a8813e' },
  { z: -8, color: '#8a662b' },
  { z: -10, color: '#6b4d1f' },
  { z: -12, color: '#4d3514' },
]

export const MandaraSaree3DWordmark: React.FC = () => {
  const [tilt, setTilt] = useState({ rx: 8, ry: 0 })
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: 8 - py * 18, ry: px * 22 })
  }

  const onLeave = () => {
    setTilt({ rx: 8, ry: 0 })
    setHoveredIdx(null)
  }

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex w-full flex-col items-center justify-center py-4"
      style={{ perspective: '1200px' }}
    >
      <div
        className="flex flex-nowrap items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-4"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {LETTERS.map((item, idx) => {
          const isHovered = hoveredIdx === idx
          return (
            <motion.div
              key={`${item.char}-${idx}`}
              initial={{ opacity: 0, y: 44, rotateX: -35 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Link
                to={item.to}
                aria-label={`${item.char} — ${item.label}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                className="group relative block select-none"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isHovered ? 'translateZ(28px) scale(1.08)' : 'translateZ(0px) scale(1)',
                  transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {/* Soft floor shadow underneath the 3D letter */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none font-display absolute inset-0 text-[clamp(2.55rem,11.8vw,11.5rem)] font-bold leading-[0.88] text-black/45 blur-[8px]"
                  style={{
                    transform: 'translate3d(4px, 14px, -22px)',
                  }}
                >
                  {item.char}
                </span>

                {/* Real Cast-Gold 3D Extruded Depth Layers */}
                {EXTRUSION_LAYERS.map((layer) => (
                  <span
                    key={layer.z}
                    aria-hidden="true"
                    className="pointer-events-none font-display absolute inset-0 text-[clamp(2.55rem,11.8vw,11.5rem)] font-bold leading-[0.88]"
                    style={{
                      color: layer.color,
                      transform: `translateZ(${layer.z}px) translate(${-layer.z * 0.28}px, ${-layer.z * 0.36}px)`,
                    }}
                  >
                    {item.char}
                  </span>
                ))}

                {/* Front Face — Pure Jewel-Toned Mandara Silk Saree & Gold Zari Fabric! */}
                <span
                  className="relative block font-display text-[clamp(2.55rem,11.8vw,11.5rem)] font-bold leading-[0.88]"
                  style={{
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: item.size,
                    backgroundPosition: item.pos,
                    backgroundRepeat: 'no-repeat',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                    WebkitTextStroke: '1.5px #e8c984',
                    filter: isHovered
                      ? 'brightness(1.18) saturate(1.25)'
                      : 'brightness(1.08) saturate(1.16)',
                    transition: 'filter 0.35s ease',
                  }}
                >
                  {item.char}
                </span>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Crisp caption naming the hovered silk saree */}
      <div className="mt-6 flex h-5 items-center justify-center">
        <p className="font-sans-ui text-[10px] font-medium uppercase tracking-[0.38em] text-[#F0D9A3] transition-opacity duration-300">
          {hoveredIdx !== null
            ? `${LETTERS[hoveredIdx].char} · ${LETTERS[hoveredIdx].label}`
            : 'The Timeless Silk Symphony · Kanchipuram'}
        </p>
      </div>
    </div>
  )
}
