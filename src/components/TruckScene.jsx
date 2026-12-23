import { useEffect, useRef, useState } from 'react'
import { createScene } from '../scene/engine.js'

const STATUS = {
  cruise: () => 'Em deslocamento',
  approach: () => 'Aproximando do sensor',
  reading: (s) => `Lendo eixo ${s.read} de ${s.total}`,
  done: (s) => `Passagem registrada · ${s.total} eixos`,
}

export default function TruckScene({ config, variant = 'hero', fitLength, className = '' }) {
  const canvasRef = useRef(null)
  const sceneRef = useRef(null)
  const speedRef = useRef(null)
  const prevConfig = useRef(config)
  const [state, setState] = useState({ phase: 'cruise', read: 0, total: config.axles.length })

  useEffect(() => {
    const scene = createScene(canvasRef.current, {
      config: prevConfig.current,
      variant,
      fitLength,
      enter: true,
      onState: setState,
      onSpeed: (s) => {
        const el = speedRef.current
        const v = String(Math.round(s))
        if (el && el.textContent !== v) el.textContent = v
      },
    })
    sceneRef.current = scene
    return () => scene.destroy()
  }, [variant, fitLength])

  useEffect(() => {
    if (prevConfig.current === config) return
    prevConfig.current = config
    sceneRef.current?.setConfig(config)
  }, [config])

  return (
    <div className={`scene scene--${variant} ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="hud" aria-hidden="true">
        <p className="hud__label">
          <span className={`hud__led hud__led--${state.phase}`} />
          HS-WIM · pesagem em movimento
        </p>
        <p className="hud__speed">
          <b ref={speedRef}>89</b>
          <span>km/h</span>
        </p>
        <div className="hud__axles">
          {Array.from({ length: state.total }, (_, i) => (
            <i key={i} className={i < state.read ? 'on' : ''} />
          ))}
        </div>
        <p className="hud__status">{STATUS[state.phase](state)}</p>
      </div>
    </div>
  )
}
