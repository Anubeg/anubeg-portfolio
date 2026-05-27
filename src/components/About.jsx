import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Brain, Globe, Zap, Layers, Lightbulb } from 'lucide-react'

const highlights = [
  { icon: Layers,    label: 'Full-stack development',    color: '#00d4ff' },
  { icon: Zap,       label: 'AI & automation',           color: '#a855f7' },
  { icon: Brain,     label: 'Machine learning',          color: '#00ff88' },
  { icon: Globe,     label: 'Web scraping',              color: '#06b6d4' },
  { icon: Code2,     label: 'Modern UI engineering',     color: '#f59e0b' },
  { icon: Lightbulb, label: 'Problem-solving mindset',   color: '#ec4899' },
]

function HighlightCard({ icon: Icon, label, color, index }) {
  return (
    <motion.div
      className="flex items-center gap-3 px-4 py-3 rounded-xl glass-card group cursor-default"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -3 }}
    >
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
        <Icon size={15} style={{ color }} />
      </div>
      <span className="text-sm group-hover:text-white transition-colors" style={{ color: '#7a9aaa' }}>{label}</span>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 noise opacity-50" />
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-6 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }}
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-[1px] w-8" style={{ background: '#00d4ff' }} />
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#00d4ff' }}>About</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Text content */}
          <div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              Building the future,{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                one system at a time
              </span>
            </motion.h2>

            <div className="space-y-5 leading-relaxed" style={{ color: '#8caabb' }}>
              {[
                "I'm a Computer Systems Engineering graduate passionate about building modern software systems, intelligent automation workflows, and scalable web applications.",
                "My experience includes full-stack development, machine learning, web scraping, QA testing, database systems, and frontend engineering using React, Laravel, Python, and modern web technologies.",
                "Currently, I'm working as an Associate Machine Learning Developer at MISUMI Nepal, where I work on web scraping and automation-related projects involving data extraction, intelligent workflows, and backend processing systems.",
                "I enjoy creating visually polished interfaces while solving real-world technical problems through scalable architecture and automation."
              ].map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                  className="text-[0.95rem]"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 mt-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {[
                { value: '6+', label: 'Projects Built' },
                { value: '3+', label: 'Technologies' },
                { value: '1+', label: 'Year Experience' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="text-3xl font-bold mb-1"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs" style={{ color: '#5a7888' }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Highlights grid */}
          <div>
            <motion.div
              className="p-6 rounded-2xl glass-card mb-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)' }}
                >
                  A
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Anubeg K.C</div>
                  <div className="text-xs" style={{ color: '#5a7888' }}>Associate ML Developer</div>
                </div>
                <div
                  className="ml-auto px-2.5 py-1 rounded-full text-xs"
                  style={{
                    background: 'rgba(0, 255, 136, 0.08)',
                    border: '1px solid rgba(0, 255, 136, 0.25)',
                    color: '#00ff88',
                  }}
                >
                  Open to work
                </div>
              </div>
              <div className="text-xs flex items-center gap-1.5" style={{ color: '#5a7888' }}>
                <span>📍</span>
                <span style={{ color: 'rgba(0,212,255,0.7)' }}>Kathmandu, Nepal</span>
                <span style={{ color: '#2a3a4a' }}>·</span>
                <span style={{ color: 'rgba(168,85,247,0.8)' }}>MISUMI Nepal</span>
                <span style={{ color: '#2a3a4a' }}>·</span>
                <span style={{ color: 'rgba(0,212,255,0.5)' }}>from Pokhara</span>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <HighlightCard key={h.label} {...h} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
