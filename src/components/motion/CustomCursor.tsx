import React, { useEffect, useRef, useState } from 'react'
import { isTouchDevice, prefersReducedMotion } from '../../lib/utils'

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const trailRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<string>('')
  const [variant, setVariant] = useState<'default' | 'link' | 'label'>('default')
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return
    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let trailX = -100
    let trailY = -100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) return
      const labeledEl = target.closest('[data-cursor]') as HTMLElement | null
      if (labeledEl) {
        const text = labeledEl.getAttribute('data-cursor') || ''
        if (text) {
          setLabel(text)
          setVariant('label')
          return
        }
      }
      const interactive = target.closest('a, button, [role="button"], input, select, textarea')
      if (interactive) {
        setLabel('')
        setVariant('link')
      } else {
        setLabel('')
        setVariant('default')
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16
      ringY += (mouseY - ringY) * 0.16
      trailX += (mouseX - trailX) * 0.08
      trailY += (mouseY - trailY) * 0.08

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    rafId = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      {/* Subtle golden trailing aura */}
      <div
        ref={trailRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[190] rounded-full transition-opacity duration-300"
        style={{
          width: 44,
          height: 44,
          opacity: visible ? 0.25 : 0,
          background:
            'radial-gradient(circle, rgba(197,160,89,0.55) 0%, rgba(197,160,89,0) 72%)',
        }}
      />
      {/* Main ring / indicator */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[195] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-300 ease-out"
        style={{
          width: variant === 'label' ? 86 : variant === 'link' ? 50 : 32,
          height: variant === 'label' ? 86 : variant === 'link' ? 50 : 32,
          opacity: visible ? 1 : 0,
          borderColor: variant === 'default' ? 'rgba(197,160,89,0.72)' : '#C5A059',
          backgroundColor:
            variant === 'label'
              ? 'rgba(66,13,27,0.88)'
              : variant === 'link'
                ? 'rgba(197,160,89,0.12)'
                : 'transparent',
          backdropFilter: variant === 'label' ? 'blur(4px)' : 'none',
        }}
      >
        {variant === 'label' && (
          <span className="font-sans-ui text-[9px] font-medium uppercase tracking-[0.22em] text-[#FAF5E9]">
            {label}
          </span>
        )}
      </div>
      {/* Center crisp dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[196] h-1.5 w-1.5 rounded-full bg-[#C5A059] transition-opacity duration-200"
        style={{
          opacity: visible && variant !== 'label' ? 1 : 0,
        }}
      />
    </>
  )
}
