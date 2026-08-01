import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData'
import CategoryIcon from './CategoryIcon'
import styles from './Skills.module.css'

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }
  })
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Skills
        </motion.p>
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Tools I reach for
        </motion.h2>
        <motion.p
          className="section-sub"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '3rem' }}
        >
          A working set built across web, mobile and backend — grouped by where I use it most.
        </motion.p>

        <div className={styles.grid}>
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              className={styles.card}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={cardVariants}
              whileHover={{ y: -6 }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.iconWrap}>
                  <CategoryIcon category={group.category} />
                </span>
                <h3 className={styles.cardTitle}>{group.category}</h3>
              </div>

              <ul className={styles.list}>
                {group.items.map((skill) => (
                  <li key={skill.name} className={styles.listItem}>
                    <div className={styles.listItemHead}>
                      <span>{skill.name}</span>
                      <span className={styles.level}>{skill.level}%</span>
                    </div>
                    <div className={styles.barTrack}>
                      <motion.div
                        className={styles.barFill}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
