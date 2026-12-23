import { empresa, hero, numeros, frota } from '../content.js'
import TruckScene from './TruckScene.jsx'

const heroTruck = frota.veiculos.find((v) => v.nome === 'Carreta trucada')

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__scene">
        <TruckScene config={heroTruck} variant="hero" />
      </div>

      <div className="hero__intro">
        <p className="eyebrow">{hero.tag}</p>
        <h1>
          {hero.titulo.slice(0, -1).map((t) => (
            <span key={t}>{t} </span>
          ))}
          <span className="accent">{hero.titulo.at(-1)}</span>
        </h1>
        <p className="hero__text">{hero.texto}</p>
        <div className="actions">
          <a href="#frota" className="btn btn--primary">
            {hero.primario}
            <Arrow />
          </a>
          <a href={`https://wa.me/${empresa.whatsapp}`} target="_blank" rel="noreferrer" className="link">
            {hero.contato}
          </a>
        </div>
      </div>

      <p className="hero__hint" aria-hidden="true">
        ↓ {hero.dica}
      </p>

      <dl className="stats">
        {numeros.map((n) => (
          <div key={n.label}>
            <dt>{n.label}</dt>
            <dd>{n.valor}</dd>
          </div>
        ))}
      </dl>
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
