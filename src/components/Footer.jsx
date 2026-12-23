import { empresa, nav } from '../content.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo />
          <p>Frota de referência para aferição de balanças rodoviárias HS-WIM.</p>
        </div>
        <nav aria-label="Rodapé">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="footer__contact">
          <a href={`https://wa.me/${empresa.whatsapp}`} target="_blank" rel="noreferrer">
            WhatsApp {empresa.whatsappExibicao}
          </a>
          {empresa.email && <a href={`mailto:${empresa.email}`}>{empresa.email}</a>}
        </div>
      </div>
      <div className="container footer__base">
        © {new Date().getFullYear()} {empresa.nome} {empresa.sub}
      </div>
    </footer>
  )
}
