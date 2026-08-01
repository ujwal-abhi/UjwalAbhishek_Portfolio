import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import TapRipple from './components/TapRipple'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

const LOADER_DURATION = 2200 // ms, well under the 3s ceiling

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), LOADER_DURATION)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Loader visible={loading} />
      <CustomCursor />
      <TapRipple />
      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </motion.main>

      <Footer />
    </>
  )
}
