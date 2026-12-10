import { quemSomos } from '../content.js'

export default function About() {
  return (
    <section className="section section--light" id="quem-somos">
      <div className="container about">
        <div className="about__media">
          <img src="/img/frota.jpg" alt="Frota de caminhões Nesher" loading="lazy" />
          <div className="about__badge">
            <span className="mono">HSWIN · RODOWIN</span>
            <span>Especialistas em balanças rodoviárias</span>
          </div>
        </div>

        <div className="about__body">
          <p className="eyebrow eyebrow--dark">Quem somos</p>
          <h2 className="h2">{quemSomos.titulo}</h2>
          {quemSomos.paragrafos.map((p) => (
            <p key={p.slice(0, 20)} className="lead">
              {p}
            </p>
          ))}
          <ul className="checks">
            {quemSomos.destaques.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
