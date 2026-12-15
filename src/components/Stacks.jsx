import { useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react'
import { stacks } from '../data/content'
import { Reveal, SectionHeader } from './Reveal'
import Scribble from './Scribble'

export default function Stacks() {
  const ref = useRef(null)
  // O painel azul "abre" das laterais e perde o arredondado conforme entra
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.15'] })
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [64, 0])
  const clipPath = useMotionTemplate`inset(0 ${inset}% round ${radius}px)`

  return (
    <motion.section id="stacks" className="section stacks" ref={ref} style={{ clipPath }}>
      <div className="container">
        <SectionHeader label="Minhas stacks" lines={['Ferramentas', 'do dia a dia']} accent="ink">
          <span className="hand title-note drag-note">
            pode arrastar os ícones!
            <Scribble type="arrowLeft" className="drag-arrow" delay={0.8} strokeWidth={4} />
          </span>
        </SectionHeader>

        <div className="stack-grid">
          {stacks.map((cat, ci) => (
            <Reveal key={cat.category} className={`stack-card ${cat.learning ? 'is-learning' : ''}`} delay={ci * 0.06}>
              <div className="stack-card-head">
                <h3 className="stack-card-title">{cat.category}</h3>
                {cat.learning && <span className="badge">em progresso</span>}
              </div>
              <ul className="stack-items">
                {cat.items.map((item, i) => (
                  <motion.li
                    key={item.name}
                    className="stack-item"
                    data-cursor="Arraste"
                    initial={{ opacity: 0, scale: 0.6, rotate: i % 2 ? 10 : -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true, margin: '-5% 0px' }}
                    transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.15 + i * 0.06 }}
                    drag
                    dragSnapToOrigin
                    dragElastic={0.7}
                    dragTransition={{ bounceStiffness: 300, bounceDamping: 12 }}
                    whileHover={{ y: -4, rotate: i % 2 ? 3 : -3 }}
                    whileDrag={{ scale: 1.12, rotate: i % 2 ? 8 : -8, zIndex: 20 }}
                  >
                    <img src={`/icons/${item.icon}.webp`} alt="" width="40" height="40" loading="lazy" draggable="false" />
                    <span>{item.name}</span>
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
