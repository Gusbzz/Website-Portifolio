import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { projects } from '../data/content'
import { Reveal, SectionHeader } from './Reveal'
import Sticker from './Sticker'
import Scribble from './Scribble'

function useIsDesktop() {
  const query = '(min-width: 900px)'
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const fn = () => setMatch(mq.matches)
    mq.addEventListener('change', fn)
    return () => mq.removeEventListener('change', fn)
  }, [])
  return match
}

function ProjectCard({ p, i }) {
  const Visual = p.link ? 'a' : 'div'
  return (
    <article className={`project-card color-${p.color}`} data-cursor={p.link ? 'Ver' : undefined}>
      <Visual
        className={`project-visual ${p.image ? 'has-image' : ''}`}
        {...(p.link ? { href: p.link, target: '_blank', rel: 'noreferrer', 'aria-label': `Conhecer ${p.title}` } : {})}
      >
        {p.image ? (
          <img src={p.image} alt={`Capa do projeto ${p.title}`} loading="lazy" style={{ objectPosition: p.imagePosition || 'center' }} />
        ) : (
          <span className="project-visual-title" aria-hidden="true">
            {p.title}
          </span>
        )}
        <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
        <Sticker text={p.link ? 'conhecer projeto • ' : `${p.category} • ${p.year} • `} className="project-sticker">
          {p.link ? '↗' : '✺'}
        </Sticker>
      </Visual>
      <div className="project-body">
        <div className="project-meta">
          <span>{p.category}</span>
          <span>{p.year}</span>
        </div>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-desc">{p.description}</p>
        <div className="project-foot">
          <ul className="tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.link && (
            <a href={p.link} className="btn btn-primary btn-sm" target="_blank" rel="noreferrer" data-cursor="Abrir">
              Conhecer projeto <span aria-hidden>↗</span>
            </a>
          )}
          {p.repo && (
            <a href={p.repo} className="link-line" target="_blank" rel="noreferrer">
              Código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const isDesktop = useIsDesktop()
  const ref = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  // Inclina os cards conforme a velocidade do scroll
  const skewX = useSpring(useTransform(useVelocity(scrollY), [-3000, 3000], [7, -7]), { stiffness: 300, damping: 40 })
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(() => {
    if (!isDesktop) return
    // offsetWidth (com width: max-content) inclui o padding final da trilha;
    // scrollWidth não incluía, e o último card ficava cortado.
    const el = trackRef.current
    const measure = () => {
      if (el) setDistance(Math.max(0, el.offsetWidth - document.documentElement.clientWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (el) ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [isDesktop])

  const header = (
    <SectionHeader label="Meus projetos" lines={['Trabalhos', 'selecionados']} accent="cyan" />
  )

  if (!isDesktop) {
    return (
      <section id="projetos" className="section projects">
        <div className="container">
          {header}
          <div className="projects-stack">
            {projects.map((p, i) => (
              <Reveal key={p.title}>
                <ProjectCard p={p} i={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projetos" className="projects projects-pinned" ref={ref} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="projects-sticky">
        <motion.div className="projects-track" ref={trackRef} style={{ x }}>
          <div className="projects-intro">
            {header}
            <Reveal delay={0.2} className="projects-hint">
              <span className="hand">continua rolando</span>
              <Scribble type="squiggle" className="projects-squiggle" delay={0.5} strokeWidth={4} />
            </Reveal>
          </div>
          {projects.map((p, i) => (
            <motion.div key={p.title} className="project-slot" style={{ skewX }}>
              <ProjectCard p={p} i={i} />
            </motion.div>
          ))}
        </motion.div>
        <div className="projects-bar" aria-hidden="true">
          <motion.span style={{ scaleX: barScale }} />
        </div>
      </div>
    </section>
  )
}
