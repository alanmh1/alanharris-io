import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react"

const W = 600
const H = 720
const COLS = 5
const ROWS = 6

// Jewel primitives from the design system (violet + light tints have no semantic token).
const VIOLET = "hsl(260.2 53.4% 40.4%)"
const VIOLET_DEEP = "hsl(262 55% 28%)"
const COBALT_DEEP = "hsl(227.5 72% 21%)"
const RUBY_DEEP = "hsl(347 70% 25%)"
const AMBER_MID = "hsl(37.1 81.6% 51%)"
const AMBER_PALE = "hsl(41.9 91.5% 90.8%)"

// Darker panes only, so the amber + cream growth line reads clearly on top.
const PALETTE = [
  "var(--primary)",
  "var(--secondary)",
  VIOLET,
  COBALT_DEEP,
  "var(--primary)",
  RUBY_DEEP,
  VIOLET_DEEP,
  VIOLET,
  "var(--primary)",
  "var(--secondary)",
  COBALT_DEEP,
  "var(--success)",
]

function seeded(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Pane = { points: string; fill: string; opacity: number }

function buildBackground(): Pane[] {
  const rand = seeded(17)
  const pts: [number, number][][] = []
  for (let r = 0; r <= ROWS; r++) {
    const row: [number, number][] = []
    for (let c = 0; c <= COLS; c++) {
      const interiorX = c > 0 && c < COLS
      const interiorY = r > 0 && r < ROWS
      const x = c * (W / COLS) + (interiorX ? (rand() - 0.5) * 70 : 0)
      const y = r * (H / ROWS) + (interiorY ? (rand() - 0.5) * 70 : 0)
      row.push([x, y])
    }
    pts.push(row)
  }
  const panes: Pane[] = []
  const fmt = (p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const a = pts[r][c]
      const b = pts[r][c + 1]
      const d = pts[r + 1][c]
      const e = pts[r + 1][c + 1]
      const tris = (r + c) % 2 === 0 ? [[a, b, e], [a, e, d]] : [[a, b, d], [b, e, d]]
      for (const t of tris) {
        panes.push({
          points: fmt(t as [number, number][]),
          fill: PALETTE[Math.floor(rand() * PALETTE.length)],
          opacity: 0.82 + rand() * 0.18,
        })
      }
    }
  }
  return panes
}

type Pt = [number, number]

// Growth chart: peaks and valleys trending up, left to right, ending top-right.
const CHART: Pt[] = [
  [-10, 610],
  [100, 480],
  [168, 548],
  [262, 372],
  [326, 440],
  [404, 262],
  [450, 318],
  [500, 196],
]
const HALF = 21

const CREAM_FILLS = ["var(--background)", AMBER_PALE]
const AMBER_FILLS = ["var(--accent)", AMBER_MID]

