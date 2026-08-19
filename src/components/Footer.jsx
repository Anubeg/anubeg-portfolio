import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import PixelSprite, { INVADER, HERO } from './PixelSprite'

const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
]

const socialLinks = [
  { icon: Github,   href: 'https://github.com/Anubeg',              label: 'GitHub',   color: '#3de1ff' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/anubeg-kc/', label: 'LinkedIn', color: '#b06bff' },
  { icon: Mail,     href: 'mailto:anubeg.kc1@gmail.com',            label: 'Email',    color: '#ff4d9d' },
]

export default function Footer() {
  const scrollTo = (href) => {
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative px-6 pb-12 pt-14 border-t-4 border-line bg-bg2">
      {/* Scrolling arcade attract-mode banner */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden border-b-4 border-line bg-ink">
        <div className="marquee-track animate-marquee py-2">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center gap-6 pr-6 font-pixel text-p8 text-yellow">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="flex items-center gap-6">
                  <span>THANKS FOR PLAYING</span>
                  {/* Characters alternate and hop as the banner scrolls */}
                  <span
                    className="animate-pixel-hop"
                    style={{ animationDelay: `${(i % 3) * 0.2}s` }}
                  >
                    <PixelSprite map={i % 2 === 0 ? INVADER : HERO} scale={2} />
                  </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto pt-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 mb-10">
          {/* ── Brand ── */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-10 h-10 border-4 border-ink flex items-center justify-center font-pixel text-p14 text-ink"
                style={{ background: '#3de1ff' }}
              >
                A
              </span>
              <span className="font-pixel text-p10 text-paper">ANUBEG K.C</span>
            </div>
            <p className="font-body text-lg text-dim leading-snug">
              Machine Learning Developer &amp; Full-Stack Developer based in{' '}
              <span className="text-cyan">Kathmandu, Nepal</span>.
            </p>
          </div>

          {/* ── Nav ── */}
          <div>
            <div className="font-pixel text-p8 uppercase text-violet mb-4 tracking-wider">
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="group flex items-center gap-2 text-left font-body text-lg text-dim transition-colors duration-100 hover:text-cyan"
                >
                  <span className="w-1.5 h-1.5 bg-line transition-colors duration-100 group-hover:bg-cyan" />
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* ── Social ── */}
          <div>
            <div className="font-pixel text-p8 uppercase text-violet mb-4 tracking-wider">
              Connect
            </div>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="pixel-btn w-11 h-11 border-4 flex items-center justify-center"
                  style={{
                    borderColor: social.color,
                    color: social.color,
                    background: '#241d52',
                    '--pd': '#08060f',
                  }}
                >
                  <social.icon size={16} strokeWidth={3} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-7 border-t-4 border-line">
          <p className="font-pixel text-p8 text-dim leading-relaxed text-center sm:text-left">
            Designed &amp; Developed by <span className="text-cyan">Anubeg K.C</span>
            <span className="text-line"> / </span>
            {new Date().getFullYear()}
          </p>
          <p className="font-pixel text-p8 text-dimmer">
            React <span className="text-line">/</span> Tailwind{' '}
            <span className="text-line">/</span> Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
