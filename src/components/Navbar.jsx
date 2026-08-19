import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PixelButton } from './PixelUI'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Active section detection
      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (const section of sections.reverse()) {
        const el = document.getElementById(section)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setMobileOpen(false)
    }
  }

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-3"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        style={{
          background: scrolled ? '#1c1740' : 'transparent',
          borderBottom: scrolled ? '4px solid #4a3f9e' : '4px solid transparent',
        }}
      >
        {/* Logo — pixel tile with a hard drop shadow */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 group"
        >
          <span
            className="w-10 h-10 border-4 border-ink flex items-center justify-center font-pixel text-p14 text-ink shadow-pixel transition-transform duration-100 group-hover:-translate-y-0.5"
            style={{ background: '#3de1ff' }}
          >
            A
          </span>
          <span className="hidden lg:block font-pixel text-p10 text-paper tracking-wider">
            ANUBEG K.C
          </span>
        </button>

        {/* Desktop links */}
        <div
          className="hidden lg:flex items-center gap-1 p-2 border-4 border-line"
          style={{ background: '#241d52' }}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '')
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="relative px-2.5 py-2 font-pixel text-p8 uppercase tracking-wide transition-colors duration-100"
                style={{ color: isActive ? '#08060f' : '#9c93d8' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0"
                    style={{ background: '#ffd53d' }}
                    transition={{ type: 'spring', stiffness: 600, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            )
          })}
        </div>

        {/* CTA */}
        <div className="hidden lg:block">
          <PixelButton
            as="a"
            href="mailto:anubeg.kc1@gmail.com"
            color="#ff4d9d"
            className="!px-4 !py-2.5"
          >
            Hire Me
          </PixelButton>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 border-4 border-cyan flex items-center justify-center text-cyan"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          style={{ background: '#241d52' }}
        >
          {mobileOpen ? <X size={18} strokeWidth={3} /> : <Menu size={18} strokeWidth={3} />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 lg:hidden bg-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="absolute inset-0 pixel-grid opacity-40" />

            {navLinks.map((link, i) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="relative z-10 font-pixel text-p14 uppercase flex items-center gap-3"
                  style={{ color: isActive ? '#ffd53d' : '#f2eeff' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span
                    className="w-2 h-2"
                    style={{ background: isActive ? '#ff4d9d' : 'transparent' }}
                  />
                  {link.label}
                </motion.button>
              )
            })}

            <motion.div
              className="relative z-10 mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <PixelButton as="a" href="mailto:anubeg.kc1@gmail.com" color="#ff4d9d">
                Hire Me
              </PixelButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
