import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PixelSprite, { ROBOT, COIN } from './PixelSprite'

const SEGMENTS = 20

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setDone(true), 300)
          return 100
        }
        const increment = prev < 60 ? Math.random() * 8 + 4 : Math.random() * 4 + 2
        return Math.min(prev + increment, 100)
      })
    }, 80)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (done) {
      setTimeout(onComplete, 600)
    }
  }, [done])

  const filled = Math.round((progress / 100) * SEGMENTS)

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-bg px-6"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 pixel-grid opacity-40" />
          <div className="absolute inset-0 scanlines opacity-70 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Mascot boots up with the page */}
            <div className="animate-pixel-bob">
              <PixelSprite map={ROBOT} scale={4} title="Loading" />
            </div>

            <div className="text-center">
              <div className="font-pixel text-p16 text-cyan txt-shadow tracking-wider">
                ANUBEG K.C
              </div>
              <div className="font-pixel text-p8 text-violet mt-3 tracking-widest">
                PORTFOLIO
              </div>
            </div>

            {/* Segmented loading bar — discrete blocks, not a smooth fill */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="flex gap-1 p-2 bg-ink pixel-frame"
                style={{ '--pf': '#4a3f9e' }}
              >
                {Array.from({ length: SEGMENTS }, (_, i) => (
                  <i
                    key={i}
                    className="block w-2 h-5"
                    style={{
                      background: i < filled ? (i > SEGMENTS - 5 ? '#4dff9e' : '#3de1ff') : '#241d52',
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3 font-pixel text-p10 text-yellow">
                <span className="animate-coin-flip">
                  <PixelSprite map={COIN} scale={2} />
                </span>
                <span>LOADING {String(Math.floor(progress)).padStart(3, '0')}%</span>
                <span className="animate-pixel-blink">_</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
