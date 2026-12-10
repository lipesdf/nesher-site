import { pilares, citacao } from '../content.js'

export default function Pillars() {
  return (
    <section className="section section--dark" id="pilares">
      <img src="/img/mark.png" alt="" className="pillars__watermark" aria-hidden="true" />
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow">Rigor técnico</p>
            <h2 className="h2">{pilares.titulo}</h2>
          </div>
          <p className="section-head__text">{pilares.texto}</p>
        </div>

        <div className="pillars">
          {pilares.itens.map((p, i) => (
            <article className="pillar" key={p.titulo}>
              <span className="pillar__num mono">/{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>

        <blockquote className="quote">
          <p>“{citacao.texto}”</p>
          <cite>{citacao.autor}</cite>
        </blockquote>
      </div>
    </section>
  )
}
