import React from 'react'
import { motion } from 'framer-motion'

export default function FloatingRobot({ className = '' }) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Ambient glow */}
      <div
        className="absolute inset-0 blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle at 50% 60%, #00d4ff 0%, #a855f7 50%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-8 blur-2xl opacity-40"
        style={{ background: '#00d4ff' }}
      />

      {/* Main floating container */}
      <motion.div
        className="relative"
        animate={{ y: [0, -18, 0], rotateZ: [0, 1.5, -1.5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          width="160"
          height="210"
          viewBox="0 0 160 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(0 0 12px rgba(0,212,255,0.4))' }}
        >
          {/* ── Antenna ── */}
          <line x1="80" y1="6" x2="80" y2="26" stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round" />
          <motion.circle
            cx="80" cy="6" r="6" fill="#00d4ff"
            animate={{ r: [5, 8, 5], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ filter: 'url(#glow)' }}
          />
          <circle cx="80" cy="6" r="3" fill="white" opacity="0.9" />

          {/* ── Head ── */}
          <rect x="34" y="26" width="92" height="64" rx="18"
            fill="#070715"
            stroke="url(#headGrad)"
            strokeWidth="2"
          />
          {/* Head inner glow panel */}
          <rect x="42" y="34" width="76" height="48" rx="12"
            fill="#0a0a20"
            stroke="rgba(0,212,255,0.15)"
            strokeWidth="1"
          />

          {/* Left eye */}
          <motion.rect
            x="46" y="44" width="26" height="16" rx="5"
            fill="#00d4ff"
            animate={{ opacity: [0.9, 0.4, 0.9] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            style={{ filter: 'url(#glow)' }}
          />
          <rect x="51" y="48" width="8" height="8" rx="2" fill="white" opacity="0.7" />
          <rect x="54" y="49" width="3" height="3" rx="1" fill="rgba(0,0,0,0.5)" />

          {/* Right eye */}
          <motion.rect
            x="88" y="44" width="26" height="16" rx="5"
            fill="#00d4ff"
            animate={{ opacity: [0.9, 0.4, 0.9] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ filter: 'url(#glow)' }}
          />
          <rect x="93" y="48" width="8" height="8" rx="2" fill="white" opacity="0.7" />
          <rect x="96" y="49" width="3" height="3" rx="1" fill="rgba(0,0,0,0.5)" />

          {/* Mouth / status bar */}
          <rect x="52" y="68" width="56" height="8" rx="4"
            fill="#0a0a20" stroke="rgba(0,212,255,0.3)" strokeWidth="1"
          />
          <motion.rect
            x="55" y="70" width="28" height="4" rx="2"
            fill="url(#statusGrad)"
            animate={{ width: [10, 48, 10] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* ── Neck ── */}
          <rect x="64" y="90" width="32" height="12" rx="4"
            fill="#0a0a20" stroke="rgba(168,85,247,0.4)" strokeWidth="1.5"
          />
          <line x1="72" y1="90" x2="72" y2="102" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
          <line x1="80" y1="90" x2="80" y2="102" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
          <line x1="88" y1="90" x2="88" y2="102" stroke="rgba(168,85,247,0.3)" strokeWidth="1" />

          {/* ── Body ── */}
          <rect x="22" y="102" width="116" height="72" rx="16"
            fill="#070715"
            stroke="url(#bodyGrad)"
            strokeWidth="2"
          />

          {/* Chest panel */}
          <rect x="36" y="112" width="88" height="48" rx="10"
            fill="#0a0a1e"
            stroke="rgba(0,212,255,0.12)"
            strokeWidth="1"
          />

          {/* Core reactor */}
          <motion.circle
            cx="80" cy="136" r="16"
            fill="none" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5"
            animate={{ r: [14, 17, 14], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle
            cx="80" cy="136" r="10"
            fill="none" stroke="rgba(0,212,255,0.3)" strokeWidth="1"
            animate={{ r: [8, 12, 8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          <motion.circle
            cx="80" cy="136" r="6"
            fill="#00d4ff"
            animate={{ opacity: [0.6, 1, 0.6], r: [5, 7, 5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ filter: 'url(#glow)' }}
          />
          <circle cx="80" cy="136" r="2.5" fill="white" />

          {/* Circuit traces */}
          <line x1="36" y1="152" x2="58" y2="152" stroke="rgba(0,212,255,0.25)" strokeWidth="1" />
          <line x1="58" y1="148" x2="58" y2="156" stroke="rgba(0,212,255,0.25)" strokeWidth="1" />
          <line x1="102" y1="152" x2="124" y2="152" stroke="rgba(0,212,255,0.25)" strokeWidth="1" />
          <line x1="102" y1="148" x2="102" y2="156" stroke="rgba(0,212,255,0.25)" strokeWidth="1" />
          <line x1="44" y1="120" x2="64" y2="120" stroke="rgba(168,85,247,0.2)" strokeWidth="1" />
          <line x1="96" y1="120" x2="116" y2="120" stroke="rgba(168,85,247,0.2)" strokeWidth="1" />

          {/* ── Left Arm ── */}
          <motion.g
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '22px 112px' }}
          >
            <rect x="4" y="108" width="20" height="50" rx="8"
              fill="#070715" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5"
            />
            <circle cx="14" cy="113" r="4" fill="#0a0a20" stroke="rgba(0,212,255,0.4)" strokeWidth="1" />
            <motion.rect
              x="8" y="124" width="12" height="6" rx="3"
              fill="rgba(0,212,255,0.2)"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </motion.g>

          {/* ── Right Arm ── */}
          <motion.g
            animate={{ rotate: [6, -6, 6] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '138px 112px' }}
          >
            <rect x="136" y="108" width="20" height="50" rx="8"
              fill="#070715" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5"
            />
            <circle cx="146" cy="113" r="4" fill="#0a0a20" stroke="rgba(0,212,255,0.4)" strokeWidth="1" />
            <motion.rect
              x="140" y="124" width="12" height="6" rx="3"
              fill="rgba(0,212,255,0.2)"
              animate={{ opacity: [0.8, 0.3, 0.8] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </motion.g>

          {/* ── Legs ── */}
          <rect x="40" y="174" width="30" height="30" rx="10"
            fill="#070715" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5"
          />
          <rect x="90" y="174" width="30" height="30" rx="10"
            fill="#070715" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5"
          />

          {/* Feet */}
          <rect x="34" y="196" width="40" height="12" rx="6"
            fill="#070715" stroke="rgba(168,85,247,0.4)" strokeWidth="1.5"
          />
          <rect x="86" y="196" width="40" height="12" rx="6"
            fill="#070715" stroke="rgba(168,85,247,0.4)" strokeWidth="1.5"
          />
          {/* Foot lights */}
          <motion.rect
            x="40" y="200" width="6" height="4" rx="2"
            fill="#a855f7"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <motion.rect
            x="92" y="200" width="6" height="4" rx="2"
            fill="#a855f7"
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />

          {/* ── SVG Defs ── */}
          <defs>
            <linearGradient id="headGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="statusGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </motion.div>

      {/* Shadow on ground */}
      <motion.div
        className="mx-auto rounded-full blur-md"
        style={{ width: '80px', height: '12px', background: 'rgba(0,212,255,0.3)', marginTop: '-8px' }}
        animate={{ scaleX: [1, 0.7, 1], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
