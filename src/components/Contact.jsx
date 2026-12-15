import { motion } from 'motion/react'
import { socials } from '../data/content'
import { SectionHeader } from './Reveal'
import Marquee from './Marquee'
import Magnetic from './Magnetic'

const ease = [0.22, 1, 0.36, 1]

/** Texto que "rola" para cima no hover. */
function Roll({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export default function Contact() {
  return (
    <section id="contato" className="section contact">
      <div className="container">
        <SectionHeader label="Contato / Redes sociais" lines={['Vamos', 'conversar?']} accent="blue">
          <span className="hand title-note">me chama em qualquer uma ↓</span>
        </SectionHeader>
        <ul className="social-list">
          {socials.map((s, i) => (
            <motion.li
              key={s.name}
              initial={{ opacity: 0, x: i % 2 ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.9, ease, delay: i * 0.06 }}
            >
              <a className="social-row" href={s.url} target={s.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-cursor="Abrir">
                <span className="social-name">
                  <Roll>{s.name}</Roll>
                </span>
                <span className="social-handle">{s.handle}</span>
                <Magnetic strength={0.5}>
                  <span className="social-arrow" aria-hidden>↗</span>
                </Magnetic>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
      <Marquee items={['Disponível para projetos', 'Freelance', 'Full Stack', 'IA & Automação']} baseVelocity={3} className="contact-marquee" />
    </section>
  )
}
