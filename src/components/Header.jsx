import { useEffect, useState } from 'react'
import { nav } from '../content.js'
import Logo from './Logo.jsx'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
      <div className="container header__inner">
        <a href="#topo" className="header__brand" onClick={close} aria-label="Nesher Calibração, início">
          <Logo />
        </a>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
          <a href="#contato" className="btn btn--primary btn--sm" onClick={close}>
            Solicitar orçamento
          </a>
        </nav>

        <button
          className={`burger ${open ? 'burger--open' : ''}`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
