import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

/**
 * Interactive 3D presentation of the sculpted silk-saree "MANDARA" wordmark —
 * seven folded and pleated Kanchipuram silk sarees forming every letter,
 * blended seamlessly into the deep burgundy footer with subtle 3D mouse tilt
 * and warm studio specular sheen.
 */
export const MandaraSaree3DWordmark: React.FC = () => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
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
      className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center py-2"
      style={{ perspective: '1400px' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full overflow-hidden"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? 14 : 0}px)`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.16s ease-out'
            : 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
          // Soft edge feathering so the velvet background dissolves seamlessly into the Footer
          WebkitMaskImage:
            'radial-gradient(ellipse 96% 88% at 50% 50%, #000 70%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 96% 88% at 50% 50%, #000 70%, transparent 100%)',
        }}
      >
        <div className="relative aspect-[16/5.6] w-full overflow-hidden">
          <img
            src="/images/brand/mandara-silk-wordmark.jpg"
            alt="MANDARA spelled out using seven folded South Indian Kanchipuram silk sarees with gold zari borders"
            loading="lazy"
            className="h-full w-full scale-[1.06] object-cover object-[50%_50%]"
          />

          {/* Subtle warm golden studio light sweep reacting to cursor */}
          {tilt.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(242,216,155,0.22), transparent 72%)`,
              }}
            />
          )}
        </div>
      </motion.div>

      <p className="font-sans-ui mt-4 text-[10px] font-medium uppercase tracking-[0.42em] text-[#D8B979]">
        The Timeless Silk Symphony · Kanchipuram
      </p>
    </div>
  )
}
