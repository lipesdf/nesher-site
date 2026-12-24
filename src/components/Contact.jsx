import { useState } from 'react'
import { contato, empresa } from '../content.js'
import { Arrow } from './Hero.jsx'

const wa = `https://wa.me/${empresa.whatsapp}`

// Monta a mensagem com os dados do formulário para enviar pelo WhatsApp.
function mensagemWhatsApp(d) {
  const linhas = [
    'Olá, NESHER! Gostaria de consultar a disponibilidade da frota para aferição HS-WIM.',
    '',
    `*Nome:* ${d.nome}`,
    `*Telefone:* ${d.telefone}`,
    `*Rodovia e trecho:* ${d.rodovia}`,
  ]
  if (d.janela) linhas.push(`*Janela de testes:* ${d.janela}`)
  if (d.mensagem) linhas.push('', d.mensagem)
  return linhas.join('\n')
}

export default function Contact() {
  const [enviado, setEnviado] = useState(false)
  const [link, setLink] = useState(wa)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const dados = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, String(v).trim()])
    )
    const url = `${wa}?text=${encodeURIComponent(mensagemWhatsApp(dados))}`
    setLink(url)
    // Abre em nova aba; se o navegador bloquear, abre na mesma aba.
    const aba = window.open(url, '_blank')
    if (aba) aba.opener = null
    else window.location.href = url
    form.reset()
    setEnviado(true)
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
          {enviado ? (
            <div className="contact__success" role="status">
              <span className="contact__success-icon" aria-hidden="true">✓</span>
              <h3>Mensagem pronta no WhatsApp</h3>
              <p>
                Confira os dados e toque em enviar na conversa com a NESHER. Se o WhatsApp não abriu,{' '}
                <a href={link} target="_blank" rel="noreferrer">
                  clique aqui
                </a>
                .
              </p>
              <button className="btn btn--ghost" onClick={() => setEnviado(false)}>
                Enviar outra solicitação
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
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

              <button className="btn btn--primary btn--block">
                Enviar pelo WhatsApp
                <Arrow />
              </button>
              <p className="form-note">A mensagem abre no WhatsApp já preenchida, pronta para enviar.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
