import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { personal } from '../data/portfolioData'
import ContactIcon from './ContactIcon'
import MagneticButton from './MagneticButton'
import styles from './Contact.module.css'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sent

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
    setStatus('sent')
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.grid}>
          <div>
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Contact
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Let's talk
            </motion.h2>
            <motion.p
              className="section-sub"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ marginBottom: '2.25rem' }}
            >
              Open to internships, full stack, frontend and Android roles, and interesting
              collaborations. The form opens your email client with everything
              pre-filled — or reach me directly below.
            </motion.p>

            <ul className={styles.contactList}>
              <li>
                <a href={`mailto:${personal.email}`} data-cursor-hover>
                  <ContactIcon name="mail" />
                  {personal.email}
                </a>
              </li>
              <li>
                <a href={`tel:${personal.phone.replace(/\s+/g, '')}`} data-cursor-hover>
                  <ContactIcon name="phone" />
                  {personal.phone}
                </a>
              </li>
              <li>
                <a href={personal.github} target="_blank" rel="noreferrer noopener" data-cursor-hover>
                  <ContactIcon name="github" />
                  GitHub
                </a>
              </li>
              <li>
                <a href={personal.linkedin} target="_blank" rel="noreferrer noopener" data-cursor-hover>
                  <ContactIcon name="linkedin" />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="What are you building?"
              />
            </div>

            <MagneticButton as="button" type="submit" variant="primary" className={styles.submit}>
              <AnimatePresence mode="wait" initial={false}>
                {status === 'sent' ? (
                  <motion.span
                    key="sent"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    Opening your email app…
                  </motion.span>
                ) : (
                  <motion.span
                    key="send"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                  >
                    Send message
                  </motion.span>
                )}
              </AnimatePresence>
            </MagneticButton>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
