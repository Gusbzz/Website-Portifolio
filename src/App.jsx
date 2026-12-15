import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { stopScroll, useLenis } from './hooks/useLenis'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Stacks from './components/Stacks'
import Experience from './components/Experience'
import Education from './components/Education'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Budget from './components/Budget'
import Footer from './components/Footer'

export default function App() {
  useLenis()
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])

  // Trava o scroll enquanto o loader está na tela
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready)
    stopScroll(!ready)
  }, [ready])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Loader key="loader" onDone={done} />}</AnimatePresence>
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <About />
        <Stacks />
        <Experience />
        <Education />
        <Projects />
        <Contact />
        <Budget />
      </main>
      <Footer />
    </MotionConfig>
  )
}
