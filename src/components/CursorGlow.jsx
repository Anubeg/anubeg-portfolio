import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * A targeting reticle instead of a soft glow.
 *
 * Position is snapped to a 4px grid so the brackets land on whole
 * pixels as they chase the cursor — the lag reads as game-UI, and
 * the snapping keeps it from ever sitting on a half pixel.
 */
const GRID = 4
const snap = (v) => Math.round(v / GRID) * GRID

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false)

  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { damping: 30, stiffness: 350 })
  const sy = useSpring(y, { damping: 30, stiffness: 350 })
  const px = useTransform(sx, snap)
  const py = useTransform(sy, snap)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    setEnabled(true)

    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  if (!enabled) return null

  const bracket = 'absolute w-2 h-2 border-cyan'

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
      style={{ x: px, y: py, translateX: '-50%', translateY: '-50%' }}
      aria-hidden="true"
    >
      <div className="relative w-8 h-8">
        <i className={`${bracket} left-0  top-0    border-l-4 border-t-4`} />
        <i className={`${bracket} right-0 top-0    border-r-4 border-t-4`} />
        <i className={`${bracket} left-0  bottom-0 border-l-4 border-b-4`} />
        <i className={`${bracket} right-0 bottom-0 border-r-4 border-b-4`} />
        <i
          className="absolute left-1/2 top-1/2 w-1 h-1 -translate-x-1/2 -translate-y-1/2 animate-pixel-blink"
          style={{ background: '#ff4d9d' }}
        />
      </div>
    </motion.div>
  )
}
