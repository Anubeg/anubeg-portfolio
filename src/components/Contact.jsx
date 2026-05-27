import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, Send, MapPin, CheckCircle } from 'lucide-react'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'anubeg.kc1@gmail.com',
    href: 'mailto:anubeg.kc1@gmail.com',
    color: '#6366f1',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/anubeg-kc',
    href: 'https://www.linkedin.com/in/anubeg-kc/',
    color: '#0ea5e9',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/anubegkc',
    href: 'https://github.com/Anubeg',
    color: '#888888',
  },
]

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, connect to a form service like Formspree
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormState({ name: '', email: '', message: '' })
  }

  const inputClass = (name) => `
    w-full bg-[#0f0f0f] border rounded-xl px-4 py-3.5 text-white text-sm outline-none
    transition-all duration-300 placeholder-[#333333]
    ${focused === name
      ? 'border-[#6366f1] shadow-[0_0_0_3px_rgba(99,102,241,0.1)]'
      : 'border-[#1a1a1a] hover:border-[#252525]'
    }
  `

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #6366f1, #8b5cf6, transparent)' }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-[1px] w-8 bg-[#6366f1]" />
          <span className="text-[#6366f1] text-sm font-medium tracking-widest uppercase">Contact</span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          Let's work together
        </motion.h2>
        <motion.p
          className="text-[#555555] mb-14 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          Have a project in mind? I'd love to hear about it. Send me a message and let's talk.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Location */}
            <div className="flex items-center gap-3 text-[#444444] text-sm mb-8">
              <MapPin size={14} />
              Pokhara, Nepal
            </div>

            {/* Status */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mb-8 text-sm"
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                color: '#10b981',
              }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for freelance & full-time opportunities
            </div>

            {/* Contact links */}
            <div className="space-y-4 mb-10">
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl glass-card group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ x: 4 }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${link.color}15`,
                      border: `1px solid ${link.color}30`,
                    }}
                  >
                    <link.icon size={16} style={{ color: link.color }} />
                  </div>
                  <div>
                    <div className="text-[#444444] text-xs mb-0.5">{link.label}</div>
                    <div className="text-white text-sm font-medium group-hover:text-[#a5b4fc] transition-colors">
                      {link.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Resume download */}
            <motion.a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 px-6 py-3.5 rounded-xl font-medium text-white w-fit"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                boxShadow: '0 0 30px rgba(99, 102, 241, 0.3)',
              }}
              whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(99, 102, 241, 0.5)' }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={16} />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {submitted ? (
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center p-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)' }}
                >
                  <CheckCircle size={28} className="text-green-400" />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">Message sent!</h3>
                <p className="text-[#555555] text-sm">Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[#444444] text-xs mb-2 tracking-wide">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('name')}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#444444] text-xs mb-2 tracking-wide">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('email')}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#444444] text-xs mb-2 tracking-wide">Message</label>
                  <textarea
                    placeholder="Tell me about your project..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    className={`${inputClass('message')} resize-none`}
                    rows={5}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-white"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
                  }}
                  whileHover={{ scale: 1.01, boxShadow: '0 0 30px rgba(99, 102, 241, 0.5)' }}
                  whileTap={{ scale: 0.99 }}
                >
                  Send Message
                  <Send size={15} />
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
