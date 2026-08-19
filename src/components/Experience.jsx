import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import { PixelPanel, SectionLabel, PixelHeading, PixelSubtext, PixelBullet, PixelDot } from './PixelUI'

const experiences = [
  {
    company: 'MISUMI Nepal',
    logo: 'M',
    logoColor: '#3de1ff',
    location: 'Pokhara, Nepal',
    roles: [
      {
        title: 'Machine Learning Developer',
        period: 'Dec 2025 – Present',
        type: 'Full-time',
        current: true,
        responsibilities: [
          'Working on large-scale web scraping systems',
          'Building automation workflows',
          'Extracting and processing structured web data',
          'Supporting AI/ML-related development tasks',
          'Backend data handling and optimization',
        ],
      },
      {
        title: 'Machine Learning Developer Intern',
        period: 'Sep 2025 – Dec 2025',
        type: 'Internship',
        current: false,
        responsibilities: [
          'Assisted in machine learning workflows',
          'Worked on data extraction and preprocessing',
          'Supported scraping and automation projects',
          'Collaborated with development teams',
        ],
      },
    ],
  },
  {
    company: 'Tuki Soft Pvt. Ltd',
    logo: 'T',
    logoColor: '#4dff9e',
    location: 'Nepal',
    roles: [
      {
        title: 'Laravel Developer Intern',
        period: 'Sep 2024 – Oct 2024',
        type: 'Internship',
        current: false,
        responsibilities: [
          'Developed Laravel-based web applications',
          'Worked with MySQL backend systems',
          'Improved frontend UI using Blade and JavaScript',
          'Debugged and optimized application features',
        ],
      },
    ],
  },
]

function ExperienceCard({ experience, index }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      {/* Quest marker — a square node on the rail */}
      <div className="absolute left-4 top-4 z-10">
        <motion.span
          className="block w-4 h-4 border-4 border-ink"
          style={{ background: experience.logoColor }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.2, duration: 0.2 }}
        />
      </div>

      <div className="ml-14 md:ml-16">
        {/* Company header */}
        <div className="flex items-center gap-4 mb-5">
          <span
            className="w-12 h-12 border-4 border-ink flex items-center justify-center font-pixel text-p16 text-ink flex-shrink-0"
            style={{ background: experience.logoColor }}
          >
            {experience.logo}
          </span>
          <div className="min-w-0">
            <h3 className="font-pixel text-p10 md:text-p12 text-paper break-words">
              {experience.company}
            </h3>
            <div className="flex items-center gap-1.5 font-body text-lg text-dimmer mt-1">
              <MapPin size={12} strokeWidth={3} />
              {experience.location}
            </div>
          </div>
        </div>

        {/* Roles */}
        <div className="space-y-5">
          {experience.roles.map((role, ri) => (
            <PixelPanel
              key={role.title}
              color={experience.logoColor}
              className="p-5 pixel-lift"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + ri * 0.08 + 0.15, duration: 0.4 }}
            >
              <div className="mb-4">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <h4 className="font-pixel text-p10 text-paper pixel-lead">{role.title}</h4>
                  {role.current && (
                    <span
                      className="inline-flex items-center gap-2 border-2 border-green px-2 py-1 font-pixel text-p8 uppercase"
                      style={{ background: 'rgba(77,255,158,0.10)', color: '#4dff9e' }}
                    >
                      <PixelDot color="#4dff9e" />
                      Current
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 font-body text-lg text-dim flex-wrap">
                  <Calendar size={12} strokeWidth={3} />
                  {role.period}
                  <span className="w-1.5 h-1.5 bg-line" />
                  {role.type}
                </div>
              </div>

              <ul className="space-y-2">
                {role.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 font-body text-lg text-dim leading-snug">
                    <PixelBullet color={experience.logoColor} />
                    {resp}
                  </li>
                ))}
              </ul>
            </PixelPanel>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionLabel color="#4dff9e">Experience</SectionLabel>

        <PixelHeading className="mb-5">Where I&apos;ve worked</PixelHeading>
        <PixelSubtext className="mb-12 max-w-xl">
          My professional journey in technology and development.
        </PixelSubtext>

        <div className="relative">
          {/* Dashed pixel rail instead of a gradient line */}
          <div
            className="absolute left-[22px] top-6 bottom-6 w-1"
            style={{
              backgroundImage: 'repeating-linear-gradient(180deg, #4a3f9e 0 6px, transparent 6px 12px)',
            }}
          />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <ExperienceCard key={exp.company} experience={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
