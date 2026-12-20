import React from 'react'

export const MandalaOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="0.6" opacity="0.55" />
    <circle
      cx="120"
      cy="120"
      r="96"
      stroke="currentColor"
      strokeWidth="0.6"
      strokeDasharray="3 5"
      opacity="0.65"
    />
    <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.7" opacity="0.55" />
    <circle cx="120" cy="120" r="34" stroke="currentColor" strokeWidth="0.8" opacity="0.75" />
    <circle cx="120" cy="120" r="6" fill="currentColor" opacity="0.6" />
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 360) / 16
      return (
        <g key={i} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 26 C126 52, 134 62, 120 82 C106 62, 114 52, 120 26 Z"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.62"
          />
          <circle cx="120" cy="16" r="1.8" fill="currentColor" opacity="0.65" />
        </g>
      )
    })}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * 360) / 8 + 22.5
      return (
        <path
          key={`inner-${i}`}
          transform={`rotate(${angle} 120 120)`}
          d="M120 86 Q128 102 120 112 Q112 102 120 86 Z"
          stroke="currentColor"
          strokeWidth="0.65"
          opacity="0.75"
        />
      )
    })}
  </svg>
)

export const CornerFiligree: React.FC<{ className?: string; flip?: 'tr' | 'bl' | 'br' }> = ({
  className = '',
  flip,
}) => {
  const transform =
    flip === 'tr'
      ? 'scale(-1, 1)'
      : flip === 'bl'
        ? 'scale(1, -1)'
        : flip === 'br'
          ? 'scale(-1, -1)'
          : undefined
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={transform ? { transform } : undefined}
      aria-hidden="true"
    >
      <path d="M2 62 V14 C2 7 7 2 14 2 H62" stroke="currentColor" strokeWidth="1" />
      <path d="M10 48 V18 C10 13 13 10 18 10 H48" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" opacity="0.85" />
      <path d="M2 24 C10 24 14 20 14 14" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <path d="M24 2 C24 10 20 14 14 14" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
    </svg>
  )
}

export const DiamondMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 28 14" fill="none" className={className} aria-hidden="true">
    <path d="M14 1 L20 7 L14 13 L8 7 Z" stroke="currentColor" strokeWidth="0.9" />
    <circle cx="14" cy="7" r="1.6" fill="currentColor" />
    <circle cx="3" cy="7" r="1.1" fill="currentColor" opacity="0.7" />
    <circle cx="25" cy="7" r="1.1" fill="currentColor" opacity="0.7" />
  </svg>
)

export const SilkDivider: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = '',
}) => (
  <div className={`ornamental-rule ${dark ? 'text-[#C5A059]' : 'text-[#C5A059]'} ${className}`}>
    <DiamondMotif className="h-3.5 w-7 shrink-0 opacity-85" />
  </div>
)
