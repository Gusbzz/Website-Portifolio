import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react'
import { about } from '../data/content'
import { Reveal, SectionHeader } from './Reveal'
import Marquee from './Marquee'
import Scribble from './Scribble'

/** Cada palavra acende (e sobe um pouco) conforme o scroll avança. */
function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const y = useTransform(progress, range, ['0.25em', '0em'])
  return (
    <>
      <span className="word">
        <motion.span style={{ opacity, y }}>{children}</motion.span>
      </span>{' '}
    </>
  )
}

/** Número que conta de 0 até o valor quando aparece. */
function Counter({ value }) {
  const num = parseInt(value, 10) || 0
  const suffix = value.replace(/^\d+/, '')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, num, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, num])
  return (
    <span ref={ref} className="stat-value">
      {n}
      {suffix}
    </span>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = about.statement.split(' ')

  return (
    <section id="sobre" className="section about">
      <Marquee items={['Sobre mim', 'Código', 'Café', 'Automação', 'Produto']} baseVelocity={-2.5} className="about-marquee" />
      <div className="container">
        <SectionHeader label="Sobre mim" lines={['Quem está', 'por trás']} accent="blue">
          <span className="hand title-note">do código :)</span>
        </SectionHeader>

        <p className="about-statement" ref={ref}>
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>

        <div className="about-grid">
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="about-stats">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.12} className="stat">
                <Counter value={s.value} />
                <span className="stat-label">{s.label}</span>
                {i === 0 && <Scribble type="circle" className="stat-circle" delay={0.6} strokeWidth={3} />}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
