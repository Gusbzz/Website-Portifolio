import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { budget } from '../data/content'
import { Reveal, SectionHeader } from './Reveal'
import Magnetic from './Magnetic'
import Scribble from './Scribble'

const empty = { name: '', email: '', service: '', range: '', message: '' }

function Chips({ options, value, onChange, name }) {
  return (
    <div className="chips" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <button
          type="button"
          key={o}
          role="radio"
          aria-checked={value === o}
          className={`chip ${value === o ? 'is-active' : ''}`}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export default function Budget() {
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: typeof v === 'string' ? v : v.target.value }))

  const buildMessage = () =>
    [
      `Olá! Meu nome é ${form.name}.`,
      `Email: ${form.email}`,
      form.service && `Tipo de projeto: ${form.service}`,
      form.range && `Investimento: ${form.range}`,
      '',
      form.message,
    ]
      .filter((l) => l !== false && l !== '')
      .join('\n')

  const submit = (channel) => (e) => {
    e.preventDefault()
    const formEl = e.currentTarget.closest('form')
    if (!formEl.reportValidity()) return
    const text = encodeURIComponent(buildMessage())
    const url =
      channel === 'whatsapp'
        ? `https://wa.me/${budget.whatsapp}?text=${text}`
        : `mailto:${budget.email}?subject=${encodeURIComponent('Orçamento — ' + (form.service || 'Projeto'))}&body=${text}`
    window.open(url, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <section id="orcamento" className="section budget">
      <div className="budget-bg" aria-hidden="true" />
      <div className="container budget-layout">
        <div className="budget-aside">
          <SectionHeader label="Solicite um orçamento" lines={['Tem um projeto', 'em mente?']} accent="magenta">
            <Scribble type="underline" className="budget-underline" delay={0.7} strokeWidth={6} />
          </SectionHeader>
          <Reveal delay={0.15}>
            <p className="muted">{budget.subtitle}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="hand budget-note">bora tirar do papel!</p>
            <ol className="budget-steps">
              <li><span>01</span> Você conta a ideia</li>
              <li><span>02</span> Eu envio a proposta</li>
              <li><span>03</span> A gente tira do papel</li>
            </ol>
          </Reveal>
        </div>

        <Reveal className="budget-card" delay={0.1}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="ok"
                className="budget-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className="budget-success-icon">✓</span>
                <h3>Mensagem pronta!</h3>
                <p className="muted">Finalize o envio na janela que abriu. Retorno em breve.</p>
                <button className="btn btn-outline" onClick={() => { setForm(empty); setSent(false) }}>
                  Novo orçamento
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" className="budget-form" exit={{ opacity: 0 }} onSubmit={submit('whatsapp')}>
                <div className="field-row">
                  <label className="field">
                    <span>Nome</span>
                    <input required value={form.name} onChange={set('name')} placeholder="Seu nome" autoComplete="name" />
                  </label>
                  <label className="field">
                    <span>Email</span>
                    <input required type="email" value={form.email} onChange={set('email')} placeholder="voce@email.com" autoComplete="email" />
                  </label>
                </div>
                <div className="field">
                  <span>Tipo de projeto</span>
                  <Chips name="Tipo de projeto" options={budget.services} value={form.service} onChange={set('service')} />
                </div>
                <div className="field">
                  <span>Investimento estimado</span>
                  <Chips name="Investimento estimado" options={budget.ranges} value={form.range} onChange={set('range')} />
                </div>
                <label className="field">
                  <span>Sobre o projeto</span>
                  <textarea required rows={4} value={form.message} onChange={set('message')} placeholder="Conte um pouco sobre a ideia, prazos e objetivos..." />
                </label>
                <div className="budget-actions">
                  <Magnetic>
                    <button type="submit" className="btn btn-impact btn-lg">
                      Enviar pelo WhatsApp <span aria-hidden>→</span>
                    </button>
                  </Magnetic>
                  <button type="button" className="btn btn-outline btn-lg" onClick={submit('email')}>
                    Enviar por email
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
