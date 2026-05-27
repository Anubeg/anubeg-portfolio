import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Award } from 'lucide-react'

const educationData = [
  {
    degree: 'BSc (Hons) Computer Systems Engineering',
    institution: 'International School of Management and Technology (ISMT)',
    location: 'Pokhara, Nepal',
    year: '2025',
    type: 'Bachelor\'s Degree',
    color: '#6366f1',
    icon: GraduationCap,
    description: 'Comprehensive study of computer systems, software engineering, and modern development practices.',
  },
  {
    degree: '+2 Management',
    institution: 'Higher Secondary Education',
    location: 'Nepal',
    year: '2020',
    type: 'Secondary Education',
    color: '#8b5cf6',
    icon: Award,
    description: 'Foundation studies in management and Computer sciences.',
  },
  {
    degree: 'SEE (Secondary Education Examination)',
    institution: 'National Education System',
    location: 'Nepal',
    year: '2018',
    type: 'Basic Education',
    color: '#06b6d4',
    icon: Award,
    description: 'Completion of foundational national curriculum.',
  },
]

export default function Education() {
  return (
    <section id="education" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />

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
          <span className="text-[#6366f1] text-sm font-medium tracking-widest uppercase">Education</span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          Academic background
        </motion.h2>
        <motion.p
          className="text-[#555555] mb-14 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          My formal education and academic achievements.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className="glass-card p-6 rounded-2xl group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -6 }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                style={{
                  background: `${edu.color}15`,
                  border: `1px solid ${edu.color}30`,
                }}
              >
                <edu.icon size={22} style={{ color: edu.color }} />
              </div>

              {/* Type badge */}
              <span
                className="px-2.5 py-1 rounded-lg text-xs font-medium mb-3 inline-block"
                style={{
                  background: `${edu.color}10`,
                  border: `1px solid ${edu.color}25`,
                  color: edu.color,
                }}
              >
                {edu.type}
              </span>

              {/* Degree */}
              <h3 className="text-white font-bold text-base mb-2 leading-tight">{edu.degree}</h3>

              {/* Institution */}
              <p className="text-[#555555] text-sm mb-3">{edu.institution}</p>

              {/* Description */}
              <p className="text-[#444444] text-xs leading-relaxed mb-4">{edu.description}</p>

              {/* Year */}
              <div className="flex items-center gap-2 text-[#333333] text-xs">
                <Calendar size={10} />
                {edu.year} · {edu.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
