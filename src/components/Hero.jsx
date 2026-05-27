import React, { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, MapPin, Sparkles } from 'lucide-react'
import FloatingRobot from './FloatingRobot'

const socialLinks = [
  { icon: Github,   href: 'https://github.com/Anubeg',               label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/anubeg-kc/',    label: 'LinkedIn' },
  { icon: Mail,     href: 'mailto:anubeg.kc1@gmail.com',               label: 'Email' },
]

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
}

const itemVariants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
}

export default function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      mouseX.set((clientX / innerWidth  - 0.5) * 30)
      mouseY.set((clientY / innerHeight - 0.5) * 30)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0 noise" />

      {/* Cyber gradient blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-12 blur-3xl blob-animate"
        style={{ background: 'radial-gradient(circle, #00d4ff, #a855f7, transparent)' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-8 blur-3xl blob-animate-reverse"
        style={{ background: 'radial-gradient(circle, #a855f7, #00d4ff, transparent)' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #00d4ff, transparent)',
          x: springX, y: springY,
          translateX: '-50%', translateY: '-50%',
        }}
      />

      {/* ── Floating Robot (desktop only) ── */}
      <motion.div
        className="absolute right-8 xl:right-24 top-1/2 -translate-y-1/2 hidden lg:block z-10"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 1, ease: [0.23, 1, 0.32, 1] }}
      >
        <FloatingRobot />
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center lg:mr-auto lg:ml-0 lg:text-left xl:ml-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-8">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: 'rgba(0, 212, 255, 0.08)',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              color: '#80e8ff',
            }}
          >
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <Sparkles size={12} />
            Available for opportunities
          </div>
        </motion.div>

        {/* Location */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-1.5 text-sm mb-6 lg:justify-start justify-center"
          style={{ color: '#00d4ff', opacity: 0.7 }}
        >
          <MapPin size={13} />
          <span>Kathmandu, Nepal</span>
          <span style={{ color: 'rgba(168,85,247,0.7)' }}>·</span>
          <span style={{ color: 'rgba(168,85,247,0.85)' }}>MISUMI Nepal</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6"
        >
          <span className="text-white">Hi, I'm </span>
          <span
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #80e8ff 40%, #00d4ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Anubeg K.C
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl font-light mb-6"
          style={{ color: '#00d4ff' }}
        >
          Associate Machine Learning Developer & Full-Stack Developer
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg leading-relaxed max-w-2xl lg:mx-0 mx-auto mb-10"
          style={{ color: '#8caabb' }}
        >
          I build scalable web applications, intelligent automation systems, and modern digital experiences using{' '}
          <span style={{ color: '#80e8ff' }}>React</span>,{' '}
          <span style={{ color: '#80e8ff' }}>Laravel</span>,{' '}
          <span style={{ color: '#80e8ff' }}>Python</span>,{' '}
          <span style={{ color: '#80e8ff' }}>machine learning</span>, and{' '}
          <span style={{ color: '#80e8ff' }}>web scraping</span> technologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-4 mb-12 lg:justify-start justify-center"
        >
          <motion.button
            onClick={() => scrollToSection('projects')}
            className="group relative flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-white overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #a855f7)',
              boxShadow: '0 0 30px rgba(0, 212, 255, 0.4)',
            }}
            whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(0, 212, 255, 0.65)' }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button
            onClick={() => scrollToSection('contact')}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-white"
            style={{
              background: 'rgba(0,212,255,0.05)',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
            whileHover={{ scale: 1.03, background: 'rgba(0,212,255,0.1)' }}
            whileTap={{ scale: 0.97 }}
          >
            Contact Me
          </motion.button>

          <motion.a
            href="/resume.pdf"
            download="Anubeg_KC_Resume.pdf"
            className="flex items-center gap-2 px-7 py-3.5 rounded-full font-medium"
            style={{
              color: '#80e8ff',
              background: 'rgba(0, 212, 255, 0.06)',
              border: '1px solid rgba(0, 212, 255, 0.18)',
            }}
            whileHover={{
              scale: 1.03,
              background: 'rgba(0, 212, 255, 0.12)',
              boxShadow: '0 0 20px rgba(0,212,255,0.2)',
            }}
            whileTap={{ scale: 0.97 }}
          >
            <Download size={16} />
            Download CV
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-4 lg:justify-start justify-center"
        >
          {socialLinks.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{
                color: '#2a3a4a',
                background: 'rgba(0,212,255,0.04)',
                border: '1px solid rgba(0,212,255,0.08)',
              }}
              whileHover={{
                scale: 1.12,
                background: 'rgba(0, 212, 255, 0.12)',
                borderColor: 'rgba(0, 212, 255, 0.5)',
                color: '#00d4ff',
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
            >
              <social.icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: '#1a2a3a' }}>Scroll</span>
        <motion.div
          className="w-[1px] h-12"
          style={{ background: 'linear-gradient(to bottom, #00d4ff, transparent)' }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
