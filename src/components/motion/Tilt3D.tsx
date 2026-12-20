import React, { useRef, useState } from 'react'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

interface Tilt3DProps {
  children: React.ReactNode
  intensity?: number
  glare?: boolean
  className?: string
}

/**
 * Clean GPU-accelerated 3D perspective card wrapper with optional warm gold light glare.
 * Automatically flattens gracefully on touch devices and prefers-reduced-motion.
 */
export const Tilt3D: React.FC<Tilt3DProps> = ({
  children,
  intensity = 7,
  glare = true,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || isTouchDevice() || prefersReducedMotion()) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setState({
      rx: (0.5 - py) * intensity * 2,
      ry: (px - 0.5) * intensity * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    })
  }

  const onLeave = () => setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative will-change-transform ${className}`}
      style={{
        transform: state.active
          ? `perspective(1100px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translateZ(10px)`
          : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
        transformStyle: 'preserve-3d',
        transition: state.active
          ? 'transform 0.14s ease-out'
          : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {children}
      {glare && state.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 280px at ${state.gx}% ${state.gy}%, rgba(229,213,184,0.22), transparent 70%)`,
          }}
        />
      )}
    </div>
  )
}
