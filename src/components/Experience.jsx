import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { experience } from '../data/content'
import { Reveal, SectionHeader } from './Reveal'

const tones = ['ink', 'blue', 'light', 'violet']

/** Cartões que grudam no topo e se empilham; os de baixo encolhem. */
function ExpCard({ job, i, n, progress }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05])
  const rotate = useTransform(progress, [i / n, 1], [0, (n - 1 - i) * (i % 2 ? 1.2 : -1.2)])
  return (
    <div className="exp-card-wrap" style={{ top: `calc(110px + ${i * 22}px)` }}>
      <motion.article className={`exp-card tone-${tones[i % tones.length]}`} style={{ scale, rotate }}>
        <div className="exp-card-top">
          <span className="exp-period">{job.period}</span>
          <span className="exp-num">0{i + 1}</span>
        </div>
        <h3 className="exp-role">{job.role}</h3>
        <p className="exp-company">{job.company}</p>
        <p className="exp-desc">{job.description}</p>
        <ul className="tags">
          {job.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </motion.article>
    </div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="experiencia" className="section experience">
      <div className="container experience-layout">
        <div className="experience-aside">
          <SectionHeader label="Experiência profissional" lines={['Minha', 'trajetória']} accent="violet" />
          <Reveal delay={0.2}>
            <p className="muted">
              Da logística e das vendas ao desenvolvimento full stack com IA — os lugares por onde passei.
            </p>
          </Reveal>
        </div>

        <div className="exp-stack" ref={ref}>
          {experience.map((job, i) => (
            <ExpCard key={job.role + job.company} job={job} i={i} n={experience.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}
