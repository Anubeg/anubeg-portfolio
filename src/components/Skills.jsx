import React from 'react'
import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Frontend',
    color: '#00d4ff',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    color: '#a855f7',
    skills: ['PHP', 'Laravel', 'WordPress'],
  },
  {
    title: 'Programming',
    color: '#06b6d4',
    skills: ['Python', 'Java / Kotlin', 'C#', 'C'],
  },
  {
    title: 'Database',
    color: '#00ff88',
    skills: ['MySQL', 'MongoDB', 'Oracle SQL'],
  },
  {
    title: 'ML & Scraping',
    color: '#f59e0b',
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
    color: '#f43f5e',
    skills: ['QA Testing', 'Postman', 'Test Automation', 'API Testing'],
  },
  {
    title: 'Tools & Design',
    color: '#ec4899',
    skills: ['Git', 'Firebase', 'Android Studio', 'Figma', 'Docker', 'Adobe Photoshop', 'Premiere Pro'],
  },
]

function SkillCard({ category, index }) {
  return (
    <motion.div
      className="glass-card p-6 rounded-2xl group relative overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -6 }}
    >
      {/* Gradient corner glow */}
      <div
        className="absolute top-0 right-0 w-28 h-28 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
        style={{ background: category.color }}
      />

      {/* Category header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-2 h-6 rounded-full"
          style={{ background: `linear-gradient(to bottom, ${category.color}, transparent)` }}
        />
        <h3 className="text-white font-semibold text-sm tracking-wide">{category.title}</h3>
      </div>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill, i) => (
          <motion.span
            key={skill}
            className="skill-tag px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{
              background: `${category.color}10`,
              border:     `1px solid ${category.color}25`,
              color:      `${category.color}cc`,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 + i * 0.04, duration: 0.4 }}
            whileHover={{
              background:  `${category.color}20`,
              borderColor: `${category.color}60`,
              color:       '#ffffff',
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
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-[1px] w-8" style={{ background: '#00d4ff' }} />
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#00d4ff' }}>
            Skills
          </span>
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          Technologies I work with
        </motion.h2>
        <motion.p
          className="mb-14 max-w-xl"
          style={{ color: '#6a8898' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          A curated set of tools and technologies I use to build modern applications.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.title} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
