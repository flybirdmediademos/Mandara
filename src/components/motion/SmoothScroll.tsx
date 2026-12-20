import React, { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../../lib/utils'

gsap.registerPlugin(ScrollTrigger)

let lenisInstance: Lenis | null = null

export function getLenis(): Lenis | null {
  return lenisInstance
}

export const SmoothScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation()
  const initialized = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.5,
    })

    lenisInstance = lenis
    initialized.current = true

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisInstance = null
      initialized.current = false
    }
  }, [])

  // Handle route changes cleanly
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id)
        if (target) {
          if (lenisInstance) lenisInstance.scrollTo(target, { offset: -90 })
          else target.scrollIntoView({ behavior: 'smooth' })
        }
      }, 150)
      return () => window.clearTimeout(timer)
    }

    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 220)
    return () => window.clearTimeout(refreshTimer)
  }, [pathname, hash])

  return <>{children}</>
}
