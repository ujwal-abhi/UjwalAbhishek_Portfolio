import { motion } from 'framer-motion'
import styles from './ProjectCard.module.css'

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className={styles.media}>
        <img
          src={project.logo}
          alt={`${project.name} logo`}
          className={styles.mediaImg}
          width="1024"
          height="1024"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{project.name}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.techList}>
          {project.tech.map((t) => (
            <li key={t} className={styles.badge}>
              {t}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
            className={styles.actionLink}
            data-cursor-hover
          >
            GitHub ↗
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className={`${styles.actionLink} ${styles.actionPrimary}`}
              data-cursor-hover
            >
              Live demo ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
