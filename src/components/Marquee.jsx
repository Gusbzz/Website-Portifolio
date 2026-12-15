import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/**
 * Faixa infinita que reage ao scroll: acelera com a velocidade,
 * inverte o sentido quando você rola para cima e inclina (skew).
 */
export default function Marquee({ items, baseVelocity = -2, className = '' }) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10])
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)
  const dir = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    let moveBy = dir.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    moveBy += dir.current * moveBy * f
    baseX.set(baseX.get() + moveBy)
  })

  const row = (
    <div className="marquee-row" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className="marquee-item">
          {t}
          <span className="marquee-dot">✺</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`marquee ${className}`}>
      <motion.div className="marquee-track" style={{ x, skewX }}>
        {row}
        {row}
      </motion.div>
    </div>
  )
}
