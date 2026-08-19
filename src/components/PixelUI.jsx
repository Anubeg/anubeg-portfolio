import React from 'react'
import { motion } from 'framer-motion'

/* ─────────────────────────────────────────────────────────────
   Shared pixel-art primitives.

   Panels use the notched .pixel-frame (box-shadow border, empty
   corners). Buttons use a real 4px border so they keep their
   layout box, plus a hard offset shadow that collapses on :active
   for a physical key-press feel.
───────────────────────────────────────────────────────────── */

export function PixelPanel({
  color = '#4a3f9e',
  drop = '#08060f',
  bg = 'bg-surface',
  className = '',
  style,
  children,
  ...rest
}) {
  return (
    <motion.div
      className={`${bg} pixel-frame ${className}`}
      style={{ '--pf': color, '--pd': drop, ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/* ▪▪▪ SECTION — the stepped squares read as a loading indicator */
export function SectionLabel({ children, color = '#3de1ff' }) {
  return (
    <motion.div
      className="flex items-center gap-2 mb-5"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <span className="flex gap-1" aria-hidden="true">
        <i className="block w-2 h-2" style={{ background: color }} />
        <i className="block w-2 h-2" style={{ background: color, opacity: 0.6 }} />
        <i className="block w-2 h-2" style={{ background: color, opacity: 0.3 }} />
      </span>
      <span className="font-pixel text-p10 uppercase tracking-wider" style={{ color }}>
        {children}
      </span>
    </motion.div>
  )
}

export function PixelHeading({ children, className = '', as: Tag = 'h2' }) {
  const MotionTag = motion[Tag] || motion.h2
  return (
    <MotionTag
      className={`font-pixel text-p16 md:text-p24 text-paper txt-shadow pixel-lead ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </MotionTag>
  )
}

export function PixelSubtext({ children, className = '' }) {
  return (
    <motion.p
      className={`font-body text-xl text-dim ${className}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15, duration: 0.5 }}
    >
      {children}
    </motion.p>
  )
}

export function PixelButton({
  as = 'button',
  variant = 'solid',
  color = '#3de1ff',
  className = '',
  style,
  children,
  ...rest
}) {
  const Tag = as === 'a' ? motion.a : motion.button
  const solid = variant === 'solid'
  return (
    <Tag
      className={`pixel-btn font-pixel text-p10 uppercase border-4 px-5 py-3 inline-flex items-center gap-2 ${className}`}
      style={{
        background: solid ? color : 'transparent',
        color: solid ? '#08060f' : color,
        borderColor: solid ? '#08060f' : color,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function PixelChip({ color = '#3de1ff', children, className = '', style }) {
  return (
    <span
      className={`inline-block border-2 px-2 py-1 font-pixel text-p8 uppercase leading-none ${className}`}
      style={{ borderColor: color, color, background: `${color}1a`, ...style }}
    >
      {children}
    </span>
  )
}

/* Small square icon well — used for lucide glyphs and letters */
export function PixelIconBox({ color = '#3de1ff', size = 'w-10 h-10', children, className = '', style }) {
  return (
    <span
      className={`${size} border-4 flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ borderColor: color, background: `${color}1f`, color, ...style }}
    >
      {children}
    </span>
  )
}

/* Blinking square — the 8-bit equivalent of a pulsing dot */
export function PixelDot({ color = '#4dff9e', className = '' }) {
  return (
    <i
      aria-hidden="true"
      className={`block w-2 h-2 animate-pixel-blink ${className}`}
      style={{ background: color }}
    />
  )
}

export function PixelBullet({ color = '#3de1ff' }) {
  return <i aria-hidden="true" className="block w-2 h-2 mt-2.5 flex-shrink-0" style={{ background: color }} />
}
