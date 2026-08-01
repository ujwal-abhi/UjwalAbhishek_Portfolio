import { motion, AnimatePresence } from 'framer-motion'
import styles from './Loader.module.css'

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.loader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.mark}>
            <svg viewBox="0 0 32 32" className={styles.markSvg}>
              <motion.path
                d="M16 5 L26 11 V21 L16 27 L6 21 V11 Z"
                fill="none"
                stroke="url(#loaderGradient)"
                strokeWidth="1.4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <defs>
                <linearGradient id="loaderGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E3A76F" />
                  <stop offset="100%" stopColor="#8C7AE6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <motion.p
            className={styles.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Ujwal Abhishek
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
