// Cena animada do caminhão passando pelo pórtico HS-WIM, desenhada em canvas 2D.
// Unidades do mundo em metros: x para frente, y para cima a partir do asfalto.

const RED = '#e8283f'
const R = 0.53 // raio da roda
const VIS = 0.55 // fator de velocidade na tela (89 km/h reais ficam rápidos demais para ler)
const STATION = 95 // distância entre estações HS-WIM
const DX = 0.5 // inclinação da profundidade (px horizontais por px vertical)
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif'

const wrap = (v, p) => ((v % p) + p) % p

function random(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

export function createScene(canvas, opts) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return { setConfig() {}, destroy() {} }

  const variant = opts.variant || 'hero'
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const mark = new Image()
  mark.src = '/img/mark.png'

  let cfg = opts.config
  let W = 1, H = 1, dpr = 1, k = 20, gy = 0, ox = 0, roadFar = 0, roadNear = 0, horizon = 0
  let pos = 0, prevP = 0, time = 0, entry = 0, speed = 89
  let next = 30
  let read = 0, phase = 'cruise', doneAt = 0, sensorFlash = 0
  let flash = []
  let raf = 0, last = 0, visible = true, destroyed = false

  // ---------- cenário gerado uma vez ----------
  const rnd = random(897)
  const FAR_P = 240, NEAR_P = 320
  const farTrees = []
  for (let u = 0; u < FAR_P; u += 1.6 + rnd() * 3.2) farTrees.push({ u, h: 3 + rnd() * 4, w: 2 + rnd() * 2.6 })
  const nearTrees = []
  for (let u = 0; u < NEAR_P; u += 14 + rnd() * 34) nearTrees.push({ u, h: 4.5 + rnd() * 3.5, w: 3 + rnd() * 2.5 })
  const streaks = Array.from({ length: 80 }, () => ({ u: rnd() * 60, d: rnd(), len: 0.6 + rnd() * 3, a: 0.03 + rnd() * 0.08, light: rnd() > 0.55 }))
  const tufts = Array.from({ length: 70 }, () => ({ u: rnd() * 40, d: rnd(), h: 0.15 + rnd() * 0.35, lean: rnd() * 0.3 - 0.1 }))

  // ---------- layout ----------
  function bounds(c) {
    const xs = [...c.axles, ...c.beds.flat()]
    return { front: 1.75, rear: Math.min(...xs) - 0.35 }
  }

  function fit() {
    const { front, rear } = bounds(cfg)
    const L = opts.fitLength || front - rear
    const hero = variant === 'hero'
    const narrow = W < 640
    k = Math.min((W * (narrow ? 0.92 : hero ? 0.8 : 0.8)) / L, (H * (hero ? 0.36 : 0.46)) / 4.2)
    gy = H * (hero ? 0.76 : 0.74)
    ox = W / 2 - ((front + rear) / 2) * k
    roadFar = gy - 1.05 * k
    roadNear = gy + 0.8 * k
    horizon = roadFar - 1.2 * k
  }

  function layout() {
    const r = canvas.getBoundingClientRect()
    W = Math.max(1, r.width)
    H = Math.max(1, r.height)
    dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    fit()
  }

  // ---------- estado da leitura ----------
  function emit() {
    opts.onState && opts.onState({ phase, read, total: cfg.axles.length })
  }

  function resetReading() {
    read = 0
    flash = cfg.axles.map(() => 0)
    const P = pos + entry
    while (next - P < 12) next += STATION
    phase = 'cruise'
    emit()
  }

  function step(dt) {
    time += dt
    speed = 89 - 1.2 * Math.cos((time * Math.PI) / 3.4)
    pos += (speed / 3.6) * VIS * dt
    if (entry < 0) {
      entry += (0 - entry) * (1 - Math.exp(-dt * 2.4))
      if (entry > -0.02) entry = 0
    }
    const P = pos + entry

    cfg.axles.forEach((a, i) => {
      if (prevP + a < next && P + a >= next && i === read) {
        read++
        flash[i] = 1
        sensorFlash = 1
        phase = read === cfg.axles.length ? 'done' : 'reading'
        if (phase === 'done') doneAt = time
        emit()
      }
    })
    prevP = P

    if (phase === 'done' && time - doneAt > 1.8) {
      next += STATION
      phase = 'cruise'
      read = 0
      emit()
    } else if (phase === 'cruise' && next - P < 34) {
      phase = 'approach'
      emit()
    }

    for (let i = 0; i < flash.length; i++) flash[i] = Math.max(0, flash[i] - dt * 1.8)
    sensorFlash = Math.max(0, sensorFlash - dt * 3)
  }

  // ---------- desenho: fundo ----------
  function sky(c) {
    const g = c.createLinearGradient(0, 0, 0, horizon)
    g.addColorStop(0, '#0c1422')
    g.addColorStop(0.45, '#22385a')
    g.addColorStop(0.8, '#8b8ea6')
    g.addColorStop(1, '#eaa67d')
    c.fillStyle = g
    c.fillRect(0, 0, W, horizon + 2)
    const sx = W * 0.8, sy = horizon - 0.6 * k
    const s = c.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.45)
    s.addColorStop(0, 'rgba(255,214,170,.6)')
    s.addColorStop(0.22, 'rgba(255,168,120,.2)')
    s.addColorStop(1, 'rgba(255,160,120,0)')
    c.fillStyle = s
    c.fillRect(0, 0, W, horizon + 2)
    c.fillStyle = '#ffe6c8'
    c.beginPath()
    c.arc(sx, sy, Math.max(7, 0.6 * k), 0, 7)
    c.fill()
  }

  function ridge(c, f, amp, color, seed) {
    c.fillStyle = color
    c.beginPath()
    c.moveTo(0, horizon + 2)
    const shift = pos * f * k
    for (let x = 0; x <= W + 8; x += 8) {
      const u = (x + shift) / k
      const y = horizon - amp * k * (0.55 + 0.25 * Math.sin(u * 0.045 + seed) + 0.15 * Math.sin(u * 0.11 + seed * 2) + 0.05 * Math.sin(u * 0.31 + seed * 3))
      c.lineTo(x, y)
    }
    c.lineTo(W, horizon + 2)
    c.closePath()
    c.fill()
  }

  function forest(c, list, P, f, s, base, color) {
    c.fillStyle = color
    const sk = k * s
    for (const t of list) {
      const x = (wrap(t.u - pos * f, P) - 8) * sk
      if (x < -t.w * sk || x > W + t.w * sk) continue
      const h = t.h * sk, w = t.w * sk
      c.fillRect(x - 0.06 * sk, base - h * 0.45, 0.12 * sk, h * 0.45)
      c.beginPath()
      c.ellipse(x, base - h * 0.62, w * 0.5, h * 0.36, 0, 0, 7)
      c.ellipse(x - w * 0.3, base - h * 0.45, w * 0.32, h * 0.24, 0, 0, 7)
      c.ellipse(x + w * 0.32, base - h * 0.5, w * 0.3, h * 0.26, 0, 0, 7)
      c.fill()
    }
  }

  function verge(c) {
    const g = c.createLinearGradient(0, horizon, 0, roadFar)
    g.addColorStop(0, '#2a3331')
    g.addColorStop(1, '#161c20')
    c.fillStyle = g
    c.fillRect(0, horizon, W, roadFar - horizon + 1)
  }

  function guardrail(c) {
    const f = 0.92, s = 0.92 * k
    const base = roadFar + 0.04 * k
    const hgt = 0.75 * s
    const gap = 2 * s
    c.fillStyle = '#1a1f26'
    for (let x = -wrap(pos * f * k, gap); x < W + gap; x += gap) c.fillRect(x, base - hgt, 0.1 * s, hgt)
    const g = c.createLinearGradient(0, base - hgt, 0, base - hgt + 0.3 * s)
    g.addColorStop(0, '#b7bec8')
    g.addColorStop(0.5, '#5f6875')
    g.addColorStop(1, '#2b323c')
    c.fillStyle = g
    c.fillRect(0, base - hgt, W, 0.3 * s)
  }

  function road(c) {
    const g = c.createLinearGradient(0, roadFar, 0, roadNear)
    g.addColorStop(0, '#2e343d')
    g.addColorStop(1, '#1c2027')
    c.fillStyle = g
    c.fillRect(0, roadFar, W, roadNear - roadFar)

    c.fillStyle = 'rgba(232,234,238,.5)'
    c.fillRect(0, roadFar + 0.06 * k, W, 0.05 * k)
    c.fillRect(0, roadNear - 0.12 * k, W, 0.07 * k)

    // faixa tracejada entre as pistas
    const dy = roadFar + 0.36 * k
    c.fillStyle = 'rgba(240,242,245,.72)'
    for (let x = -wrap(pos * k, 9 * k); x < W; x += 9 * k) c.fillRect(x, dy, 3.2 * k, 0.06 * k)

    // textura do asfalto em movimento
    const blur = (speed / 89) * 1.4
    for (const s of streaks) {
      const x = wrap(s.u * k - pos * k, 60 * k) - 5 * k
      if (x > W + 5 * k) continue
      const y = roadFar + 0.12 * k + s.d * (roadNear - roadFar - 0.3 * k)
      c.fillStyle = s.light ? `rgba(220,226,240,${s.a})` : `rgba(4,8,14,${s.a * 2})`
      c.fillRect(x, y, s.len * k * blur, Math.max(1, 0.025 * k))
    }
  }

  // ---------- estação HS-WIM (sensores e pórtico) ----------
  function stations(fn) {
    for (const s of [next - STATION, next, next + STATION]) {
      const x = ox + (s - pos) * k
      if (x < -12 * k || x > W + 12 * k) continue
      fn(x, s === next)
    }
  }

  function strip(c, x, glow) {
    const xf = x + DX * (gy - roadFar)
    const xn = x - DX * (roadNear - gy)
    const t = 0.11 * k
    c.fillStyle = '#10151c'
    c.beginPath()
    c.moveTo(xf - t, roadFar + 0.1 * k)
    c.lineTo(xf + t, roadFar + 0.1 * k)
    c.lineTo(xn + t, roadNear - 0.14 * k)
    c.lineTo(xn - t, roadNear - 0.14 * k)
    c.closePath()
    c.fill()
    c.strokeStyle = `rgba(233,187,86,${0.6 + glow * 0.4})`
    c.lineWidth = Math.max(1.2, 0.045 * k)
    c.beginPath()
    c.moveTo(xf, roadFar + 0.1 * k)
    c.lineTo(xn, roadNear - 0.14 * k)
    c.stroke()
    if (glow > 0) {
      c.save()
      c.globalAlpha = glow
      c.shadowColor = '#ffcf6a'
      c.shadowBlur = 0.8 * k
      c.stroke()
      c.restore()
    }
  }

  function gantryGeometry(x) {
    const farBase = roadFar - 0.15 * k
    const nearBase = roadNear + 0.6 * k
    const xf = x + DX * (gy - farBase) + 0.6 * k
    const xn = x - DX * (nearBase - gy) - 0.6 * k
    const top = 6.6 * k
    return { xf, xn, farBase, nearBase, yf: farBase - top, yn: nearBase - top }
  }

  function post(c, x, base, top, w, light) {
    const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0)
    g.addColorStop(0, light ? '#3c4652' : '#1d242d')
    g.addColorStop(0.45, light ? '#a7b1bc' : '#59636f')
    g.addColorStop(1, light ? '#2c343e' : '#151a21')
    c.fillStyle = g
    c.fillRect(x - w / 2, top, w, base - top)
    c.fillStyle = light ? '#6b737c' : '#3a4048'
    c.fillRect(x - w, base - 0.5 * k, w * 2, 0.5 * k)
  }

  function gantryBack(c, x) {
    const g = gantryGeometry(x)
    post(c, g.xf, g.farBase, g.yf - 0.2 * k, 0.28 * k, false)
  }

  function gantryFront(c, x) {
    const g = gantryGeometry(x)
    // viga
    c.lineCap = 'butt'
    c.strokeStyle = '#2a323c'
    c.lineWidth = 0.42 * k
    c.beginPath()
    c.moveTo(g.xf, g.yf)
    c.lineTo(g.xn, g.yn)
    c.stroke()
    c.strokeStyle = '#8a95a3'
    c.lineWidth = 0.08 * k
    c.beginPath()
    c.moveTo(g.xf, g.yf - 0.17 * k)
    c.lineTo(g.xn, g.yn - 0.17 * k)
    c.stroke()

    // placa HS-WIM sobre a faixa do caminhão
    // eixo da placa vai do poste próximo ao distante, para o texto ler da esquerda para a direita
    const len = Math.hypot(g.xf - g.xn, g.yf - g.yn)
    const ux = (g.xf - g.xn) / len, uy = (g.yf - g.yn) / len
    const t0 = 0.22, t1 = 0.7
    c.save()
    c.translate(g.xn + ux * len * t0, g.yn + uy * len * t0)
    c.transform(ux, uy, 0, 1, 0, 0)
    const pw = len * (t1 - t0), ph = 1.25 * k
    c.fillStyle = '#123049'
    c.fillRect(0, -ph - 0.2 * k, pw, ph)
    c.strokeStyle = '#c3ccd5'
    c.lineWidth = Math.max(1, 0.05 * k)
    c.strokeRect(0.08 * k, -ph - 0.12 * k, pw - 0.16 * k, ph - 0.16 * k)
    c.fillStyle = '#fff'
    c.font = `700 ${0.62 * k}px ${FONT}`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText('HS-WIM', pw / 2, -ph / 2 - 0.2 * k)
    // câmeras sob a viga
    for (const u of [0.2, 0.75]) {
      c.fillStyle = '#1c242d'
      c.fillRect(pw * u - 0.05 * k, 0.15 * k, 0.1 * k, 0.35 * k)
      c.fillStyle = '#c7ced6'
      c.fillRect(pw * u - 0.35 * k, 0.45 * k, 0.6 * k, 0.28 * k)
      c.fillStyle = '#ff4a3a'
      c.fillRect(pw * u - 0.3 * k, 0.53 * k, 0.08 * k, 0.08 * k)
    }
    c.restore()

    post(c, g.xn, g.nearBase, g.yn - 0.2 * k, 0.36 * k, true)
  }

  // ---------- desenho: caminhão (coordenadas em metros, y para cima) ----------
  function text(c, str, x, y, size, color, weight = 800) {
    c.save()
    c.translate(x, y)
    c.scale(1 / k, -1 / k)
    c.font = `${weight} ${size * k}px ${FONT}`
    c.textAlign = 'center'
    c.textBaseline = 'alphabetic'
    c.fillStyle = color
    c.fillText(str, 0, 0)
    c.restore()
  }

  function logo(c, x, yTop, w) {
    if (!mark.complete || !mark.naturalWidth) return
    const h = (w * mark.naturalHeight) / mark.naturalWidth
    c.save()
    c.translate(x, yTop)
    c.scale(1, -1)
    c.drawImage(mark, 0, 0, w, h)
    c.restore()
  }

  function rect(c, x0, y0, x1, y1, color) {
    c.fillStyle = color
    c.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0))
  }

  function poly(c, pts, color) {
    c.beginPath()
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    c.closePath()
    c.fillStyle = color
    c.fill()
  }

  function bed(c, front, rear, idx, rigid) {
    const len = front - rear
    rect(c, rear, 1.02, front, 1.28, '#15181e')
    rect(c, rear, 1.28, front, 1.44, '#2a2f37')
    rect(c, rear, 1.31, front, 1.37, RED)

    const g = c.createLinearGradient(0, 1.44, 0, 3.92)
    g.addColorStop(0, '#2b3340')
    g.addColorStop(0.6, '#465265')
    g.addColorStop(1, '#6a778a')
    c.fillStyle = g
    c.fillRect(rear, 1.44, len, 2.46)

    // lona ondulando com o vento
    const n = Math.max(3, Math.round(len / 1.15))
    const w = len / n
    for (let i = 0; i < n; i++) {
      const x = rear + i * w
      const a = 0.04 + 0.035 * Math.sin(time * 5.4 + i * 1.7 + idx * 2.3)
      c.fillStyle = `rgba(196,214,238,${Math.max(0, a)})`
      c.fillRect(x + w * 0.18, 1.5, w * 0.46, 2.34)
      c.fillStyle = `rgba(4,8,16,${0.05 + 0.04 * Math.sin(time * 5.4 + i * 1.7 + idx * 2.3 + 1.4)})`
      c.fillRect(x + w * 0.66, 1.5, w * 0.3, 2.34)
      if (i) rect(c, x - 0.025, 1.44, x + 0.025, 3.9, 'rgba(12,15,21,.6)')
    }
    rect(c, rear, 3.86, front, 3.97, '#9aa3b0')
    rect(c, front - 0.14, 1.44, front, 3.97, '#232933')
    rect(c, rear, 1.44, rear + 0.14, 3.97, '#232933')

    if (idx === 0) {
      const cx = rear + len / 2
      const size = Math.min(1.0, len * 0.1)
      logo(c, cx - size * 4.1, 2.95, size * 2.3)
      text(c, 'NESHER', cx + size * 0.6, 2.35, size, '#f5f6f8')
      text(c, 'CALIBRAÇÃO', cx + size * 0.6, 1.88, size * 0.34, 'rgba(245,246,248,.78)', 600)
    }

    rect(c, rear - 0.05, 1.05, rear + 0.08, 1.24, '#ff3b4f')
    rect(c, rear + 0.05, 0.45, rear + 0.12, 1.02, '#1b1e24')
    rect(c, rear + 0.05, 0.42, rear + 1.4, 0.5, '#1b1e24')

    if (!rigid) {
      const lx = front - 1.7
      rect(c, lx - 0.06, 0.32, lx + 0.06, 1.02, '#2a2f37')
      rect(c, lx - 0.17, 0.28, lx + 0.17, 0.35, '#2a2f37')
    }
  }

  function cab(c) {
    rect(c, -1.24, 1.0, -1.12, 3.9, '#a9b0ba')
    rect(c, -1.24, 3.75, -1.12, 3.9, '#5b626c')

    const g = c.createLinearGradient(0, 0.95, 0, 3.4)
    g.addColorStop(0, '#bfc5cd')
    g.addColorStop(0.3, '#eef0f3')
    g.addColorStop(1, '#f7f8fa')
    poly(c, [[-1.1, 0.95], [-1.1, 3.25], [-1.0, 3.38], [1.2, 3.38], [1.45, 3.2], [1.58, 1.3], [1.6, 0.95]], g)
    poly(c, [[-1.05, 3.38], [-0.95, 4.0], [0.55, 4.0], [1.15, 3.38]], '#e2e6eb')
    rect(c, -1.0, 3.38, 1.15, 3.42, 'rgba(0,0,0,.12)')

    const glass = c.createLinearGradient(0, 2.1, 0, 3.1)
    glass.addColorStop(0, '#16222f')
    glass.addColorStop(1, '#4a6684')
    poly(c, [[1.22, 3.24], [1.45, 3.14], [1.53, 2.16], [1.28, 2.2]], glass)
    poly(c, [[0.25, 2.2], [1.15, 2.2], [1.15, 3.06], [0.36, 3.06]], glass)
    poly(c, [[0.45, 2.25], [0.62, 2.25], [0.95, 3.0], [0.78, 3.0]], 'rgba(255,255,255,.12)')

    c.strokeStyle = 'rgba(0,0,0,.25)'
    c.lineWidth = 0.02
    c.strokeRect(-0.05, 1.0, 1.25, 2.14)

    rect(c, -1.1, 1.78, 1.56, 1.96, RED)
    rect(c, -1.1, 1.72, 1.56, 1.76, '#9c1325')
    logo(c, 0.05, 1.68, 0.95)

    rect(c, 0.95, 0.52, 1.66, 1.0, '#22262c')
    rect(c, 1.46, 0.88, 1.63, 1.06, '#ffe9b0')
    c.strokeStyle = '#2a2e35'
    c.lineWidth = 0.04
    c.beginPath()
    c.moveTo(1.42, 2.95)
    c.lineTo(1.74, 2.88)
    c.stroke()
    rect(c, 1.68, 2.45, 1.8, 3.0, '#1d2127')

    rect(c, 0.1, 0.55, 0.9, 0.95, '#1d2127')
    rect(c, 0.12, 0.72, 0.88, 0.76, '#4c535d')

    const tank = c.createLinearGradient(0, 0.55, 0, 0.98)
    tank.addColorStop(0, '#6f7782')
    tank.addColorStop(0.6, '#e4e8ed')
    tank.addColorStop(1, '#8f98a3')
    c.fillStyle = tank
    c.fillRect(-0.95, 0.55, 0.8, 0.43)

    // caixa de roda
    c.fillStyle = '#0d0f13'
    c.beginPath()
    c.arc(0, R, R + 0.12, 0, Math.PI)
    c.fill()
  }

  function wheel(c, x, i) {
    const ang = (pos / R) * 0.35
    c.save()
    c.translate(x, R)
    c.fillStyle = '#0f1115'
    c.beginPath()
    c.arc(0, 0, R, 0, 7)
    c.fill()
    c.rotate(-ang)
    c.fillStyle = '#23272e'
    for (let j = 0; j < 18; j++) {
      c.rotate((Math.PI * 2) / 18)
      c.fillRect(R - 0.06, -0.02, 0.05, 0.04)
    }
    c.strokeStyle = '#2a2e35'
    c.lineWidth = 0.03
    c.beginPath()
    c.arc(0, 0, R * 0.8, 0, 7)
    c.stroke()
    const g = c.createRadialGradient(-0.05, 0.06, 0.02, 0, 0, 0.3)
    g.addColorStop(0, '#e4e8ed')
    g.addColorStop(1, '#78808b')
    c.fillStyle = g
    c.beginPath()
    c.arc(0, 0, 0.3, 0, 7)
    c.fill()
    c.fillStyle = '#4a515b'
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4
      c.beginPath()
      c.arc(Math.cos(a) * 0.19, Math.sin(a) * 0.19, 0.035, 0, 7)
      c.fill()
    }
    c.fillStyle = '#c4cad2'
    c.beginPath()
    c.arc(0, 0, 0.1, 0, 7)
    c.fill()
    c.fillStyle = RED
    c.fillRect(0.21, -0.02, 0.07, 0.04)
    c.restore()

    const f = flash[i] || 0
    if (f > 0) {
      const glow = c.createRadialGradient(x, 0.05, 0, x, 0.05, 1.1)
      glow.addColorStop(0, `rgba(255,70,90,${0.75 * f})`)
      glow.addColorStop(1, 'rgba(255,70,90,0)')
      c.fillStyle = glow
      c.fillRect(x - 1.1, -0.4, 2.2, 1.5)
    }
  }

  function truck(c) {
    const rigid = !!cfg.rigido
    const axles = cfg.axles
    const { front, rear } = bounds(cfg)

    c.save()
    c.translate(ox + entry * k, gy)
    c.scale(k, -k)

    const sh = c.createLinearGradient(0, -0.25, 0, 0.2)
    sh.addColorStop(0, 'rgba(0,0,0,0)')
    sh.addColorStop(0.6, 'rgba(0,0,0,.5)')
    sh.addColorStop(1, 'rgba(0,0,0,0)')
    c.fillStyle = sh
    c.fillRect(rear - 0.3, -0.25, front - rear + 0.6, 0.45)

    const tractor = rigid ? axles : axles.filter((a) => a >= cfg.beds[0][0] - 2.9)
    const chassisEnd = rigid ? cfg.beds[0][1] + 0.2 : Math.min(...tractor) - 0.75
    rect(c, chassisEnd, 0.72, 1.1, 1.02, '#16191f')
    if (!rigid) {
      const rearAx = tractor.slice(1)
      const fx = rearAx.reduce((s, a) => s + a, 0) / rearAx.length
      rect(c, fx - 0.65, 1.0, fx + 0.65, 1.1, '#3a3f47')
      rect(c, chassisEnd + 0.02, 0.4, chassisEnd + 0.09, 0.95, '#1b1e24')
    }

    cfg.beds.forEach(([f, r], i) => bed(c, f, r, i, rigid))

    const lift = 0.022 * Math.sin(pos * 0.9) + 0.012 * Math.sin(pos * 2.3 + 1)
    const pitch = 0.004 * Math.sin(pos * 0.7 + 0.5)
    c.save()
    c.translate(0, 1 + lift)
    c.rotate(pitch)
    c.translate(0, -1)
    cab(c)
    c.restore()

    axles.forEach((a, i) => wheel(c, a, i))

    c.strokeStyle = '#15181d'
    c.lineWidth = 0.09
    axles.forEach((a, i) => {
      if (i === 0) return
      c.beginPath()
      c.arc(a, R, R + 0.1, 0.12 * Math.PI, 0.88 * Math.PI)
      c.stroke()
    })
    c.restore()
  }

  // ---------- primeiro plano ----------
  function foreground(c) {
    const g = c.createLinearGradient(0, roadNear, 0, H)
    g.addColorStop(0, '#171c21')
    g.addColorStop(1, '#0a0d12')
    c.fillStyle = g
    c.fillRect(0, roadNear, W, H - roadNear)

    const f = 1.15
    c.strokeStyle = 'rgba(70,86,70,.55)'
    c.lineWidth = Math.max(1, 0.03 * k)
    for (const t of tufts) {
      const x = wrap(t.u * k - pos * f * k, 40 * k) - 2 * k
      if (x > W + k) continue
      const y = roadNear + 0.15 * k + t.d * (H - roadNear)
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(x + t.lean * k, y - t.h * k)
      c.stroke()
    }

    const gap = 28 * k * 1.12
    for (let x = -wrap(pos * 1.12 * k, gap); x < W + gap; x += gap) {
      const base = roadNear + 0.3 * k
      c.fillStyle = '#e9ecef'
      c.fillRect(x, base - 1.05 * k, 0.13 * k, 1.05 * k)
      c.fillStyle = RED
      c.fillRect(x, base - 0.95 * k, 0.13 * k, 0.16 * k)
    }
  }

  function draw() {
    const c = ctx
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.clearRect(0, 0, W, H)
    sky(c)
    ridge(c, 0.03, 3.4, '#3a4766', 1)
    ridge(c, 0.08, 2.1, '#26324a', 4)
    forest(c, farTrees, FAR_P, 0.2, 0.45, horizon + 0.2 * k, '#2a3648')
    verge(c)
    forest(c, nearTrees, NEAR_P, 0.5, 0.78, roadFar - 0.35 * k, '#1b2631')
    guardrail(c)
    road(c)
    stations((x, cur) => {
      strip(c, x, cur ? sensorFlash : 0)
      strip(c, x + 1.8 * k, cur ? sensorFlash * 0.6 : 0)
      gantryBack(c, x)
    })
    truck(c)
    stations((x) => gantryFront(c, x))
    foreground(c)
  }

  // ---------- laço ----------
  function frame(now) {
    raf = 0
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
    last = now
    step(dt)
    draw()
    opts.onSpeed && opts.onSpeed(speed)
    schedule()
  }

  function schedule() {
    if (raf || destroyed) return
    if (!visible || document.hidden || reduce.matches) {
      last = 0
      return
    }
    raf = requestAnimationFrame(frame)
  }

  function stop() {
    cancelAnimationFrame(raf)
    raf = 0
    last = 0
  }

  function refresh() {
    stop()
    if (reduce.matches) {
      entry = 0
      draw()
    } else schedule()
  }

  function enterFromLeft() {
    if (reduce.matches) return
    entry = -(ox / k + 1.75 + 1.5)
    prevP = pos + entry
  }

  layout()
  next = pos + (W - ox) / k + 6
  resetReading()
  if (opts.enter) enterFromLeft()
  draw()

  mark.onload = () => !raf && draw()
  const ro = new ResizeObserver(() => {
    layout()
    draw()
  })
  ro.observe(canvas)
  const io = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting
    refresh()
  })
  io.observe(canvas)
  document.addEventListener('visibilitychange', refresh)
  reduce.addEventListener?.('change', refresh)

  return {
    setConfig(next) {
      cfg = next
      fit()
      resetReading()
      enterFromLeft()
      if (!raf) draw()
      refresh()
    },
    destroy() {
      destroyed = true
      stop()
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      reduce.removeEventListener?.('change', refresh)
    },
  }
}
