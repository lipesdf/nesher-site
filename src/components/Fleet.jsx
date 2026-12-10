import { frota } from '../content.js'

// Esquema lateral simplificado do veículo: um círculo por eixo.
function AxleDiagram({ eixos }) {
  const gap = 20
  const r = 7
  // 1º eixo sob a cabine; os demais agrupados sob a carroceria
  const traseiros = eixos - 1
  const bodyStart = 40
  const bodyEnd = bodyStart + 16 + traseiros * gap + 10
  const xs = [16, ...Array.from({ length: traseiros }, (_, i) => bodyStart + 16 + i * gap)]
  return (
    <svg className="axles" viewBox={`0 0 ${bodyEnd + 2} 46`} aria-hidden="true">
      <path className="axles__cab" d="M2 34 V14 L10 4 H32 V34 Z" />
      <rect className="axles__body" x={bodyStart} y="2" width={bodyEnd - bodyStart} height="30" />
      {xs.map((x) => (
        <circle key={x} cx={x} cy={46 - r - 1} r={r} />
      ))}
    </svg>
  )
}

export default function Fleet() {
  return (
    <section className="section section--dark" id="frota">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{frota.eyebrow}</p>
          <h2 className="h2 h2--wide">{frota.titulo}</h2>
          <p className="lead lead--muted fleet__intro">{frota.intro}</p>
        </div>

        <div className="fleet">
          {frota.veiculos.map((v) => (
            <article className="vehicle" key={v.codigo}>
              <AxleDiagram eixos={v.eixos} />
              <div className="vehicle__head">
                <span className="vehicle__eixos">
                  {v.eixos}
                  <small>eixos</small>
                </span>
                <span className="vehicle__code mono">{v.codigo}</span>
              </div>
              <p>{v.texto}</p>
            </article>
          ))}
        </div>

        <div className="fleet__footer">
          <p className="lead lead--muted">{frota.fechamento}</p>
          <span className="fleet__seal mono">{frota.selo}</span>
        </div>
      </div>
    </section>
  )
}
