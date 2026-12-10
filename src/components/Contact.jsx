import { useState } from 'react'
import { empresa } from '../content.js'
import { Arrow } from './Hero.jsx'

const encode = (data) => new URLSearchParams(data).toString()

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
        body: encode({ 'form-name': 'orcamento', ...data }),
      })
      if (!res.ok) throw new Error(res.statusText)
      form.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="section section--dark contact" id="contato">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow">Agendamento imediato</p>
          <h2 className="h2">
            Sua calibração sob <em>rigor metrológico</em>.
          </h2>
          <p className="lead lead--muted">
            Evite paradas imprevistas e multas fiscais. Envie os dados das suas balanças e nossa equipe técnica retorna
            com a proposta comercial e as datas disponíveis.
          </p>

          <ul className="contact__channels">
            <li>
              <span className="mono">E-mail</span>
              <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
            </li>
            {empresa.telefone && (
              <li>
                <span className="mono">Telefone</span>
                <a href={`tel:${empresa.telefone.replace(/\D/g, '')}`}>{empresa.telefone}</a>
              </li>
            )}
            {empresa.whatsapp && (
              <li>
                <span className="mono">WhatsApp</span>
                <a href={`https://wa.me/${empresa.whatsapp}`} target="_blank" rel="noreferrer">
                  Conversar agora
                </a>
              </li>
            )}
            <li>
              <span className="mono">Cobertura</span>
              <span>Todo o território nacional</span>
            </li>
          </ul>
        </div>

        <div className="contact__card">
          {status === 'ok' ? (
            <div className="contact__success" role="status">
              <span className="contact__success-icon" aria-hidden="true">✓</span>
              <h3>Solicitação enviada</h3>
              <p>Recebemos os dados das suas balanças. Nossa equipe entra em contato em breve.</p>
              <button className="btn btn--ghost-dark" onClick={() => setStatus('idle')}>
                Enviar outra solicitação
              </button>
            </div>
          ) : (
            <form name="orcamento" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
              <input type="hidden" name="form-name" value="orcamento" />
              <p hidden>
                <label>
                  Não preencha: <input name="bot-field" />
                </label>
              </p>

              <h3 className="contact__card-title">Orçamento rápido</h3>

              <label className="field">
                <span>Nome completo</span>
                <input name="nome" required autoComplete="name" />
              </label>
              <div className="field-row">
                <label className="field">
                  <span>E-mail corporativo</span>
                  <input name="email" type="email" required autoComplete="email" />
                </label>
                <label className="field">
                  <span>Telefone / WhatsApp</span>
                  <input name="telefone" type="tel" required autoComplete="tel" />
                </label>
              </div>
              <label className="field">
                <span>Detalhes das balanças</span>
                <textarea
                  name="detalhes"
                  rows="4"
                  required
                  placeholder="Modelo (HSWIN, RODOWIN…), capacidade, quantidade e cidade"
                />
              </label>

              <button className="btn btn--primary btn--block" disabled={status === 'sending'}>
                {status === 'sending' ? 'Enviando…' : 'Solicitar orçamento técnico'}
                {status !== 'sending' && <Arrow />}
              </button>

              {status === 'error' && (
                <p className="form-error" role="alert">
                  Não foi possível enviar agora. Tente novamente ou escreva para{' '}
                  <a href={`mailto:${empresa.email}`}>{empresa.email}</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
