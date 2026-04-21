import React from 'react'

/**
 * BentoCard — glassmorphism container with gradient border.
 * Props:
 *   className  — extra classes (grid placement, sizing, etc.)
 *   style      — inline style overrides
 *   neonGlow   — if true, adds cyan outer glow (for rank card)
 *   padding    — inner padding class, default "p-5"
 *   children
 */
export default function BentoCard({
  className = '',
  style,
  neonGlow = false,
  padding = 'p-5',
  children,
}) {
  return (
    <div
      className={`bento-card ${neonGlow ? 'rank-card-glow' : ''} ${className}`}
      style={style}
    >
      <div className={`${padding} h-full`}>
        {children}
      </div>
    </div>
  )
}
