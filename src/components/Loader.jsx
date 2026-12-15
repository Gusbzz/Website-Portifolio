import { useEffect, useState } from 'react'
import { animate, motion } from 'motion/react'
import { profile } from '../data/content'

/** Tela de entrada: contador 0→100 e cortina subindo. */
export default function Loader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    let t
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => (t = setTimeout(onDone, 150)),
    })
    return () => {
      c.stop()
      clearTimeout(t)
    }
  }, [onDone])

  return (
    <motion.div
      className="loader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className="loader-hand">olá!</span>
      <span className="loader-name">
        {profile.firstName} {profile.lastName}
      </span>
      <span className="loader-count">{String(n).padStart(3, '0')}</span>
      <motion.span className="loader-bar" style={{ scaleX: n / 100 }} />
    </motion.div>
  )
}
