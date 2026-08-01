import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { nav, personal } from '../data/portfolioData'
import { useActiveSection } from '../hooks/useActiveSection'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(nav.map((item) => item.id))

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function goTo(id) {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className={`${styles.nav} container`} aria-label="Primary">
        <button
          className={styles.brand}
          onClick={() => goTo('home')}
          data-cursor-hover
          aria-label="Go to top"
        >
          UA<span className={styles.brandDot}>.</span>
        </button>

        <ul className={styles.links}>
          {nav.map((item) => (
            <li key={item.id}>
              <button
                className={`${styles.link} ${activeId === item.id ? styles.linkActive : ''}`}
                onClick={() => goTo(item.id)}
                data-cursor-hover
                aria-current={activeId === item.id ? 'true' : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${personal.email}`}
          className={styles.cta}
          data-cursor-hover
        >
          Say hello
        </a>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          data-cursor-hover
        >
          <span className={menuOpen ? styles.barOpen1 : styles.bar} />
          <span className={menuOpen ? styles.barOpen2 : styles.bar} />
        </button>
      </nav>

      {menuOpen && (
        <motion.ul
          className={styles.mobileMenu}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          {nav.map((item) => (
            <li key={item.id}>
              <button onClick={() => goTo(item.id)}>{item.label}</button>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.header>
  )
}
