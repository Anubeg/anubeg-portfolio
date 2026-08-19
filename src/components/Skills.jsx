import React from 'react'
import { motion } from 'framer-motion'
import { SectionLabel, PixelHeading, PixelSubtext } from './PixelUI'

const skillCategories = [
  {
    title: 'Frontend',
    color: '#3de1ff',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    color: '#b06bff',
    skills: ['PHP', 'Laravel', 'WordPress'],
  },
  {
    title: 'Programming',
    color: '#4dff9e',
    skills: ['Python', 'Java / Kotlin', 'C#', 'C'],
  },
  {
    title: 'Database',
    color: '#ffd53d',
    skills: ['MySQL', 'MongoDB', 'Oracle SQL'],
  },
  {
    title: 'ML & Scraping',
    color: '#ff8a3d',
    skills: [
      'Machine Learning',
      'Web Scraping',
      'Beautiful Soup',
      'Crawl4AI',
      'Data Extraction',
      'Automation Workflows',
      'Prompt Engineering',
      'AI Tools',
    ],
  },
  {
    title: 'QA & Testing',
    color: '#ff4d9d',
    skills: ['QA Testing', 'Postman', 'Test Automation', 'API Testing'],
  },
  {
    title: 'Tools & Design',
    color: '#f2eeff',
    skills: ['Git', 'Firebase', 'Android Studio', 'Figma', 'Docker', 'Adobe Photoshop', 'Premiere Pro'],
  },
]

function SkillCard({ category, index }) {
  return (
    <motion.div
      className="border-4 border-line bg-surface pixel-lift"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      style={{ boxShadow: '8px 8px 0 0 #08060f' }}
    >
      {/* Retro window title bar */}
      <div
        className="flex items-center justify-between gap-2 px-3 py-2 border-b-4 border-ink"
        style={{ background: category.color }}
      >
        <h3 className="font-pixel text-p8 text-ink uppercase truncate">{category.title}</h3>
        <span className="flex gap-1 flex-shrink-0" aria-hidden="true">
          <i className="block w-2 h-2 bg-ink opacity-40" />
          <i className="block w-2 h-2 bg-ink opacity-40" />
          <i className="block w-2 h-2 bg-ink" />
        </span>
      </div>

      {/* Skill chips */}
      <div className="p-4 flex flex-wrap gap-2">
        {category.skills.map((skill, i) => (
          <motion.span
            key={skill}
            className="border-2 px-2 py-1 font-body text-lg leading-none transition-colors duration-100"
            style={{
              borderColor: `${category.color}66`,
              color: category.color,
              background: `${category.color}14`,
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 + i * 0.03, duration: 0.25 }}
            whileHover={{
              backgroundColor: category.color,
              color: '#08060f',
              y: -2,
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionLabel color="#b06bff">Skills</SectionLabel>

        <PixelHeading className="mb-5">Technologies I work with</PixelHeading>
        <PixelSubtext className="mb-12 max-w-xl">
          A curated set of tools and technologies I use to build modern applications.
        </PixelSubtext>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.title} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
