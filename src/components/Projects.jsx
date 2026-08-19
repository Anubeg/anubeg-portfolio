import React from 'react'
import { motion } from 'framer-motion'
import { Github, ArrowUpRight } from 'lucide-react'
import { SectionLabel, PixelHeading } from './PixelUI'

const projects = [
  {
    title: 'Job Portal Website',
    description: 'Designed and developed a full-featured job portal platform with authentication, admin management, and job listing systems.',
    tags: ['Laravel', 'PHP', 'MySQL'],
    color: '#3de1ff',
    github: 'https://github.com/Anubeg',
    category: 'Full-Stack',
  },
  {
    title: 'MealMate Food Management App',
    description: 'Created a mobile application for meal tracking and food inventory management with real-time Firebase sync.',
    tags: ['Android Studio', 'Java', 'Firebase'],
    color: '#ffd53d',
    github: 'https://github.com/Anubeg',
    category: 'Mobile',
  },
  {
    title: 'Hospital Management System',
    description: 'Built a hybrid relational and document-based database management system for healthcare operations.',
    tags: ['Oracle SQL', 'MongoDB'],
    color: '#4dff9e',
    github: 'https://github.com/Anubeg',
    category: 'Database',
  },
  {
    title: 'Air Quality Detection ML Model',
    description: 'Developed a machine learning model to predict air quality levels using environmental datasets and classification algorithms.',
    tags: ['Python', 'Machine Learning'],
    color: '#ff8a3d',
    github: 'https://github.com/Anubeg',
    category: 'ML',
  },
  {
    title: 'Secure Login System',
    description: 'Implemented a secure authentication system with enhanced frontend validation and security handling.',
    tags: ['PHP', 'JavaScript'],
    color: '#ff4d9d',
    github: 'https://github.com/Anubeg',
    category: 'Security',
  },
  {
    title: 'E-commerce Website',
    description: 'Built a responsive e-commerce website with product and content management functionality using WordPress.',
    tags: ['WordPress'],
    color: '#b06bff',
    github: 'https://github.com/Anubeg',
    category: 'Web',
  },
]

function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="group border-4 border-line bg-surface flex flex-col pixel-lift"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      style={{ boxShadow: '8px 8px 0 0 #08060f' }}
    >
      {/* Solid colour bar — the cabinet marquee */}
      <div className="h-2 w-full" style={{ background: project.color }} />

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            <span
              className="inline-block border-2 px-2 py-1 mb-3 font-pixel text-p8 uppercase leading-none"
              style={{
                borderColor: project.color,
                color: project.color,
                background: `${project.color}1a`,
              }}
            >
              {project.category}
            </span>
            <h3 className="font-pixel text-p10 text-paper pixel-lead break-words">
              {project.title}
            </h3>
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="w-9 h-9 border-2 border-line text-dim flex items-center justify-center flex-shrink-0 transition-colors duration-100 hover:text-ink"
            style={{ background: '#241d52' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = project.color
              e.currentTarget.style.borderColor = project.color
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#241d52'
              e.currentTarget.style.borderColor = '#4a3f9e'
            }}
          >
            <Github size={15} strokeWidth={3} />
          </a>
        </div>

        {/* Description */}
        <p className="font-body text-lg leading-snug text-dim mb-5 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border-2 border-line px-2 py-1 font-body text-base leading-none text-dim"
              style={{ background: '#1c1740' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <SectionLabel color="#ffd53d">Projects</SectionLabel>

        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <PixelHeading>Featured work</PixelHeading>

          <motion.a
            href="https://github.com/Anubeg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-pixel text-p8 uppercase text-cyan transition-colors duration-100 hover:text-yellow"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            View all on GitHub
            <ArrowUpRight size={13} strokeWidth={3} />
          </motion.a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