function buildChart(): Pane[] {
  // subdivide each segment once for a more glass-cut look
  const pts: Pt[] = []
  CHART.forEach((p, i) => {
    if (i > 0) {
      const q = CHART[i - 1]
      pts.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])
    }
    pts.push(p)
  })
  const norm = (a: Pt, b: Pt): Pt => {
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const l = Math.hypot(dx, dy)
    return [-dy / l, dx / l]
  }
  const top: Pt[] = []
  const bot: Pt[] = []
  pts.forEach((p, i) => {
    const n1 = i > 0 ? norm(pts[i - 1], p) : norm(p, pts[i + 1])
    const n2 = i < pts.length - 1 ? norm(p, pts[i + 1]) : n1
    let mx = n1[0] + n2[0]
    let my = n1[1] + n2[1]
    const ml = Math.hypot(mx, my)
    mx /= ml
    my /= ml
    const len = Math.min(HALF / (mx * n1[0] + my * n1[1]), HALF * 1.9)
    // n points to the visual underside for a left-to-right line
    bot.push([p[0] + mx * len, p[1] + my * len])
    top.push([p[0] - mx * len, p[1] - my * len])
  })
  const fmt = (p: Pt[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")
  const panes: Pane[] = []
  for (let i = 0; i < pts.length - 1; i++) {
    panes.push({ points: fmt([top[i], top[i + 1], pts[i + 1], pts[i]]), fill: CREAM_FILLS[i % 2], opacity: 1 })
    panes.push({ points: fmt([pts[i], pts[i + 1], bot[i + 1], bot[i]]), fill: AMBER_FILLS[i % 2], opacity: 1 })
  }
  // arrowhead along the final segment direction
  const end = pts[pts.length - 1]
  const prev = pts[pts.length - 2]
  const dl = Math.hypot(end[0] - prev[0], end[1] - prev[1])
  const d: Pt = [(end[0] - prev[0]) / dl, (end[1] - prev[1]) / dl]
  const n: Pt = [-d[1], d[0]]
  const base: Pt = [end[0] - d[0] * 6, end[1] - d[1] * 6]
  const tip: Pt = [end[0] + d[0] * 74, end[1] + d[1] * 74]
  const wing = HALF * 2.7
  const wTop: Pt = [base[0] - n[0] * wing, base[1] - n[1] * wing]
  const wBot: Pt = [base[0] + n[0] * wing, base[1] + n[1] * wing]
  panes.push({ points: fmt([wTop, tip, base]), fill: "var(--background)", opacity: 1 })
  panes.push({ points: fmt([base, tip, wBot]), fill: "var(--accent)", opacity: 1 })
  return panes
}

const CHART_PANES = buildChart()

const ARCH = `M0,${H} V300 A300,300 0 0 1 ${W},300 V${H} Z`

// ---------- wipe-to-clean dust layer ----------
const VB = { x: -8, y: -8, w: W + 16, h: H + 16 }
const BRUSH = 45 // css px radius → ~90px soft stroke, matches the rag
const CELL = 24
const CLEAN_TARGET = 0.7
const GRID_C = Math.ceil(W / CELL)
const GRID_R = Math.ceil(H / CELL)
const INSIDE = new Uint8Array(GRID_C * GRID_R)
let INSIDE_TOTAL = 0
for (let gy = 0; gy < GRID_R; gy++) {
  for (let gx = 0; gx < GRID_C; gx++) {
    const cx = gx * CELL + CELL / 2
    const cy = gy * CELL + CELL / 2
    if (cy >= 300 || (cx - 300) ** 2 + (cy - 300) ** 2 <= 300 ** 2) {
      INSIDE[gy * GRID_C + gx] = 1
      INSIDE_TOTAL++
    }
  }
}

// Slow serpentine path for the touch auto-wipe (svg units).
const AUTO_PATH: Pt[] = []
for (let i = 0, y = 110; y <= 690; y += 80, i++) {
  AUTO_PATH.push(i % 2 === 0 ? [30, y] : [570, y])
  AUTO_PATH.push(i % 2 === 0 ? [570, y] : [30, y])
}

function drawDust(ctx: CanvasRenderingContext2D) {
  const rand = seeded(42)
  ctx.save()
  ctx.clip(new Path2D(ARCH))
  ctx.fillStyle = "rgba(128, 112, 92, 0.58)"
  ctx.fillRect(0, 0, W, H)
  for (let i = 0; i < 16; i++) {
    const x = rand() * W
    const y = rand() * H
    const r = 50 + rand() * 120
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, rand() > 0.45 ? "rgba(84, 68, 50, 0.34)" : "rgba(220, 206, 182, 0.3)")
    g.addColorStop(1, "rgba(128, 112, 92, 0)")
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  ctx.lineCap = "round"
  for (let i = 0; i < 10; i++) {
    const x = rand() * W
    const y = rand() * H * 0.85
    const len = 80 + rand() * 200
    ctx.strokeStyle = rand() > 0.5 ? `rgba(96, 80, 60, ${0.12 + rand() * 0.12})` : `rgba(230, 218, 196, ${0.12 + rand() * 0.12})`
    ctx.lineWidth = 6 + rand() * 16
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + (rand() - 0.5) * 70, y + len * 0.5, x + (rand() - 0.5) * 40, y + len)
    ctx.stroke()
  }
  for (let i = 0; i < 1400; i++) {
    ctx.fillStyle = rand() > 0.5 ? `rgba(70, 56, 40, ${0.08 + rand() * 0.18})` : `rgba(235, 225, 205, ${0.08 + rand() * 0.18})`
    ctx.fillRect(rand() * W, rand() * H, 1 + rand() * 2.2, 1 + rand() * 2.2)
  }
  ctx.restore()
}

