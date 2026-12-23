import { useState } from 'react'
import { frota } from '../content.js'
import TruckScene from './TruckScene.jsx'

export default function Fleet() {
  const [ativo, setAtivo] = useState(2)
  const v = frota.veiculos[ativo]

  function onKey(e) {
    const n = frota.veiculos.length
    if (e.key === 'ArrowRight') setAtivo((i) => (i + 1) % n)
    else if (e.key === 'ArrowLeft') setAtivo((i) => (i - 1 + n) % n)
    else return
    e.preventDefault()
  }

  return (
    <section className="section fleet" id="frota">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Frota</p>
          <h2>{frota.titulo}</h2>
        </div>

        <div className="tabs" role="tablist" aria-label="Configurações da frota" onKeyDown={onKey}>
          {frota.veiculos.map((item, i) => (
            <button
              key={item.nome}
              role="tab"
              id={`tab-${i}`}
              aria-selected={i === ativo}
              aria-controls="frota-painel"
              tabIndex={i === ativo ? 0 : -1}
              onClick={() => setAtivo(i)}
            >
              <span>{item.nome}</span>
              <small>{item.eixos} eixos</small>
            </button>
          ))}
        </div>

        <div className="fleet__panel" role="tabpanel" id="frota-painel" aria-labelledby={`tab-${ativo}`}>
          <TruckScene config={v} variant="fleet" fitLength={21.2} />
          <div className="fleet__info">
            <h3>
              {v.nome} <span>· {v.eixos} eixos</span>
            </h3>
            <dl>
              <div>
                <dt>Configuração</dt>
                <dd>{v.config}</dd>
              </div>
              <div>
                <dt>Uso no teste</dt>
                <dd>{v.uso}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
