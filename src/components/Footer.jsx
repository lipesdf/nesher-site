import { empresa, nav } from '../content.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__ticker" aria-hidden="true">
        <div className="footer__ticker-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>Tolerância zero ao erro</span>
          ))}
        </div>
      </div>

      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="footer__about">
            Empresa especializada em calibração e aferição de balanças HSWIN e RODOWIN.
          </p>
        </div>
        <div>
          <h4>Navegação</h4>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <a href="#contato">Contato</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul>
            <li>
              <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
            </li>
            {empresa.telefone && <li>{empresa.telefone}</li>}
            <li>Atendimento em todo o território nacional</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Nesher Calibração · Calibração e Aferição</span>
      </div>
    </footer>
  )
}
