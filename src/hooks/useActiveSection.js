import { useEffect, useState } from 'react'

/**
 * Watches a list of section ids and returns whichever is most visible
 * in the viewport right now, for nav highlighting.
 */
export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0])

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      // Trigger line sits 40% down the viewport: a section is "active" as soon
      // as it reaches that line, and stays active until the next one does.
      { rootMargin: '0px 0px -60% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionIds])

  return active
}
