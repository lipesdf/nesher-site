import { useEffect, useRef, useState } from 'react'
import { empresa, nav } from '../content.js'
import Logo from './Logo.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [atual, setAtual] = useState(-1)
  const barRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      const linha = window.innerHeight * 0.4
      let idx = -1
      nav.forEach((item, i) => {
        const el = document.querySelector(item.href)
        if (el && el.getBoundingClientRect().top <= linha) idx = i
      })
      setAtual(idx)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className="header">
      <a href="#home" className="header__brand" onClick={close} aria-label="NESHER Calibração, início">
        <Logo />
      </a>

      <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Principal" style={{ '--i': Math.max(0, atual) }}>
        {nav.map((item, i) => (
          <a key={item.href} href={item.href} onClick={close} aria-current={i === atual ? 'true' : undefined}>
            {item.label}
          </a>
        ))}
        <span className={`nav__rail ${atual < 0 ? 'nav__rail--off' : ''}`} aria-hidden="true" />
      </nav>

      <a href={`https://wa.me/${empresa.whatsapp}`} target="_blank" rel="noreferrer" className="header__cta" onClick={close}>
        Fale conosco
      </a>

      <button
        className={`burger ${open ? 'burger--open' : ''}`}
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
      </button>

      <span className="header__progress" ref={barRef} aria-hidden="true" />
    </header>
  )
}
