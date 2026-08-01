import { useEffect, useRef } from 'react'

/**
 * Tracks scroll progress (0..1 across the whole document) in a ref,
 * updated on scroll without triggering React re-renders — meant to be
 * read inside an R3F useFrame loop or similar imperative consumer.
 */
export function useScrollProgress() {
  const progress = useRef(0)

  useEffect(() => {
    function handleScroll() {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}
