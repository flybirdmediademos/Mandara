import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { getLenis } from './SmoothScroll'
import { Magnetic } from './Magnetic'

export const BackToTop: React.FC = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, { duration: 1.4 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-16 left-5 z-[150] hidden md:block md:left-6"
        >
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={scrollTop}
              aria-label="Back to top"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#BFA16A]/65 bg-[#390D1C]/92 text-[#E5D5B8] shadow-xl backdrop-blur-sm transition-colors hover:bg-[#BFA16A] hover:text-[#1C1412]"
            >
              <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" strokeWidth={1.5} />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