// "clean me" traced into the dust with a fingertip, lower-left below the chart line.
// Single-stroke cursive (baseline y=0, x-height ~-26, ascender ~-56).
const SCRIPT_CLEAN =
  "M18,-22 C12,-30 0,-26 0,-12 C0,0 12,2 20,-6 " +
  "C26,-14 32,-40 30,-54 C28,-62 20,-56 22,-40 C23,-22 26,-2 34,-2 C40,-2 44,-8 46,-12 " +
  "C52,-12 60,-16 60,-22 C60,-30 46,-30 46,-16 C46,-2 58,0 66,-6 " +
  "C72,-12 80,-26 88,-24 C80,-28 72,-20 74,-10 C76,0 86,-4 88,-24 C88,-14 88,-2 94,-2 C98,-2 100,-6 102,-10 " +
  "C104,-16 104,-24 104,-26 C104,-18 104,-8 104,0 C106,-14 112,-26 120,-24 C126,-22 124,-8 126,-2 C128,2 134,-2 136,-6"
const SCRIPT_ME =
  "M158,-20 C160,-24 164,-26 164,-22 C164,-14 164,-6 164,0 C166,-14 170,-26 178,-24 C184,-22 182,-8 182,0 " +
  "C184,-14 188,-26 196,-24 C202,-22 200,-8 202,-2 C204,2 210,-2 214,-6 " +
  "C220,-10 228,-16 226,-22 C224,-30 212,-28 212,-14 C212,-2 224,2 234,-8"

