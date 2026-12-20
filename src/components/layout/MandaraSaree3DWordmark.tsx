import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

/**
 * Interactive 3D Museum Plaque showcasing the user's sculpted "mandara"
 * silk saree artwork in the Footer — featuring:
 * - True multi-layer 3D perspective frame (floating antique-gold back rail + depth shadow)
 * - Continuous gentle ambient 3D sway & float animation
 * - Responsive cursor-tracked 3D tilt + golden specular spotlight
 * - Periodic diagonal silk-zari light sweep across the letters
 */
export const MandaraSaree3DWordmark: React.FC = () => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice() || prefersReducedMotion()) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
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
      className="relative mx-auto flex w-full max-w-[1160px] flex-col items-center justify-center px-2 py-4"
      style={{ perspective: '1500px' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 16, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className={`relative w-full ${tilt.active ? '' : 'animate-3d-float'}`}
          style={{
            transformStyle: 'preserve-3d',
            transform: tilt.active
              ? `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(18px) scale(1.015)`
              : undefined,
            transition: tilt.active
              ? 'transform 0.14s ease-out'
              : 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Floating Back Antique-Gold Architectural Depth Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 border border-[#D8B979]/55 sm:-inset-3.5"
            style={{
              transform: 'translateZ(-22px)',
              boxShadow: '0 36px 85px rgba(0, 0, 0, 0.65)',
            }}
          />

          {/* Secondary subtle bronze recessed edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 border border-[#BFA16A]/35 sm:-inset-1.5"
            style={{
              transform: 'translateZ(-10px)',
            }}
          />

          {/* Main Framed 3D Artwork Card */}
          <div
            className="relative overflow-hidden border-2 border-[#E5C682] bg-[#EFE3D2] shadow-[0_28px_70px_rgba(0,0,0,0.58)]"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src="/images/brand/mandara-3d-artwork.jpg"
              alt="Mandara sculpted in 3D from crimson, gold, and emerald Kanchipuram silk sarees with lotus emblem"
              loading="lazy"
              className="block h-auto w-full object-cover"
            />

            {/* Periodic diagonal warm golden silk light sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="animate-light-sweep absolute inset-y-0 left-0 w-1/3"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,244,214,0.32) 50%, transparent 100%)',
                }}
              />
            </div>

            {/* Interactive mouse-follow warm spotlight sheen */}
            {tilt.active && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(255,245,220,0.6), transparent 72%)`,
                }}
              />
            )}

            {/* Delicate inner hairline frame */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 border border-[#BFA16A]/45 sm:inset-3"
            />
          </div>
        </div>
      </motion.div>

      <p className="font-sans-ui mt-7 text-[10px] font-medium uppercase tracking-[0.42em] text-[#D8B979]">
        The Timeless Silk Symphony · Kanchipuram
      </p>
    </div>
  )
}
