import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import styles from './CustomCursor.module.css'

const HOVER_SELECTOR = 'a, button, input, textarea, [data-cursor-hover]'

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { damping: 30, stiffness: 400, mass: 0.4 })
  const springY = useSpring(cursorY, { damping: 30, stiffness: 400, mass: 0.4 })
  const ringX = useSpring(cursorX, { damping: 22, stiffness: 180, mass: 0.6 })
  const ringY = useSpring(cursorY, { damping: 22, stiffness: 180, mass: 0.6 })
  const rafId = useRef(null)

  useEffect(() => {
    function handleMove(event) {
      setIsVisible(true)
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)

      if (rafId.current) cancelAnimationFrame(rafId.current)
      rafId.current = requestAnimationFrame(() => {
        const target = event.target
        setIsHovering(Boolean(target.closest && target.closest(HOVER_SELECTOR)))
      })
    }
    function handleLeave() {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [cursorX, cursorY])

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <motion.div
        className={styles.dot}
        style={{ x: springX, y: springY, opacity: isVisible ? 1 : 0 }}
      />
      <motion.div
        className={`${styles.ring} ${isHovering ? styles.ringHover : ''}`}
        style={{ x: ringX, y: ringY, opacity: isVisible ? 1 : 0 }}
      />
    </div>
  )
}
