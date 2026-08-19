import React from 'react'
import { GraduationCap, Calendar, Award } from 'lucide-react'
import PixelSprite, { STAR } from './PixelSprite'
import { PixelPanel, SectionLabel, PixelHeading, PixelSubtext, PixelIconBox } from './PixelUI'

const educationData = [
  {
    degree: 'BSc (Hons) Computer Systems Engineering',
    institution: 'International School of Management and Technology (ISMT)',
    location: 'Pokhara, Nepal',
    year: '2025',
    type: "Bachelor's Degree",
    color: '#3de1ff',
    icon: GraduationCap,
    description: 'Comprehensive study of computer systems, software engineering, and modern development practices.',
  },
  {
    degree: '+2 Management',
    institution: 'Higher Secondary Education',
    location: 'Nepal',
    year: '2020',
    type: 'Secondary Education',
    color: '#b06bff',
    icon: Award,
    description: 'Foundation studies in management and Computer sciences.',
  },
  {
    degree: 'SEE (Secondary Education Examination)',
    institution: 'National Education System',
    location: 'Nepal',
    year: '2018',
    type: 'Basic Education',
    color: '#4dff9e',
    icon: Award,
    description: 'Completion of foundational national curriculum.',
  },
]

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionLabel color="#ff8a3d">Education</SectionLabel>

        <PixelHeading className="mb-5">Academic background</PixelHeading>
        <PixelSubtext className="mb-12 max-w-xl">
          My formal education and academic achievements.
        </PixelSubtext>

        <div className="grid md:grid-cols-3 gap-7">
          {educationData.map((edu, index) => (
            <PixelPanel
              key={edu.degree}
              color={edu.color}
              className="p-5 flex flex-col pixel-lift"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
            >
              {/* Icon + unlocked-achievement star */}
              <div className="flex items-start justify-between mb-5">
                <PixelIconBox color={edu.color} size="w-12 h-12">
                  <edu.icon size={20} strokeWidth={3} />
                </PixelIconBox>
                <span className="animate-pixel-twinkle" title="Completed">
                  <PixelSprite map={STAR} scale={3} />
                </span>
              </div>

              <span
                className="inline-block self-start border-2 px-2 py-1 mb-3 font-pixel text-p8 uppercase leading-none"
                style={{
                  borderColor: edu.color,
                  color: edu.color,
                  background: `${edu.color}1a`,
                }}
              >
                {edu.type}
              </span>

              <h3 className="font-pixel text-p10 text-paper pixel-lead mb-3 break-words">
                {edu.degree}
              </h3>

              <p className="font-body text-lg text-dim leading-snug mb-2">{edu.institution}</p>
              <p className="font-body text-lg text-dimmer leading-snug mb-5 flex-1">
                {edu.description}
              </p>

              <div className="flex items-center gap-2 font-body text-lg text-dim pt-3 border-t-4 border-line">
                <Calendar size={12} strokeWidth={3} />
                {edu.year}
                <span className="w-1.5 h-1.5 bg-line" />
                {edu.location}
              </div>
            </PixelPanel>
          ))}
        </div>
      </div>
    </section>
  )
}
