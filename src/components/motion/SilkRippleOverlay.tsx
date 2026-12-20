import React, { useEffect, useRef } from 'react'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

interface SilkRippleOverlayProps {
  active: boolean
  pointerX: number // 0..1
  pointerY: number // 0..1
}

/**
 * Lightweight procedural golden-light & silk ripple overlay.
 * Enhances authentic Mandara photographs without altering their actual colours,
 * weave patterns, or textures. Automatically pauses off-screen / on touch devices.
 */
export const SilkRippleOverlay: React.FC<SilkRippleOverlayProps> = ({
  active,
  pointerX,
  pointerY,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const targetRef = useRef({ x: 0.5, y: 0.5 })
  const ripplesRef = useRef<{ x: number; y: number; r: number; a: number }[]>([])

  useEffect(() => {
    targetRef.current = { x: pointerX, y: pointerY }
    if (active && !isTouchDevice() && !prefersReducedMotion()) {
      const last = ripplesRef.current[ripplesRef.current.length - 1]
      if (!last || Math.hypot(last.x - pointerX, last.y - pointerY) > 0.06) {
        ripplesRef.current.push({ x: pointerX, y: pointerY, r: 0.02, a: 0.28 })
        if (ripplesRef.current.length > 7) ripplesRef.current.shift()
      }
    }
  }, [pointerX, pointerY, active])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || isTouchDevice() || prefersReducedMotion()) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let t = 0
    let visible = true

    const resize = () => {
      const p = canvas.parentElement
      if (!p) return
      canvas.width = p.clientWidth
      canvas.height = p.clientHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const obs = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    obs.observe(canvas)

    const render = () => {
      if (visible && canvas.width > 0 && canvas.height > 0) {
        t += 0.016
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Flowing silk shimmer waves
        for (let i = 0; i < 3; i++) {
          const yCenter = ((i + 0.7) / 3.4) * canvas.height
          const grad = ctx.createLinearGradient(0, yCenter - 55, 0, yCenter + 55)
          grad.addColorStop(0, 'rgba(229, 213, 184, 0)')
          grad.addColorStop(0.5, 'rgba(229, 213, 184, 0.12)')
          grad.addColorStop(1, 'rgba(229, 213, 184, 0)')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.moveTo(0, canvas.height)
          for (let x = 0; x <= canvas.width; x += 26) {
            const wave =
              Math.sin(x * 0.008 + t + i * 1.6) * 22 +
              Math.cos(x * 0.004 - t * 0.8 + targetRef.current.x * 2.5) * 14
            ctx.lineTo(x, yCenter + wave)
          }
          ctx.lineTo(canvas.width, yCenter + 70)
          ctx.lineTo(0, yCenter + 70)
          ctx.closePath()
          ctx.fill()
        }

        // Expanding golden ripples on pointer drag
        for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
          const rp = ripplesRef.current[i]
          rp.r += 0.0045
          rp.a *= 0.96
          if (rp.a < 0.01) {
            ripplesRef.current.splice(i, 1)
            continue
          }
          ctx.beginPath()
          ctx.arc(rp.x * canvas.width, rp.y * canvas.height, rp.r * canvas.width, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(229, 213, 184, ${rp.a.toFixed(3)})`
          ctx.lineWidth = 1.1
          ctx.stroke()
        }
      }
      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      obs.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
    />
  )
}
