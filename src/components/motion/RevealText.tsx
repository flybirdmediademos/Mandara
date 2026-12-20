import React from 'react'
import { motion } from 'framer-motion'

const SILK_EASE = [0.22, 1, 0.36, 1] as const

interface RevealLineProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export const RevealMask: React.FC<RevealLineProps> = ({
  children,
  delay = 0,
  className = '',
}) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.div
      initial={{ y: '108%', opacity: 0.2 }}
      whileInView={{ y: '0%', opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.95, delay, ease: SILK_EASE }}
    >
      {children}
    </motion.div>
  </div>
)

export const BlurReveal: React.FC<RevealLineProps> = ({
  children,
  delay = 0,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
    whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.9, delay, ease: SILK_EASE }}
    className={className}
  >
    {children}
  </motion.div>
)

export const WordReveal: React.FC<{
  text: string
  className?: string
  delay?: number
}> = ({ text, className = '', delay = 0 }) => {
  const words = text.split(' ')
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{
              duration: 0.8,
              delay: delay + idx * 0.055,
              ease: SILK_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
