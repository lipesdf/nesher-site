import { useState } from 'react'
import { contato, empresa } from '../content.js'
import { Arrow } from './Hero.jsx'

const encode = (data) => new URLSearchParams(data).toString()
const wa = `https://wa.me/${empresa.whatsapp}`

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | ok | error

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'afericao', ...data }),
      })
      if (!res.ok) throw new Error(res.statusText)
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section contact" id="contato">
      <div className="container contact__grid">
        <div className="contact__info" data-reveal>
          <p className="eyebrow">Contato</p>
          <h2>{contato.titulo}</h2>
          <p className="lead">{contato.texto}</p>

          <div className="actions">
            <a href={wa} target="_blank" rel="noreferrer" className="btn btn--primary">
              WhatsApp
              <Arrow />
            </a>
            {empresa.email && (
              <a href={`mailto:${empresa.email}`} className="link">
                E-mail
              </a>
            )}
          </div>

          <ul className="contact__channels">
            <li>
              <span className="mono">WhatsApp</span>
              <a href={wa} target="_blank" rel="noreferrer">
                {empresa.whatsappExibicao}
              </a>
            </li>
            {empresa.email && (
              <li>
                <span className="mono">E-mail</span>
                <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
              </li>
            )}
          </ul>
        </div>

        <div className="contact__card" data-reveal>
          {status === 'ok' ? (
            <div className="contact__success" role="status">
              <span className="contact__success-icon" aria-hidden="true">✓</span>
              <h3>Solicitação enviada</h3>
              <p>Recebemos os dados da sua aferição. Retornamos com a disponibilidade da frota.</p>
              <button className="btn btn--ghost" onClick={() => setStatus('idle')}>
                Enviar outra solicitação
              </button>
            </div>
          ) : (
            <form name="afericao" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
              <input type="hidden" name="form-name" value="afericao" />
              <p hidden>
                <label>
                  Não preencha: <input name="bot-field" />
                </label>
              </p>

              <h3 className="contact__card-title">Consultar disponibilidade</h3>

              <div className="field-row">
                <label className="field">
                  <span>Nome</span>
                  <input name="nome" required autoComplete="name" />
                </label>
                <label className="field">
                  <span>Telefone / WhatsApp</span>
                  <input name="telefone" type="tel" required autoComplete="tel" />
                </label>
              </div>
              <label className="field">
                <span>Rodovia e trecho</span>
                <input name="rodovia" required placeholder="Ex.: BR-060, km 120" />
              </label>
              <label className="field">
                <span>Janela de testes</span>
                <input name="janela" placeholder="Datas ou período desejado" />
              </label>
              <label className="field">
                <span>Mensagem</span>
                <textarea name="mensagem" rows="3" />
              </label>

              <button className="btn btn--primary btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? 'Enviando…' : 'Enviar solicitação'}
                {status !== 'sending' && <Arrow />}
              </button>

              {status === 'error' && (
                <p className="form-error" role="alert">
                  Não foi possível enviar agora. Fale com a gente pelo{' '}
                  <a href={wa} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  .
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
