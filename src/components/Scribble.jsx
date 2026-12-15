import { motion } from 'motion/react'

// Traços "feitos à mão" — desenhados quando entram na tela.
const shapes = {
  underline: { viewBox: '0 0 300 30', d: 'M4 19 C 50 9, 96 25, 150 15 S 250 7, 296 17' },
  circle: {
    viewBox: '0 0 300 120',
    d: 'M160 10 C 70 4, 10 28, 10 62 C 10 100, 92 114, 172 110 C 250 106, 294 82, 290 52 C 286 20, 214 4, 118 16',
  },
  arrow: { viewBox: '0 0 120 90', d: 'M10 10 C 46 4, 92 22, 100 72 M82 60 L101 76 L112 52' },
  arrowLeft: { viewBox: '0 0 120 90', d: 'M110 12 C 74 4, 26 22, 18 70 M38 60 L18 76 L8 52' },
  squiggle: { viewBox: '0 0 200 40', d: 'M4 24 Q 20 4, 36 22 T 68 22 T 100 22 T 132 22 T 164 22 T 196 22' },
}

export default function Scribble({ type = 'underline', className = '', delay = 0, play, strokeWidth = 5 }) {
  const s = shapes[type]
  const trigger = play === undefined ? { whileInView: { pathLength: 1, opacity: 1 } } : { animate: play ? { pathLength: 1, opacity: 1 } : {} }
  return (
    <svg className={`scribble scribble-${type} ${className}`} viewBox={s.viewBox} fill="none" aria-hidden="true">
      <motion.path
        d={s.d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ pathLength: { duration: 1.1, ease: [0.65, 0, 0.35, 1], delay }, opacity: { duration: 0.01, delay } }}
        {...trigger}
      />
    </svg>
  )
}
