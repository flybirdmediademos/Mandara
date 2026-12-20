import React, { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/utils'

interface GoldenParticlesProps {
  count?: number
  className?: string
  color?: string
}

export const GoldenParticles: React.FC<GoldenParticlesProps> = ({
  count = 36,
  className = '',
  color = '228, 210, 172',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion()) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let active = true

    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00012 - Math.random() * 0.00028,
      alpha: 0.18 + Math.random() * 0.45,
      twinkle: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }))

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      width = parent.clientWidth
      height = parent.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    const draw = () => {
      if (active && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height)
        for (const p of particles) {
          p.x += p.vx
          p.y += p.vy
          p.twinkle += p.speed
          if (p.y < -0.05) {
            p.y = 1.05
            p.x = Math.random()
          }
          if (p.x < -0.05) p.x = 1.05
          if (p.x > 1.05) p.x = -0.05

          const flicker = 0.55 + Math.sin(p.twinkle) * 0.45
          const a = p.alpha * flicker
          ctx.beginPath()
          ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${color}, ${a.toFixed(3)})`
          ctx.fill()
        }
      }
      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      observer.disconnect()
    }
  }, [count, color])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
