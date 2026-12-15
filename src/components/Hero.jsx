import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { profile } from '../data/content'
import { scrollToId } from '../hooks/useLenis'
import Magnetic from './Magnetic'
import Scribble from './Scribble'
import Sticker from './Sticker'

const ease = [0.22, 1, 0.36, 1]

function Letters({ text, delay = 0, className, ready }) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span className="letter-mask" key={i} aria-hidden="true">
          <motion.span
            className="letter"
            initial={{ y: '105%', rotate: 8 }}
            animate={ready ? { y: '0%', rotate: 0 } : undefined}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.05 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Scroll: a foto desce e encolhe, o nome sobe e se separa, o disco cresce
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const firstX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const lastX = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const discScale = useTransform(scrollYProgress, [0, 1], [1, 1.6])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  // Mouse: camadas se movem em profundidades diferentes
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 18 })
  const sy = useSpring(my, { stiffness: 70, damping: 18 })
  const photoX = useTransform(sx, (v) => v * 24)
  const photoRot = useTransform(sx, (v) => v * 4)
  const nameMX = useTransform(sx, (v) => v * -40)
  const discX = useTransform(sx, (v) => v * 50)
  const discY = useTransform(sy, (v) => v * 40)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section id="top" className="hero" ref={ref} onMouseMove={onMove}>
      {/* Disco azul sólido atrás da foto */}
      <motion.div className="hero-disc-pos" style={{ x: discX, y: discY, scale: discScale }} aria-hidden="true">
        <motion.div
          className="hero-disc"
          initial={{ scale: 0 }}
          animate={ready ? { scale: 1 } : undefined}
          transition={{ duration: 1.3, ease, delay: 0.1 }}
        />
      </motion.div>

      <motion.h1 className="hero-name" style={{ y: nameY, x: nameMX, opacity: fade }}>
        <motion.span
          className="hero-hello"
          initial={{ opacity: 0, rotate: -14, y: 10 }}
          animate={ready ? { opacity: 1, rotate: -8, y: 0 } : undefined}
          transition={{ duration: 0.8, ease, delay: 0.9 }}
        >
          olá, eu sou o
        </motion.span>
        <motion.span style={{ x: firstX }} className="hero-line">
          <Letters text={profile.firstName.toUpperCase()} delay={0.15} ready={ready} className="hero-name-first" />
        </motion.span>
        <motion.span style={{ x: lastX }} className="hero-line">
          <Letters text={profile.lastName.toUpperCase()} delay={0.35} ready={ready} className="hero-name-last" />
        </motion.span>
      </motion.h1>

      <motion.div className="hero-photo" style={{ y: photoY, x: photoX, scale: photoScale, rotate: photoRot }}>
        <motion.img
          src={profile.photo}
          alt={`Ilustração de ${profile.firstName} ${profile.lastName}`}
          width="900"
          height="900"
          initial={{ y: '40%', opacity: 0 }}
          animate={ready ? { y: '0%', opacity: 1 } : undefined}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
        />
      </motion.div>

      <motion.div
        className="hero-sticker-pos"
        initial={{ scale: 0, rotate: -90 }}
        animate={ready ? { scale: 1, rotate: 0 } : undefined}
        transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 1.1 }}
        style={{ opacity: fade }}
      >
        <Sticker text="full stack • python • react • " className="hero-sticker">
          ✺
        </Sticker>
      </motion.div>

      <motion.div className="hero-meta" style={{ opacity: fade }}>
        <motion.div
          className="hero-meta-left"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease, delay: 1 }}
        >
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">{profile.tagline}</p>
        </motion.div>

        <motion.div
          className="hero-meta-right"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease, delay: 1.15 }}
        >
          <div className="hero-cv">
            <span className="hand hero-cv-note">meu currículo</span>
            <Scribble type="arrow" className="hero-cv-arrow" play={ready} delay={1.6} strokeWidth={4} />
            <Magnetic>
              <a
                className="btn btn-primary btn-lg"
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Abrir"
              >
                Ver currículo
                <span className="btn-icon" aria-hidden>↗</span>
              </a>
            </Magnetic>
          </div>
          <button className="scroll-hint" onClick={() => scrollToId('sobre')} aria-label="Rolar para Sobre mim">
            <span className="scroll-hint-track">
              <span className="scroll-hint-thumb" />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  )
}
