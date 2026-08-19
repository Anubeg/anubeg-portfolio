import React from 'react'
import PixelSprite, { ROBOT } from './PixelSprite'

/**
 * The hero mascot, rendered from the 24x30 ROBOT pixel map.
 *
 * Motion is deliberately stepped (animate-pixel-bob uses discrete
 * keyframes) rather than eased — sprites in 8-bit games move a whole
 * pixel at a time, and smooth interpolation breaks the illusion.
 */
export default function FloatingRobot({ className = '', scale = 6 }) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Hard-edged pedestal glow, built from stacked dithered bands */}
      <div className="absolute -inset-6 dither opacity-30" style={{ '--dc': 'rgba(61,225,255,0.18)' }} />

      <div className="relative animate-pixel-bob">
        <PixelSprite map={ROBOT} scale={scale} title="Pixel art robot mascot" />
      </div>

      {/* Blocky ground shadow — a square, because pixel art has no ellipses */}
      <div className="mt-3 flex justify-center">
        <div className="h-2 w-24 animate-pixel-pulse" style={{ background: 'rgba(61,225,255,0.35)' }} />
      </div>
    </div>
  )
}
