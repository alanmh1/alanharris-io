import { useEffect, useMemo, useRef, type PointerEvent } from "react"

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

export function StainedGlassPanel() {
  const background = useMemo(buildBackground, [])
  const wrapRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<SVGRadialGradientElement>(null)
  const target = useRef({ x: 300, y: 260, hovering: false })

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
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={() => (target.current.hovering = false)}
      className="relative mx-auto aspect-[600/720] w-full max-w-[560px]" data-oid="0593f64dd0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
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
    </div>
  )
}
