import { personal, nav } from '../data/portfolioData'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.brandBlock}>
          <button className={styles.brand} onClick={() => goTo('home')} data-cursor-hover>
            {personal.name}
          </button>
          <p className={styles.tagline}>Built from scratch, section by section.</p>
        </div>

        <ul className={styles.navList}>
          {nav.map((item) => (
            <li key={item.id}>
              <button onClick={() => goTo(item.id)} data-cursor-hover>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <p className={styles.copy}>
          © {year} {personal.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
