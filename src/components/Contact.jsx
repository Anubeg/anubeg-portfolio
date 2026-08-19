import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, Send, MapPin, AlertTriangle } from 'lucide-react'
import PixelSprite, { HEART } from './PixelSprite'
import { PixelPanel, SectionLabel, PixelHeading, PixelSubtext, PixelButton, PixelIconBox, PixelDot } from './PixelUI'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'anubeg.kc1@gmail.com',
    href: 'mailto:anubeg.kc1@gmail.com',
    color: '#3de1ff',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/anubeg-kc',
    href: 'https://www.linkedin.com/in/anubeg-kc/',
    color: '#b06bff',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/anubegkc',
    href: 'https://github.com/Anubeg',
    color: '#4dff9e',
  },
]

const OWNER_EMAIL = 'anubeg.kc1@gmail.com'

/*
 * Web3Forms relays the submission to OWNER_EMAIL with no backend of
 * our own. Its access key is designed to be public, so shipping it in
 * the client bundle via a VITE_ var is safe.
 *
 * With no key configured the form does NOT pretend to send — it hands
 * the message off to the visitor's mail client instead, so the button
 * never claims something that did not happen.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const isRelayConfigured = Boolean(ACCESS_KEY)

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('')
  const [focused, setFocused] = useState(null)

  const openMailClient = () => {
    const subject = `Portfolio enquiry from ${formState.name || 'a visitor'}`
    const body = `${formState.message}\n\n—\n${formState.name}\n${formState.email}`
    window.location.href =
      `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isRelayConfigured) {
      openMailClient()
      return
    }

    setStatus('sending')
    setErrorMessage('')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `Portfolio enquiry from ${formState.name}`,
          from_name: 'Portfolio Contact Form',
        }),
      })

      const data = await res.json().catch(() => ({}))

      if (!res.ok || data.success === false) {
        throw new Error(data.message || `Request failed (HTTP ${res.status})`)
      }

      setStatus('sent')
      setFormState({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 8000)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err.message || 'Something went wrong.')
    }
  }

  const sending = status === 'sending'

  const inputClass = (name) => `
    w-full bg-ink border-4 px-3 py-3 font-body text-xl text-paper outline-none
    transition-colors duration-100 placeholder-dimmer
    disabled:opacity-50
    ${focused === name ? 'border-yellow' : 'border-line hover:border-violet'}
  `

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionLabel color="#ff4d9d">Contact</SectionLabel>

        <PixelHeading className="mb-5">Let&apos;s work together</PixelHeading>
        <PixelSubtext className="mb-12 max-w-xl">
          Have a project in mind? I&apos;d love to hear about it. Send me a message and let&apos;s talk.
        </PixelSubtext>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* ── Left: contact info ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 font-body text-xl text-dim mb-6">
              <MapPin size={14} strokeWidth={3} className="text-pink" />
              Pokhara, Nepal
            </div>

            <div
              className="inline-flex items-center gap-2.5 px-3 py-2.5 mb-8 border-4 border-green font-pixel text-p8 uppercase leading-relaxed"
              style={{ background: 'rgba(77,255,158,0.10)', color: '#4dff9e' }}
            >
              <PixelDot color="#4dff9e" />
              Available for freelance &amp; full-time
            </div>

            <div className="space-y-5 mb-9">
              {contactLinks.map((link, i) => (
                <PixelPanel
                  key={link.label}
                  color={link.color}
                  className="pixel-lift"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4"
                  >
                    <PixelIconBox color={link.color} size="w-11 h-11">
                      <link.icon size={17} strokeWidth={3} />
                    </PixelIconBox>
                    <span className="min-w-0">
                      <span className="block font-pixel text-p8 uppercase text-dimmer mb-1.5">
                        {link.label}
                      </span>
                      <span className="block font-body text-xl text-paper leading-none truncate">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </PixelPanel>
              ))}
            </div>

            <PixelButton
              as="a"
              href="/Anubeg_KC_Resume.pdf"
              download="Anubeg_KC_Resume.pdf"
              color="#ffd53d"
            >
              <Download size={13} strokeWidth={3} />
              Download Resume
            </PixelButton>
          </motion.div>

          {/* ── Right: form styled as an RPG dialog box ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="border-4 border-cyan bg-surface p-6"
              style={{ boxShadow: '8px 8px 0 0 #08060f' }}
            >
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center text-center py-12 gap-5">
                  <span className="animate-pixel-bob">
                    <PixelSprite map={HEART} scale={6} />
                  </span>
                  <h3 className="font-pixel text-p14 text-green pixel-lead">MESSAGE SENT!</h3>
                  <p className="font-body text-xl text-dim">
                    Thanks for reaching out. I&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Dialog-box header */}
                  <div className="flex items-center gap-2 pb-4 border-b-4 border-line">
                    <span className="w-2 h-2 bg-pink" />
                    <span className="font-pixel text-p8 uppercase text-paper tracking-wider">
                      New Message
                    </span>
                    <span className="ml-auto font-pixel text-p8 text-dimmer animate-pixel-blink">
                      &#9654;
                    </span>
                  </div>

                  <div>
                    <label htmlFor="c-name" className="block font-pixel text-p8 uppercase text-dim mb-2">
                      Name
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('name')}
                      disabled={sending}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block font-pixel text-p8 uppercase text-dim mb-2">
                      Email
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('email')}
                      disabled={sending}
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block font-pixel text-p8 uppercase text-dim mb-2">
                      Message
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      placeholder="Tell me about your project..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      className={`${inputClass('message')} resize-none`}
                      rows={5}
                      disabled={sending}
                      required
                    />
                  </div>

                  {/* Spam honeypot — bots fill this, humans never see it */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    aria-hidden="true"
                  />

                  {status === 'error' && (
                    <div
                      className="flex items-start gap-3 p-3 border-4 border-pink font-body text-lg"
                      style={{ background: 'rgba(255,77,157,0.10)', color: '#ff4d9d' }}
                      role="alert"
                    >
                      <AlertTriangle size={16} strokeWidth={3} className="mt-1 flex-shrink-0" />
                      <span className="min-w-0">
                        <span className="block font-pixel text-p8 uppercase mb-1.5">Send failed</span>
                        <span className="block leading-snug break-words">{errorMessage}</span>
                        <button
                          type="button"
                          onClick={openMailClient}
                          className="mt-2 underline text-cyan"
                        >
                          Email me directly instead
                        </button>
                      </span>
                    </div>
                  )}

                  <PixelButton
                    type="submit"
                    color="#3de1ff"
                    className="w-full !justify-center"
                    disabled={sending}
                    style={sending ? { opacity: 0.6, cursor: 'wait' } : undefined}
                  >
                    {sending ? (
                      <>
                        Sending
                        <span className="animate-pixel-blink">...</span>
                      </>
                    ) : isRelayConfigured ? (
                      <>
                        Send Message
                        <Send size={13} strokeWidth={3} />
                      </>
                    ) : (
                      <>
                        Open in Mail App
                        <Mail size={13} strokeWidth={3} />
                      </>
                    )}
                  </PixelButton>

                  {!isRelayConfigured && (
                    <p className="font-body text-base text-dimmer leading-snug">
                      Direct sending is not configured yet, so this opens your mail app with the
                      message pre-filled.
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
