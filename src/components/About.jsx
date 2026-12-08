import { motion } from 'framer-motion'
import { about, personal } from '../data/portfolioData'
import styles from './About.module.css'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className={`container ${styles.wide}`}>
        <div className={styles.grid}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className={styles.portraitCol}
          >
            <div className={styles.portraitFrame}>
              <img
                src={personal.portrait}
                alt={`Portrait of ${personal.name}`}
                width="440"
                height="550"
                loading="lazy"
                decoding="async"
              />
            </div>
            <ul className={styles.facts}>
              {about.facts.map((fact) => (
                <li key={fact.label}>
                  <span className={styles.factLabel}>{fact.label}</span>
                  <span className={styles.factValue}>{fact.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className={styles.textCol}>
            <motion.p
              className="eyebrow"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {about.heading}
            </motion.p>
            <motion.h2
              className="section-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              Full stack, with a design habit.
            </motion.h2>

            <div className={styles.paragraphs}>
              {about.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
