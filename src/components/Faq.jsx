import { faq } from '../content.js'

export default function Faq() {
  return (
    <section className="section section--light" id="duvidas">
      <div className="container faq">
        <div className="faq__head">
          <p className="eyebrow eyebrow--dark">Dúvidas técnicas</p>
          <h2 className="h2">Conformidade e normas</h2>
          <p className="lead">
            As principais dúvidas sobre certificação e calibração de balanças, de acordo com as normas vigentes.
          </p>
        </div>

        <div className="faq__list">
          {faq.map((item, i) => (
            <details className="faq__item" key={item.p} open={i === 0}>
              <summary>
                {item.p}
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p>{item.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
