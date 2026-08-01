import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import { personal } from '../data/portfolioData'
import MagneticButton from './MagneticButton'
import styles from './Hero.module.css'

const Scene3D = lazy(() => import('./scene/Scene3D'))

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 }
  }
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}

export default function Hero() {
  const [sceneTouched, setSceneTouched] = useState(false)

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.particlesBg} aria-hidden="true" />

      <div className={`${styles.inner} container`}>
        <motion.div
          className={styles.content}
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={item} className="eyebrow">
            {personal.location}
          </motion.p>

          <motion.h1 variants={item} className={styles.name}>
            {personal.name}
          </motion.h1>

          <motion.p variants={item} className={styles.title}>
            {personal.title} <span className={styles.dividerDot}>/</span>{' '}
            {personal.roles.join(' · ')}
          </motion.p>

          <motion.p variants={item} className={styles.tagline}>
            {personal.tagline}
          </motion.p>

          <motion.div variants={item} className={styles.actions}>
            <MagneticButton
              as="a"
              href="#projects"
              variant="primary"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View projects
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              variant="secondary"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Get in touch
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.sceneWrap}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onPointerDown={() => setSceneTouched(true)}
        >
          <Suspense fallback={<div className={styles.sceneFallback} aria-hidden="true" />}>
            <Scene3D />
          </Suspense>

          <motion.span
            className={styles.dragHint}
            initial={{ opacity: 0 }}
            animate={{ opacity: sceneTouched ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            aria-hidden="true"
          >
            Drag to rotate
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
