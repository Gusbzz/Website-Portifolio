import { profile } from '../data/content'
import { scrollToId } from '../hooks/useLenis'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-name">
          {profile.firstName} <span>{profile.lastName}</span>
        </p>
        <p className="muted">© {year} — Feito com React & muito café.</p>
        <button className="link-line" onClick={() => scrollToId('top')}>
          Voltar ao topo ↑
        </button>
      </div>
    </footer>
  )
}
