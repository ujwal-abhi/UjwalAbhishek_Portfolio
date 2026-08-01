import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import styles from './MagneticButton.module.css'

/**
 * A button/link that leans gently toward the cursor when hovered.
 * Falls back to a normal static element on touch devices.
 */
export default function MagneticButton({
  as: Component = 'button',
  children,
  variant = 'primary',
  className = '',
  strength = 18,
  ...rest
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.5 })

  function handleMouseMove(event) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = event.clientX - (rect.left + rect.width / 2)
    const relY = event.clientY - (rect.top + rect.height / 2)
    x.set((relX / rect.width) * strength)
    y.set((relY / rect.height) * strength)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  const MotionComponent = motion(Component)

  return (
    <MotionComponent
      ref={ref}
      className={`${styles.button} ${styles[variant]} ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      data-cursor-hover
      {...rest}
    >
      <span className={styles.label}>{children}</span>
    </MotionComponent>
  )
}
