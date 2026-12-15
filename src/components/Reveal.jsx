import { motion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

/** Fade + slide up quando entra na tela. */
export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// A animação é disparada pelo <h2> (visível), não pelas linhas — elas começam
// fora da máscara e nunca seriam detectadas pelo IntersectionObserver.
const lineVariants = {
  hidden: { y: '110%', rotate: 4 },
  show: (i) => ({ y: '0%', rotate: 0, transition: { duration: 1, ease, delay: i * 0.09 } }),
}

export function SplitTitle({ lines, className }) {
  return (
    <motion.h2 className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10% 0px' }}>
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <motion.span className="line" custom={i} variants={lineVariants}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

/** label: texto pequeno acima do título · accent: cor da última linha */
export function SectionHeader({ label, lines, accent = 'blue', children }) {
  return (
    <header className="section-header">
      <Reveal className="section-label" y={16}>
        {label}
      </Reveal>
      <div className="section-title-wrap">
        <SplitTitle lines={lines} className={`section-title accent-${accent}`} />
        {children}
      </div>
    </header>
  )
}
