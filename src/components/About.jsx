import React from 'react'
import { motion } from 'framer-motion'
import { Code2, Brain, Globe, Zap, Layers, Lightbulb } from 'lucide-react'
import PixelSprite, { COIN } from './PixelSprite'
import { PixelPanel, SectionLabel, PixelHeading, PixelIconBox, PixelDot } from './PixelUI'

const highlights = [
  { icon: Layers,    label: 'Full-stack development', color: '#3de1ff' },
  { icon: Zap,       label: 'AI & automation',        color: '#b06bff' },
  { icon: Brain,     label: 'Machine learning',       color: '#4dff9e' },
  { icon: Globe,     label: 'Web scraping',           color: '#ff8a3d' },
  { icon: Code2,     label: 'Modern UI engineering',  color: '#ffd53d' },
  { icon: Lightbulb, label: 'Problem-solving mindset', color: '#ff4d9d' },
]

const stats = [
  { value: '6+', label: 'Projects Built' },
  { value: '3+', label: 'Technologies' },
  { value: '1+', label: 'Year Experience' },
]

const paragraphs = [
  "I'm a Computer Systems Engineering graduate passionate about building modern software systems, intelligent automation workflows, and scalable web applications.",
  'My experience includes full-stack development, machine learning, web scraping, QA testing, database systems, and frontend engineering using React, Laravel, Python, and modern web technologies.',
  "Currently, I'm working as an Machine Learning Developer at MISUMI Nepal, where I work on web scraping and automation-related projects involving data extraction, intelligent workflows, and backend processing systems.",
  'I enjoy creating visually polished interfaces while solving real-world technical problems through scalable architecture and automation.',
]

function HighlightCard({ icon: Icon, label, color, index }) {
  return (
    <PixelPanel
      color={color}
      className="flex items-center gap-3 px-4 py-3 pixel-lift"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <PixelIconBox color={color} size="w-8 h-8">
        <Icon size={14} strokeWidth={3} />
      </PixelIconBox>
      <span className="font-body text-lg text-paper leading-none">{label}</span>
    </PixelPanel>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionLabel color="#3de1ff">About</SectionLabel>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* ── Left: bio ── */}
          <div>
            <PixelHeading className="mb-8">
              Building the future,{' '}
              <span className="text-cyan">one system at a time</span>
            </PixelHeading>

            <div className="space-y-4">
              {paragraphs.map((text, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  className="font-body text-xl leading-snug text-dim"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Stats as an arcade score readout */}
            <motion.div
              className="grid grid-cols-3 gap-4 mt-10"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="border-4 border-line bg-ink px-3 py-4 text-center">
                  <div className="flex items-center justify-center gap-1.5 mb-2">
                    <span className="animate-coin-flip">
                      <PixelSprite map={COIN} scale={2} />
                    </span>
                    <span className="font-pixel text-p14 text-yellow">{stat.value}</span>
                  </div>
                  <div className="font-pixel text-p8 text-dimmer leading-tight">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: player card + highlights ── */}
          <div>
            <PixelPanel
              color="#3de1ff"
              drop="#08060f"
              className="p-5 mb-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span
                  className="w-12 h-12 border-4 border-ink flex items-center justify-center font-pixel text-p16 text-ink"
                  style={{ background: '#3de1ff' }}
                >
                  A
                </span>
                <div className="min-w-0">
                  <div className="font-pixel text-p10 text-paper">ANUBEG K.C</div>
                  <div className="font-body text-lg text-dim leading-none mt-1">
                    Machine Learning Developer
                  </div>
                </div>
                <div
                  className="ml-auto flex items-center gap-2 px-2 py-1.5 border-2 border-green font-pixel text-p8"
                  style={{ background: 'rgba(77,255,158,0.10)', color: '#4dff9e' }}
                >
                  <PixelDot color="#4dff9e" />
                  Open to work
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap font-body text-lg">
                <span className="w-2 h-2" style={{ background: '#ff4d9d' }} />
                <span className="text-cyan">Kathmandu, Nepal</span>
                <span className="text-line">/</span>
                <span className="text-violet">MISUMI Nepal</span>
                <span className="text-line">/</span>
                <span className="text-dimmer">from Pokhara</span>
              </div>
            </PixelPanel>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
