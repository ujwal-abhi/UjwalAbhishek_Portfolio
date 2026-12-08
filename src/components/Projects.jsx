import { motion } from 'framer-motion'
import { projects, personal } from '../data/portfolioData'
import ProjectCard from './ProjectCard'
import MagneticButton from './MagneticButton'
import styles from './Projects.module.css'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Things I've built
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          A mix of civic tech, AI-assisted tools, and interfaces built to solve one
          problem clearly rather than many problems vaguely.
        </motion.p>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          className={styles.more}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <MagneticButton
            as="a"
            href={personal.github}
            target="_blank"
            rel="noreferrer noopener"
            variant="secondary"
          >
            See more projects on GitHub ↗
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
