import { qualidade } from '../content.js'

export default function Quality() {
  return (
    <section className="section quality" id="qualidade">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Qualidade</p>
          <h2>{qualidade.titulo}</h2>
        </div>
        <ul className="quality__list">
          {qualidade.itens.map((item, i) => (
            <li key={item} data-reveal style={{ '--d': `${i * 70}ms` }}>
              <b aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
