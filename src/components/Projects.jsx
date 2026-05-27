import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Job Portal Website',
    description: 'Designed and developed a full-featured job portal platform with authentication, admin management, and job listing systems.',
    tags: ['Laravel', 'PHP', 'MySQL'],
    color: '#6366f1',
    featured: true,
    github: 'https://github.com/Anubeg',
    category: 'Full-Stack',
  },
  {
    title: 'MealMate Food Management App',
    description: 'Created a mobile application for meal tracking and food inventory management with real-time Firebase sync.',
    tags: ['Android Studio', 'Java', 'Firebase'],
    color: '#f59e0b',
    featured: true,
    github: 'https://github.com/Anubeg',
    category: 'Mobile',
  },
  {
    title: 'Hospital Management System',
    description: 'Built a hybrid relational and document-based database management system for healthcare operations.',
    tags: ['Oracle SQL', 'MongoDB'],
    color: '#10b981',
    featured: false,
    github: 'https://github.com/Anubeg',
    category: 'Database',
  },
  {
    title: 'Air Quality Detection ML Model',
    description: 'Developed a machine learning model to predict air quality levels using environmental datasets and classification algorithms.',
    tags: ['Python', 'Machine Learning'],
    color: '#06b6d4',
    featured: false,
    github: 'https://github.com/Anubeg',
    category: 'ML',
  },
  {
    title: 'Secure Login System',
    description: 'Implemented a secure authentication system with enhanced frontend validation and security handling.',
    tags: ['PHP', 'JavaScript'],
    color: '#ec4899',
    featured: false,
    github: 'https://github.com/Anubeg',
    category: 'Security',
  },
  {
    title: 'E-commerce Website',
    description: 'Built a responsive e-commerce website with product and content management functionality using WordPress.',
    tags: ['WordPress'],
    color: '#8b5cf6',
    featured: false,
    github: 'https://github.com/Anubeg',
    category: 'Web',
  },
]

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="group relative glass-card rounded-2xl overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8 }}
    >
      {/* Gradient accent top */}
      <div
        className="h-[2px] w-full transition-all duration-500"
        style={{
          background: hovered
            ? `linear-gradient(90deg, transparent, ${project.color}, transparent)`
            : `linear-gradient(90deg, transparent, ${project.color}40, transparent)`,
        }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div
              className="px-2.5 py-1 rounded-lg text-xs font-medium mb-3 inline-block"
              style={{
                background: `${project.color}15`,
                border: `1px solid ${project.color}30`,
                color: project.color,
              }}
            >
              {project.category}
            </div>
            <h3 className="text-white font-bold text-lg leading-tight">{project.title}</h3>
          </div>
          <motion.div
            className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#555555] hover:text-white transition-colors"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <Github size={14} />
            </a>
          </motion.div>
        </div>

        {/* Description */}
        <p className="text-[#666666] text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-xs font-medium"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                color: '#666666',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Hover glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${project.color}06, transparent 70%)`,
        }}
      />
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-5 blur-3xl"
        style={{ background: 'radial-gradient(ellipse, #6366f1, #8b5cf6, transparent)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-[1px] w-8 bg-[#6366f1]" />
          <span className="text-[#6366f1] text-sm font-medium tracking-widest uppercase">Projects</span>
        </motion.div>

        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            Featured work
          </motion.h2>
          <motion.a
            href="https://github.com/Anubeg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#6366f1] text-sm hover:text-white transition-colors group"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            View all on GitHub
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
