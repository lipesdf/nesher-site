import { useEffect, useRef, useState } from 'react'
import { historico } from '../content.js'

function CountUp({ value }) {
  const ref = useRef(null)
  const m = value.match(/^(\D*)([\d.]+)(.*)$/)
  const alvo = m ? Number(m[2].replace(/\./g, '')) : 0
  const [n, setN] = useState(alvo)

  useEffect(() => {
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setN(0)
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / 1400)
        setN(Math.round(alvo * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  if (!m) return <b>{value}</b>
  return (
    <b ref={ref} aria-label={value}>
      {m[1]}
      {n.toLocaleString('pt-BR')}
      {m[3]}
    </b>
  )
}

export default function History() {
  return (
    <section className="section history" id="historico">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Histórico</p>
          <h2>{historico.titulo}</h2>
        </div>
        <ul className="history__list">
          {historico.itens.map((h, i) => (
            <li key={h.valor} data-reveal style={{ '--d': `${i * 110}ms` }}>
              <CountUp value={h.valor} />
              <span>{h.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
