import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

/**
 * Seamless floating 3D presentation of the sculpted silk-saree "mandara" artwork:
 * - Zero borders, zero frames, zero cream box — blends invisibly into the #2E0916 Footer!
 * - Continuous gentle ambient 3D sway & float
 * - Responsive cursor-tracked 3D perspective tilt + subtle specular sheen
 * - Clean scroll-triggered 3D rise entrance
 */
export const MandaraSaree3DWordmark: React.FC = () => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const onLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })
  }

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto flex w-full max-w-[1260px] flex-col items-center justify-center py-2"
      style={{ perspective: '1400px' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 36, rotateX: 18, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className={`relative w-full overflow-hidden ${tilt.active ? '' : 'animate-3d-float'}`}
          style={{
            transformStyle: 'preserve-3d',
            transform: tilt.active
              ? `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(20px) scale(1.02)`
              : undefined,
            transition: tilt.active
              ? 'transform 0.14s ease-out'
              : 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
            // Smooth seamless radial feathering so zero rectangular edge can ever appear!
            WebkitMaskImage:
              'radial-gradient(ellipse 94% 82% at 50% 52%, #000 58%, transparent 99%)',
            maskImage:
              'radial-gradient(ellipse 94% 82% at 50% 52%, #000 58%, transparent 99%)',
          }}
        >
          <div className="relative aspect-[16/6.6] w-full overflow-hidden">
            <img
              src="/images/brand/mandara-3d-artwork.jpg"
              alt="Mandara sculpted in 3D from crimson, gold, and emerald Kanchipuram silk sarees"
              loading="lazy"
              className="h-full w-full scale-[1.04] object-cover object-[50%_56%]"
            />

            {/* Gentle cursor-follow warm gold sheen over the sculpted silk */}
            {tilt.active && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(255,238,195,0.22), transparent 72%)`,
                }}
              />
            )}
          </div>
        </div>
      </motion.div>

      <p className="font-sans-ui mt-3 text-[10px] font-medium uppercase tracking-[0.42em] text-[#D8B979]">
        The Timeless Silk Symphony · Kanchipuram
      </p>
    </div>
  )
}
