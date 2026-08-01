import { motion } from 'framer-motion'
import { experience, certifications, projects, skills } from '../data/portfolioData'
import styles from './Experience.module.css'

const toolCount = skills.reduce((total, group) => total + group.items.length, 0)

const stats = [
  { value: projects.length, label: 'Projects shipped' },
  { value: toolCount, label: 'Tools & languages' },
  { value: skills.length, label: 'Skill domains' },
  { value: certifications.length, label: 'Certifications' }
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          Where the time went
        </motion.h2>

        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.timeline}>
              {experience.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  className={styles.entry}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                >
                  <div className={styles.markerCol}>
                    <motion.span
                      className={styles.marker}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                    />
                    {index < experience.length - 1 && <span className={styles.line} />}
                  </div>

                  <div className={styles.card}>
                    <span className={styles.period}>{entry.period}</span>
                    <h3 className={styles.role}>{entry.role}</h3>
                    <p className={styles.org}>{entry.org}</p>
                    <ul className={styles.points}>
                      {entry.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className={styles.certs}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className={styles.certsLabel}>Certifications</span>
              <ul className={styles.certsList}>
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <span className={styles.certName}>{cert.name}</span>
                    <span className={styles.certIssuer}>{cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.aside
            className={styles.sidebar}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Quick stats"
          >
            <span className={styles.sidebarLabel}>At a glance</span>
            <ul className={styles.statList}>
              {stats.map((stat, index) => (
                <motion.li
                  key={stat.label}
                  className={styles.statRow}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 + 0.15 }}
                >
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
