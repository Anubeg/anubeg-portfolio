import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Code2 } from 'lucide-react'

const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
]

const socialLinks = [
  { icon: Github,   href: 'https://github.com/Anubeg',            label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/anubeg-kc/', label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:anubeg.kc1@gmail.com',            label: 'Email' },
]

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      className="relative py-16 px-6 overflow-hidden"
      style={{ borderTop: '1px solid rgba(0,212,255,0.08)' }}
    >
      <div className="absolute inset-0 noise opacity-20" />
      {/* Subtle bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-12">

          {/* ── Brand ── */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)' }}
              >
                A
              </div>
              <span className="font-semibold text-white">Anubeg K.C</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#6a8898' }}>
              Associate Machine Learning Developer & Full-Stack Developer based in{' '}
              <span style={{ color: 'rgba(0,212,255,0.6)' }}>Kathmandu, Nepal</span>.
            </p>
          </div>

          {/* ── Nav links ── */}
          <div>
            <div
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: 'rgba(0,212,255,0.4)' }}
            >
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-sm transition-colors"
                  style={{ color: '#5a7888' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00d4ff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#5a7888')}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Social ── */}
          <div>
            <div
              className="text-xs tracking-widest uppercase mb-4"
              style={{ color: 'rgba(0,212,255,0.4)' }}
            >
              Connect
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    color: '#4a6878',
                    background: 'rgba(0,212,255,0.03)',
                    border: '1px solid rgba(0,212,255,0.06)',
                  }}
                  whileHover={{
                    scale: 1.1,
                    borderColor: 'rgba(0,212,255,0.4)',
                    color: '#00d4ff',
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(0,212,255,0.06)' }}
        >
          <p className="text-sm flex items-center gap-2" style={{ color: '#5a7888' }}>
            <Code2
              size={13}
              style={{ color: '#00d4ff', filter: 'drop-shadow(0 0 4px rgba(0,212,255,0.6))' }}
            />
            Designed & Developed by{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00d4ff, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Anubeg K.C
            </span>
            {' '}· {new Date().getFullYear()}
          </p>
          <p className="text-xs" style={{ color: '#3a5868' }}>
            React · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
