import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    company: 'MISUMI Nepal',
    logo: 'M',
    logoColor: '#6366f1',
    location: 'Pokhara, Nepal',
    roles: [
      {
        title: 'Associate Machine Learning Developer',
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
    logoColor: '#10b981',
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
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.2, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Timeline dot */}
      <div className="absolute left-6 top-8 z-10">
        <motion.div
          className="w-3 h-3 rounded-full border-2"
          style={{
            background: experience.logoColor,
            borderColor: experience.logoColor,
            boxShadow: `0 0 12px ${experience.logoColor}60`,
          }}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
        />
      </div>

      <div className="ml-16">
        {/* Company header */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${experience.logoColor}30, ${experience.logoColor}10)`,
              border: `1px solid ${experience.logoColor}30`,
            }}
          >
            {experience.logo}
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">{experience.company}</h3>
            <div className="flex items-center gap-1 text-[#444444] text-xs mt-0.5">
              <MapPin size={10} />
              {experience.location}
            </div>
          </div>
        </div>

        {/* Roles */}
        <div className="space-y-4">
          {experience.roles.map((role, ri) => (
            <motion.div
              key={role.title}
              className="glass-card p-5 rounded-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 + ri * 0.1 + 0.2, duration: 0.6 }}
              whileHover={{ y: -3 }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white font-semibold text-sm">{role.title}</h4>
                    {role.current && (
                      <span
                        className="px-2 py-0.5 rounded-full text-xs"
                        style={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          border: '1px solid rgba(16, 185, 129, 0.3)',
                          color: '#10b981',
                        }}
                      >
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-[#444444] text-xs">
                    <Calendar size={10} />
                    {role.period}
                    <span className="w-1 h-1 rounded-full bg-[#333333]" />
                    {role.type}
                  </div>
                </div>
              </div>

              <ul className="space-y-2">
                {role.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#666666] text-sm">
                    <span
                      className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: experience.logoColor }}
                    />
                    {resp}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-8 blur-3xl"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-[1px] w-8 bg-[#6366f1]" />
          <span className="text-[#6366f1] text-sm font-medium tracking-widest uppercase">Experience</span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          Where I've worked
        </motion.h2>
        <motion.p
          className="text-[#555555] mb-14 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          My professional journey in technology and development.
        </motion.p>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[29px] top-8 bottom-8 w-[1px] timeline-line" />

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
