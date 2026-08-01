import { useEffect, useRef, useState } from 'react'
import styles from './TapRipple.module.css'

let idCounter = 0
const MAX_RIPPLES = 6 // safety cap so a rapid flurry of taps can't pile up indefinitely

/**
 * The custom cursor only makes sense for a mouse — there's no persistent
 * "pointer" on a touchscreen. This is the touch equivalent: a brief ring
 * that expands from each tap, giving the same tactile, considered feel
 * as the cursor's hover ring, without requiring a pointer to exist.
 */
export default function TapRipple() {
  const [ripples, setRipples] = useState([])
  const timeouts = useRef(new Set())

  useEffect(() => {
    function handleTouchStart(event) {
      const touch = event.touches && event.touches[0]
      if (!touch) return

      const id = idCounter++
      setRipples((prev) => {
        const next = [...prev, { id, x: touch.clientX, y: touch.clientY }]
        return next.length > MAX_RIPPLES ? next.slice(next.length - MAX_RIPPLES) : next
      })

      const timeoutId = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
        timeouts.current.delete(timeoutId)
      }, 600)
      timeouts.current.add(timeoutId)
    }

    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      timeouts.current.forEach((id) => window.clearTimeout(id))
      timeouts.current.clear()
    }
  }, [])

  return (
    <div className={styles.wrapper} aria-hidden="true">
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={styles.ripple}
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </div>
  )
}
