import React from 'react'

/* Deterministic pseudo-random so the sky is identical every render */
const frac = (v) => v - Math.floor(v)
const STAR_COLORS = ['#3de1ff', '#f2eeff', '#ffd53d', '#b06bff']

const STARS = Array.from({ length: 80 }, (_, i) => ({
  left: frac(Math.sin(i * 12.9898) * 43758.5453) * 100,
  top: frac(Math.sin(i * 78.233) * 12345.6789) * 100,
  size: i % 7 === 0 ? 4 : 2,
  color: STAR_COLORS[i % STAR_COLORS.length],
  duration: 1.8 + (i % 4) * 0.6,
  delay: (i % 6) * 0.35,
}))

/**
 * Fixed arcade-cabinet backdrop: a hard-pixel starfield behind the
 * page, plus CRT scanlines and a sweeping refresh bar layered over
 * everything. No blur is used anywhere — stars are literal squares.
 */
export default function PixelBackdrop() {
  return (
    <>
      {/* Starfield + grid, behind content */}
      <div className="fixed inset-0 -z-10 pointer-events-none bg-bg" aria-hidden="true">
        <div className="absolute inset-0 pixel-grid opacity-40" />
        {STARS.map((s, i) => (
          <i
            key={i}
            className="absolute animate-pixel-twinkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              background: s.color,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      {/* CRT overlay, above content */}
      <div className="fixed inset-0 z-[9990] pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 scanlines opacity-70" />
        <div
          className="absolute left-0 right-0 h-8 animate-scan-sweep"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(61,225,255,0.07), transparent)' }}
        />
      </div>
    </>
  )
}