function drawMessage(ctx: CanvasRenderingContext2D) {
  ctx.save()
  ctx.clip(new Path2D(ARCH))
  ctx.globalCompositeOperation = "destination-out"
  ctx.lineJoin = "round"
  ctx.lineCap = "round"
  ctx.shadowColor = "rgba(0, 0, 0, 0.6)"
  ctx.shadowBlur = 4
  ctx.translate(48, 690)
  ctx.rotate(-0.07)
  ctx.scale(1.15, 1.15)
  const words = [new Path2D(SCRIPT_CLEAN), new Path2D(SCRIPT_ME)]
  // main fingertip pass
  ctx.strokeStyle = "rgba(0, 0, 0, 0.9)"
  ctx.lineWidth = 7
  words.forEach((p) => ctx.stroke(p))
  // a second, slightly offset lighter pass so the edge feels uneven
  ctx.translate(0.9, 0.7)
  ctx.strokeStyle = "rgba(0, 0, 0, 0.45)"
  ctx.lineWidth = 5
  words.forEach((p) => ctx.stroke(p))
  // pressure blobs where the finger landed and lifted
  ctx.fillStyle = "rgba(0, 0, 0, 0.85)"
  for (const [x, y, r] of [[18, -22, 4.6], [136, -6, 4.2], [158, -20, 4.8], [234, -8, 4.4]]) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function erase(ctx: CanvasRenderingContext2D, a: Pt, b: Pt, r: number) {
  ctx.save()
  ctx.clip(new Path2D(ARCH))
  ctx.globalCompositeOperation = "destination-out"
  const dist = Math.hypot(b[0] - a[0], b[1] - a[1])
  const steps = Math.max(1, Math.ceil(dist / (r * 0.25)))
  for (let i = 0; i <= steps; i++) {
    const x = a[0] + ((b[0] - a[0]) * i) / steps
    const y = a[1] + ((b[1] - a[1]) * i) / steps
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, "rgba(0, 0, 0, 0.9)")
    g.addColorStop(0.55, "rgba(0, 0, 0, 0.55)")
    g.addColorStop(1, "rgba(0, 0, 0, 0)")
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

type Spark = { id: number; x: number; y: number; size: number; delay: number }
type Stroke = { r: number; pts: Pt[] }

function animateSpark(el: HTMLSpanElement | null) {
  if (!el || el.dataset.anim) return
  el.dataset.anim = "1"
  el.animate(
    [
      { opacity: 0, transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)" },
      { opacity: 1, transform: "translate(-50%, -50%) scale(1) rotate(45deg)", offset: 0.4 },
      { opacity: 0, transform: "translate(-50%, -50%) scale(0.3) rotate(90deg)" },
    ],
    { duration: 700, delay: Number(el.dataset.delay || 0), easing: "ease-out", fill: "both" },
  )
}

export function StainedGlassPanel() {
  const background = useMemo(buildBackground, [])
  const wrapRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<SVGRadialGradientElement>(null)
  const target = useRef({ x: 300, y: 260, hovering: false })

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ragRef = useRef<HTMLDivElement>(null)
  const geo = useRef({ s: 1, ox: 0, oy: 0 })
  const strokes = useRef<Stroke[]>([])
  const lastPt = useRef<Pt | null>(null)
  const cleaned = useRef(new Uint8Array(GRID_C * GRID_R))
  const cleanedCount = useRef(0)
  const doneRef = useRef(false)
  const pressed = useRef(false)
  const userTouched = useRef(false)
  const autoRef = useRef(false)
  const lastSpark = useRef(0)
  const sparkId = useRef(0)
  const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [done, setDone] = useState(reduced)
  const [sparks, setSparks] = useState<Spark[]>([])

  const toCss = (p: Pt): Pt => {
    const g = geo.current
    return [g.ox + (p[0] - VB.x) * g.s, g.oy + (p[1] - VB.y) * g.s]
  }

  const addSparks = useCallback((list: Omit<Spark, "id">[]) => {
    const items = list.map((s) => ({ ...s, id: ++sparkId.current }))
    setSparks((prev) => [...prev, ...items])
    const ids = new Set(items.map((s) => s.id))
    const maxDelay = Math.max(...items.map((s) => s.delay))
    window.setTimeout(() => setSparks((prev) => prev.filter((s) => !ids.has(s.id))), 800 + maxDelay)
  }, [])

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    autoRef.current = false
    setDone(true)
    const rand = Math.random
    const list: Omit<Spark, "id">[] = []
    for (let i = 0; i < 11; i++) {
      let p: Pt = [0, 0]
      do {
        p = [40 + rand() * (W - 80), 40 + rand() * (H - 80)]
      } while (p[1] < 300 && (p[0] - 300) ** 2 + (p[1] - 300) ** 2 > 260 ** 2)
      const [x, y] = toCss(p)
      list.push({ x, y, size: 18 + rand() * 18, delay: rand() * 450 })
    }
    addSparks(list)
  }, [addSparks])

  const wipe = useCallback(
    (p: Pt, r: number) => {
      if (doneRef.current) return
      const ctx = canvasRef.current?.getContext("2d")
      if (!ctx) return
      const last = lastPt.current
      if (!last) strokes.current.push({ r, pts: [p] })
      else strokes.current[strokes.current.length - 1].pts.push(p)
      erase(ctx, last ?? p, p, r)
      lastPt.current = p

      // mark coverage cells along the segment
      let fresh = false
      const a = last ?? p
      const dist = Math.hypot(p[0] - a[0], p[1] - a[1])
      const steps = Math.max(1, Math.ceil(dist / (CELL / 2)))
      const reach = r * 0.75
      for (let i = 0; i <= steps; i++) {
        const x = a[0] + ((p[0] - a[0]) * i) / steps
        const y = a[1] + ((p[1] - a[1]) * i) / steps
        const gx0 = Math.max(0, Math.floor((x - reach) / CELL))
        const gx1 = Math.min(GRID_C - 1, Math.floor((x + reach) / CELL))
        const gy0 = Math.max(0, Math.floor((y - reach) / CELL))
        const gy1 = Math.min(GRID_R - 1, Math.floor((y + reach) / CELL))
        for (let gy = gy0; gy <= gy1; gy++) {
          for (let gx = gx0; gx <= gx1; gx++) {
            const idx = gy * GRID_C + gx
            if (!INSIDE[idx] || cleaned.current[idx]) continue
            const cx = gx * CELL + CELL / 2
            const cy = gy * CELL + CELL / 2
            if ((cx - x) ** 2 + (cy - y) ** 2 <= reach * reach) {
              cleaned.current[idx] = 1
              cleanedCount.current++
              fresh = true
            }
          }
        }
      }
      if (!fresh) return
      const now = performance.now()
      if (now - lastSpark.current > 280) {
        lastSpark.current = now
        const n = 2 + Math.round(Math.random())
        const list: Omit<Spark, "id">[] = []
        for (let i = 0; i < n; i++) {
          const ang = Math.random() * Math.PI * 2
          const d = Math.random() * r * 0.8
          const [x, y] = toCss([p[0] + Math.cos(ang) * d, p[1] + Math.sin(ang) * d])
          list.push({ x, y, size: 9 + Math.random() * 8, delay: i * 90 })
        }
        addSparks(list)
      }
      if (cleanedCount.current / INSIDE_TOTAL >= CLEAN_TARGET) finish()
    },
    [addSparks, finish],
  )

  // size canvas, draw dust, replay any strokes (keeps progress across resizes)
  useEffect(() => {
    if (reduced) return
    const el = wrapRef.current
    const c = canvasRef.current
    if (!el || !c) return
    const setup = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const s = Math.min(w / VB.w, h / VB.h)
      const ox = (w - VB.w * s) / 2
      const oy = (h - VB.h * s) / 2
      geo.current = { s, ox, oy }
      c.width = Math.round(w * dpr)
      c.height = Math.round(h * dpr)
      const ctx = c.getContext("2d")
      if (!ctx) return
      ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * (ox - VB.x * s), dpr * (oy - VB.y * s))
      drawDust(ctx)
      drawMessage(ctx)
      for (const st of strokes.current) {
        st.pts.forEach((p, i) => erase(ctx, i === 0 ? p : st.pts[i - 1], p, st.r))
      }
    }
    setup()
    let alive = true
    // redraw once Fraunces is ready so the traced letters use the real font
    document.fonts?.ready.then(() => alive && setup())
    const ro = new ResizeObserver(setup)
    ro.observe(el)
    return () => {
      alive = false
      ro.disconnect()
    }
  }, [reduced])

  // touch devices: slow automatic wipe after 3s without interaction
  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: none)").matches) return
    let raf = 0
    const timer = window.setTimeout(() => {
      if (userTouched.current || doneRef.current) return
      autoRef.current = true
      lastPt.current = null
      const lens = AUTO_PATH.slice(1).map((p, i) => Math.hypot(p[0] - AUTO_PATH[i][0], p[1] - AUTO_PATH[i][1]))
      const total = lens.reduce((a, b) => a + b, 0)
      let travel = 0
      let prev = performance.now()
      const step = (t: number) => {
        if (!autoRef.current || doneRef.current) return
        travel += ((t - prev) / 1000) * 320
        prev = t
        let rem = Math.min(travel, total)
        let seg = 0
        while (seg < lens.length - 1 && rem > lens[seg]) rem -= lens[seg++]
        const a = AUTO_PATH[seg]
        const b = AUTO_PATH[seg + 1]
        const k = lens[seg] ? rem / lens[seg] : 0
        wipe([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], 44)
        if (travel < total) raf = requestAnimationFrame(step)
        else finish()
      }
      raf = requestAnimationFrame(step)
    }, 3000)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [reduced, wipe, finish])

  const toSvg = (e: PointerEvent<HTMLDivElement>): Pt => {
    const r = wrapRef.current!.getBoundingClientRect()
    const g = geo.current
    return [(e.clientX - r.left - g.ox) / g.s + VB.x, (e.clientY - r.top - g.oy) / g.s + VB.y]
  }

  const moveRag = (e: PointerEvent<HTMLDivElement>) => {
    const rag = ragRef.current
    const el = wrapRef.current
    if (!rag || !el || e.pointerType !== "mouse") return
    const r = el.getBoundingClientRect()
    rag.dataset.show = "true"
    rag.style.transform = `translate(${e.clientX - r.left - 28}px, ${e.clientY - r.top - 28}px) rotate(-12deg)`
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType === "mouse") return
    userTouched.current = true
    autoRef.current = false
    pressed.current = true
    lastPt.current = null
    e.currentTarget.setPointerCapture(e.pointerId)
    wipe(toSvg(e), BRUSH / geo.current.s)
  }

  const onUp = () => {
    pressed.current = false
    lastPt.current = null
  }

  const onLeave = () => {
    target.current.hovering = false
    lastPt.current = null
    if (ragRef.current) ragRef.current.dataset.show = "false"
  }

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    const cur = { x: 300, y: 260 }
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      if (document.visibilityState === "hidden") return
      const tg = target.current
      if (!tg.hovering) {
        const scroll = Math.min(window.scrollY * 0.5, 260)
        tg.x = reduce ? 300 : 300 + Math.sin(t / 2600) * 170
        tg.y = (reduce ? 260 : 260 + Math.cos(t / 3300) * 110) + scroll
      }
      cur.x += (tg.x - cur.x) * 0.06
      cur.y += (tg.y - cur.y) * 0.06
      const g = glowRef.current
      if (g) {
        g.setAttribute("cx", cur.x.toFixed(1))
        g.setAttribute("cy", cur.y.toFixed(1))
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = wrapRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    target.current.hovering = true
    target.current.x = ((e.clientX - r.left) / r.width) * W
    target.current.y = ((e.clientY - r.top) / r.height) * H
    if (reduced) return
    moveRag(e)
    if (e.pointerType === "mouse") userTouched.current = true
    if (e.pointerType === "mouse" || pressed.current) wipe(toSvg(e), BRUSH / geo.current.s)
  }

  return (
    <div className="mx-auto w-full max-w-[560px]" data-oid="9448ba0fee" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={onLeave}
      data-wipe={!reduced}
      data-done={done}
      className="relative aspect-[600/720] w-full data-[wipe=true]:cursor-none data-[wipe=true]:touch-none data-[done=true]:touch-auto" data-oid="0593f64dd0" data-oid-text-editable="false" data-oid-text-source="element:div|element:svg|expression:0d2297d0d7a5|expression:2da6a5e41897|expression:dd15e775cb5b"
    >
      <div className="pointer-events-none absolute -inset-10 rounded-full bg-gradient-to-tr from-primary/25 via-accent/30 to-secondary/25 blur-3xl" data-oid="74ba9256de" />
      <svg
        viewBox={`-8 -8 ${W + 16} ${H + 16}`}
        className="relative h-full w-full drop-shadow-[10px_12px_0_var(--foreground)]"
        role="img"
        aria-label="A stained-glass window of jewel-toned panes with an amber and cream growth chart line zigzagging upward to an arrowhead at the top right" data-oid="52c52a2bb9"
      >
        <defs>
          <clipPath id="sg-arch">
            <path d={ARCH} />
          </clipPath>
          <radialGradient ref={glowRef} id="sg-glow" gradientUnits="userSpaceOnUse" cx="300" cy="260" r="300">
            <stop offset="0%" stopColor="var(--background)" stopOpacity="0.6" />
            <stop offset="45%" stopColor="var(--background)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--background)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sg-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--background)" stopOpacity="0.25" />
            <stop offset="40%" stopColor="var(--background)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--foreground)" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path d={ARCH} fill="var(--foreground)" />
        <g clipPath="url(#sg-arch)" stroke="var(--foreground)" strokeWidth="4" strokeLinejoin="round">
          {background.map((p, i) => (
            <polygon
              key={i}
              points={p.points}
              fill={p.fill}
              fillOpacity={p.opacity}
              className="transition-[filter] duration-500 hover:brightness-125"
            />
          ))}
          <line x1="0" y1="480" x2={W} y2="480" strokeWidth="7" className="pointer-events-none" />
          <line x1="0" y1="240" x2={W} y2="240" strokeWidth="7" className="pointer-events-none" />
          <g strokeWidth="5">
            {CHART_PANES.map((p, i) => (
              <polygon key={i} points={p.points} fill={p.fill} className="transition-[filter] duration-500 hover:brightness-110" />
            ))}
          </g>
          <rect x="0" y="0" width={W} height={H} fill="url(#sg-sheen)" stroke="none" className="pointer-events-none" />
          <rect x="0" y="0" width={W} height={H} fill="url(#sg-glow)" stroke="none" className="pointer-events-none" style={{ mixBlendMode: "screen" }} />
        </g>
        <path d={ARCH} fill="none" stroke="var(--foreground)" strokeWidth="12" strokeLinejoin="round" />
      </svg>
      {!reduced && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          data-done={done}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-100 transition-opacity duration-700 data-[done=true]:opacity-0" data-oid="06383203cb"
        />
      )}
      {sparks.map((sp) => (
        <span
          key={sp.id}
          ref={animateSpark}
          data-delay={sp.delay}
          aria-hidden="true"
          className="pointer-events-none absolute z-20 opacity-0"
          style={{ left: sp.x, top: sp.y, width: sp.size, height: sp.size }} data-oid="67848f43bd" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="left,top,width,height"
        >
          <svg viewBox="0 0 24 24" className="h-full w-full drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]" data-oid="c5bc1c183d" data-oid-shared="true" data-oid-instance-targetable="true">
            <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#ffffff" />
          </svg>
        </span>
      ))}
      {!reduced && (
        <div ref={ragRef} aria-hidden="true" data-show="false" className="pointer-events-none absolute left-0 top-0 z-30 hidden h-14 w-14 data-[show=true]:block" data-oid="4f30655893">
          <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[2px_3px_0_var(--foreground)]" data-oid="f73dec910e">
            <defs>
              <clipPath id="sg-rag-clip">
                <path d="M10 18 C16 10 24 14 30 9 C36 5 44 10 50 8 C56 12 54 20 58 26 C60 34 54 38 56 46 C50 52 42 48 36 54 C30 58 22 52 16 55 C10 50 12 42 7 36 C4 28 10 24 10 18 Z" />
              </clipPath>
            </defs>
            <path d="M16 52 C13 57 15 61 20 62 C24 62 26 58 26 54 Z" fill="var(--muted)" stroke="var(--foreground)" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M17 61 L15 64 M20 62 L20 64 M23 61 L25 64" fill="none" stroke="var(--foreground)" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M10 18 C16 10 24 14 30 9 C36 5 44 10 50 8 C56 12 54 20 58 26 C60 34 54 38 56 46 C50 52 42 48 36 54 C30 58 22 52 16 55 C10 50 12 42 7 36 C4 28 10 24 10 18 Z" fill="var(--muted)" />
            <g clipPath="url(#sg-rag-clip)">
              <path d="M0 26 C14 20 28 30 40 22 C48 17 56 22 64 18 L64 24 C56 28 48 23 40 28 C28 36 14 26 0 32 Z" fill="var(--secondary)" />
              <path d="M0 40 C12 34 26 44 38 36 C46 31 56 36 64 32 L64 36 C56 40 46 35 38 40 C26 48 12 38 0 44 Z" fill="var(--secondary)" />
              <path d="M30 9 C26 22 34 34 28 56" fill="none" stroke="var(--foreground)" strokeOpacity="0.25" strokeWidth="6" />
            </g>
            <path d="M10 18 C16 10 24 14 30 9 C36 5 44 10 50 8 C56 12 54 20 58 26 C60 34 54 38 56 46 C50 52 42 48 36 54 C30 58 22 52 16 55 C10 50 12 42 7 36 C4 28 10 24 10 18 Z" fill="none" stroke="var(--foreground)" strokeWidth="3" strokeLinejoin="round" />
            <path d="M18 20 C22 28 20 36 24 44 M36 14 C34 22 40 30 38 40 M46 16 C48 24 44 30 48 38" fill="none" stroke="var(--foreground)" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
            <path d="M28 9 L27 5 M33 7 L33 3 M44 9 L45 5" fill="none" stroke="var(--foreground)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </div>
    </div>
  )
}
