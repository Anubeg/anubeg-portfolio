import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ChevronsDown } from 'lucide-react'
import FloatingRobot from './FloatingRobot'
import PixelSprite, { STAR } from './PixelSprite'
import { PixelButton, PixelDot } from './PixelUI'

const socialLinks = [
  { icon: Github,   href: 'https://github.com/Anubeg',                label: 'GitHub',   color: '#3de1ff' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/anubeg-kc/',   label: 'LinkedIn', color: '#b06bff' },
  { icon: Mail,     href: 'mailto:anubeg.kc1@gmail.com',              label: 'Email',    color: '#ff4d9d' },
]

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      {/* ── Robot mascot (desktop) ── */}
      <motion.div
        className="absolute right-6 xl:right-20 top-1/2 -translate-y-1/2 hidden lg:block z-10"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <FloatingRobot scale={6} />
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center lg:mr-auto lg:ml-0 lg:text-left xl:ml-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="inline-flex mb-7">
          <div
            className="flex items-center gap-2.5 px-3 py-2 border-4 border-green font-pixel text-p8 uppercase"
            style={{ background: 'rgba(77,255,158,0.10)', color: '#4dff9e' }}
          >
            <PixelDot color="#4dff9e" />
            Available for opportunities
          </div>
        </motion.div>

        {/* Location */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 font-pixel text-p8 mb-6 lg:justify-start justify-center flex-wrap"
        >
          <span className="w-2 h-2" style={{ background: '#3de1ff' }} />
          <span className="text-cyan">Kathmandu, Nepal</span>
          <span className="text-line">/</span>
          <span className="text-violet">MISUMI Nepal</span>
        </motion.div>

        {/* Headline */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="font-pixel text-p10 md:text-p12 text-dim mb-4 tracking-widest">
            HI, I&apos;M
          </div>
          <h1
            className="font-pixel text-p24 md:text-p40 text-cyan pixel-lead txt-shadow-lg break-words"
          >
            ANUBEG K.C
          </h1>
        </motion.div>

        {/* Role */}
        <motion.p
          variants={itemVariants}
          className="font-pixel text-p10 md:text-p12 text-yellow pixel-lead mb-6"
        >
          MACHINE LEARNING DEVELOPER
          <span className="text-pink"> + </span>
          FULL-STACK DEVELOPER
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="font-body text-xl md:text-2xl leading-snug text-dim max-w-2xl lg:mx-0 mx-auto mb-9"
        >
          I build scalable web applications, intelligent automation systems, and modern digital
          experiences using{' '}
          <span className="text-cyan">React</span>,{' '}
          <span className="text-cyan">Laravel</span>,{' '}
          <span className="text-cyan">Python</span>,{' '}
          <span className="text-cyan">machine learning</span>, and{' '}
          <span className="text-cyan">web scraping</span> technologies.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-4 mb-10 lg:justify-start justify-center"
        >
          <PixelButton onClick={() => scrollToSection('projects')} color="#3de1ff">
            <span aria-hidden="true">&#9654;</span>
            View Projects
          </PixelButton>

          <PixelButton onClick={() => scrollToSection('contact')} variant="outline" color="#b06bff">
            Contact Me
          </PixelButton>

          <PixelButton
            as="a"
            href="/Anubeg_KC_Resume.pdf"
            download="Anubeg_KC_Resume.pdf"
            variant="outline"
            color="#ffd53d"
          >
            <Download size={12} strokeWidth={3} />
            Download CV
          </PixelButton>
        </motion.div>

        {/* Socials */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-3 lg:justify-start justify-center"
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="pixel-btn w-12 h-12 border-4 flex items-center justify-center"
              style={{
                borderColor: social.color,
                color: social.color,
                background: 'rgba(36,29,82,0.9)',
                '--pd': '#08060f',
              }}
            >
              <social.icon size={18} strokeWidth={3} />
            </a>
          ))}

          <span className="hidden sm:block ml-2 animate-pixel-twinkle">
            <PixelSprite map={STAR} scale={3} />
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="font-pixel text-p8 text-dimmer tracking-widest">SCROLL</span>
        <ChevronsDown size={16} strokeWidth={3} className="text-cyan animate-pixel-blink-slow" />
      </motion.div>
    </section>
  )
}
