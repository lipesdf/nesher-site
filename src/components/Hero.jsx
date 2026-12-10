import { hero, numeros } from '../content.js'

export default function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="hero__bg" aria-hidden="true">
        <img src="/img/hero.jpg" alt="" />
      </div>

      <div className="container hero__content">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title">
          {hero.titulo[0]}
          <br />
          <span>{hero.titulo[1]}</span>
        </h1>
        <p className="hero__text">{hero.texto}</p>
        <div className="hero__actions">
          <a href="#contato" className="btn btn--primary">
            Solicitar calibração
            <Arrow />
          </a>
          <a href="#servicos" className="btn btn--ghost">
            Ver serviços
          </a>
        </div>
      </div>

      <div className="hero__stats">
        <div className="container hero__stats-inner">
          {numeros.map((n) => (
            <div className="stat" key={n.label}>
              <span className="stat__value">{n.valor}</span>
              <span className="stat__label">{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  )
}
