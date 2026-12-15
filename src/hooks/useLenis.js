import { useEffect } from 'react'
import Lenis from 'lenis'

let lenis = null

/** Inicia o smooth scroll (Lenis). Desliga se o usuário prefere menos movimento. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), autoRaf: true })
    return () => {
      lenis.destroy()
      lenis = null
    }
  }, [])
}

/** Rola até uma seção pelo id, usando Lenis quando disponível. */
export function scrollToId(id) {
  const el = id === 'top' ? 0 : document.getElementById(id)
  if (el === null) return
  if (lenis) lenis.scrollTo(el, { offset: 0 })
  else if (el === 0) window.scrollTo({ top: 0, behavior: 'smooth' })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function stopScroll(stop) {
  if (!lenis) return
  if (stop) lenis.stop()
  else lenis.start()
}
