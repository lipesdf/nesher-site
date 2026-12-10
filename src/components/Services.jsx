import { servicos } from '../content.js'

export default function Services() {
  return (
    <section className="section section--light" id="servicos">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow--dark">Serviços</p>
          <h2 className="h2">O que fazemos</h2>
        </div>

        <div className="services">
          {servicos.map((s, i) => (
            <article className="service" key={s.titulo}>
              <span className="service__num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
