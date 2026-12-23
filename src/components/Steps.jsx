import { useEffect, useRef, useState } from 'react'
import { servico } from '../content.js'

// Seção alta com painel fixo: o passo ativo avança conforme a rolagem.
export default function Steps() {
  const ref = useRef(null)
  const [progress, setProgress] = useState(0)
  const n = servico.passos.length

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      setProgress(span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1)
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

  const ativo = Math.min(n - 1, Math.floor(progress * n))

  return (
    <section className="steps" id="servico" ref={ref}>
      <div className="steps__sticky">
        <div className="container steps__grid">
          <div>
            <p className="eyebrow">Serviço</p>
            <h2>{servico.titulo}</h2>
            <div className="steps__bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${(ativo + 1) / n})` }} />
            </div>
            <p className="steps__big" aria-hidden="true">
              {String(ativo + 1).padStart(2, '0')}
              <small>/{String(n).padStart(2, '0')}</small>
            </p>
          </div>
          <ol>
            {servico.passos.map((p, i) => (
              <li key={p} className={i === ativo ? 'on' : i < ativo ? 'done' : ''}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                {p}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
