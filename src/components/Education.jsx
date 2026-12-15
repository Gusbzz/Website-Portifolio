import { motion } from 'motion/react'
import { education } from '../data/content'
import { SectionHeader } from './Reveal'
import Scribble from './Scribble'

const ease = [0.22, 1, 0.36, 1]
const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

const toDate = (ym) => {
  const [y, m] = ym.split('-').map(Number)
  return new Date(y, m - 1, 1)
}
const fmt = (ym) => {
  const [y, m] = ym.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}

// Calculado uma vez ao carregar a página
const now = Date.now()
const items = education.map((e) => {
  const start = toDate(e.start).getTime()
  const end = toDate(e.end).getTime()
  const progress = Math.min(1, Math.max(0, (now - start) / (end - start)))
  return { ...e, progress, done: progress >= 1 }
})

export default function Education() {
  return (
    <section id="formacao" className="section education">
      <div className="container">
        <SectionHeader label="Formação" lines={['Onde eu', 'aprendo']} accent="cyan">
          <span className="hand title-note">e continuo aprendendo ↓</span>
        </SectionHeader>

        <ul className="edu-list">
          {items.map((e, i) => (
            <motion.li
              key={e.institution}
              className="edu-item"
              initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.9, ease, delay: i * 0.1 }}
            >
              <div className="edu-top">
                <span className="edu-level">{e.level}</span>
                <span className={`edu-status ${e.done ? 'is-done' : ''}`}>
                  {e.done ? 'concluído!' : 'em andamento'}
                  {e.done && <Scribble type="circle" className="edu-status-circle" delay={0.6 + i * 0.1} strokeWidth={4} />}
                </span>
              </div>
              <h3 className="edu-institution">{e.institution}</h3>
              <p className="edu-course">{e.course}</p>
              <div className="edu-progress">
                <span className="edu-dates">
                  {fmt(e.start)} — {fmt(e.end)}
                </span>
                <div className="edu-bar" aria-label={`${Math.round(e.progress * 100)}% concluído`} role="img">
                  <motion.span
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: e.progress }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease, delay: 0.3 + i * 0.15 }}
                  />
                </div>
                <span className="edu-pct">{Math.round(e.progress * 100)}%</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
