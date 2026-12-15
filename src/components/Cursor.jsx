import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

/** Cursor customizado: segue o ponteiro com mola e mostra rótulos (data-cursor="..."). */
export default function Cursor() {
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.4 })
  const [hover, setHover] = useState(false)
  const [label, setLabel] = useState('')
  const [down, setDown] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea, label')
      setHover(Boolean(t))
      setLabel(t?.dataset?.cursor || '')
    }
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div
      className={`cursor ${hover ? 'is-hover' : ''} ${label ? 'has-label' : ''} ${down ? 'is-down' : ''}`}
      style={{ x: sx, y: sy }}
      aria-hidden="true"
    >
      <span>{label}</span>
    </motion.div>
  )
}
