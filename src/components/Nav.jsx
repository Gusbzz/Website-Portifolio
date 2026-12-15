import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { nav, profile } from '../data/content'
import { scrollToId, stopScroll } from '../hooks/useLenis'
import Magnetic from './Magnetic'

export default function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 300 && !open)
    setScrolled(y > 40)
  })

  const go = (id) => (e) => {
    e.preventDefault()
    toggle(false)
    scrollToId(id)
  }
  const toggle = (v) => {
    setOpen(v)
    stopScroll(v)
  }

  return (
    <>
      <motion.nav
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        animate={{ y: hidden ? '-120%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="nav-logo" onClick={go('top')} aria-label="Início">
          <span>G</span>
          <span>B</span>
        </a>
        <ul className="nav-links">
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={go(n.id)} className="nav-link">
                <span className="roll">
                  <span>{n.label}</span>
                  <span aria-hidden="true">{n.label}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Magnetic className="nav-cta">
          <a href="#orcamento" className="btn btn-primary btn-sm" onClick={go('orcamento')}>
            Orçamento <span aria-hidden>→</span>
          </a>
        </Magnetic>
        <button
          className={`nav-burger ${open ? 'is-open' : ''}`}
          onClick={() => toggle(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {[...nav, { id: 'orcamento', label: 'Orçamento' }].map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6 }}
                >
                  <a href={`#${n.id}`} onClick={go(n.id)}>
                    <small>0{i + 1}</small>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a className="btn btn-outline" href={profile.cvUrl} target="_blank" rel="noreferrer">
              Ver currículo ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
