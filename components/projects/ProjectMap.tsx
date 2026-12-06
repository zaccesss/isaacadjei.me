"use client"

import { useRouter } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { mapLanes } from "@/data/projects/map"
import { NODE_H, NODE_W, separate, step, type MapLayout, type Point } from "@/lib/projects/project-map"

const MIN_ZOOM = 0.6
const MAX_ZOOM = 2
const button = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

type View = { x: number; y: number; k: number }
type Drag =
  | { kind: "pan"; px: number; py: number; view: View }
  | { kind: "node"; id: string; px: number; py: number; x: number; y: number; moved: boolean }

function edge(ax: number, ay: number, bx: number, by: number, pad: number): [number, number] {
  const dx = bx - ax, dy = by - ay
  if (dx === 0 && dy === 0) return [bx, by]
  const t = Math.min((NODE_W / 2 + pad) / Math.abs(dx || 1e-6), (NODE_H / 2 + pad) / Math.abs(dy || 1e-6))
  return [bx - dx * t, by - dy * t]
}

export default function ProjectMap({ layout }: { layout: MapLayout }) {
  const router = useRouter()
  const frame = useRef<SVGSVGElement>(null)
  const drag = useRef<Drag | null>(null)
  const loop = useRef(0)
  const heat = useRef(0)
  const [size, setSize] = useState({ w: 1160, h: 680 })
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 })
  const [points, setPoints] = useState<Point[]>(() => layout.nodes.map((n) => ({ id: n.id, lane: n.lane, x: n.x, y: n.y })))
  const [active, setActive] = useState<string | null>(null)
  const live = useRef(points)

  useEffect(() => {
    const el = frame.current
    if (!el || typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 1160, h: el.clientHeight || 680 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  useEffect(() => () => cancelAnimationFrame(loop.current), [])

  const fit = useMemo(
    () => Math.max(0.82, Math.min(1.15, (size.w - 32) / layout.width, (size.h - 96) / layout.height)),
    [size, layout.width, layout.height],
  )
  const k = view.k * fit

  const neighbours = useMemo(() => {
    const m = new Map<string, Set<string>>()
    for (const l of layout.links) {
      if (!m.has(l.from)) m.set(l.from, new Set())
      if (!m.has(l.to)) m.set(l.to, new Set())
      m.get(l.from)!.add(l.to)
      m.get(l.to)!.add(l.from)
    }
    return m
  }, [layout.links])

  const settle = useCallback(() => {
    cancelAnimationFrame(loop.current)
    const tick = () => {
      const next = live.current.map((p) => ({ ...p }))
      step(next, layout.links, Math.max(0.12, heat.current))
      separate(next, 4)
      live.current = next
      setPoints(next)
      heat.current *= 0.94
      loop.current = heat.current > 0.02 || drag.current?.kind === "node" ? requestAnimationFrame(tick) : 0
    }
    loop.current = requestAnimationFrame(tick)
  }, [layout.links])

  const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const id = (e.target as Element).closest("[data-node]")?.getAttribute("data-node")
    e.currentTarget.setPointerCapture(e.pointerId)
    if (id) {
      const p = live.current.find((q) => q.id === id)!
      drag.current = { kind: "node", id, px: e.clientX, py: e.clientY, x: p.x, y: p.y, moved: false }
      setActive(id)
    } else {
      drag.current = { kind: "pan", px: e.clientX, py: e.clientY, view }
    }
  }
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.px, dy = e.clientY - d.py
    if (d.kind === "pan") {
      setView({ ...d.view, x: d.view.x + dx, y: d.view.y + dy })
      return
    }
    if (!d.moved && Math.hypot(dx, dy) < 5) return
    d.moved = true
    const next = live.current.map((p) => (p.id === d.id ? { ...p, x: d.x + dx / k, y: d.y + dy / k, fixed: true } : p))
    live.current = next
    if (still()) { setPoints(next); return }
    heat.current = 0.5
    if (!loop.current) settle()
  }
  const onUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current
    drag.current = null
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    if (d?.kind !== "node") return
    setActive(null)
    if (!d.moved) {
      const href = layout.nodes.find((n) => n.id === d.id)?.href
      if (href) router.push(href)
      return
    }
    live.current = live.current.map((p) => ({ ...p, fixed: false }))
  }

  const zoom = (by: number) => setView((v) => ({ ...v, k: Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, +(v.k * by).toFixed(3))) }))
  const reset = () => {
    cancelAnimationFrame(loop.current)
    loop.current = 0
    heat.current = 0
    const start = layout.nodes.map((n) => ({ id: n.id, lane: n.lane, x: n.x, y: n.y }))
    live.current = start
    setPoints(start)
    setView({ x: 0, y: 0, k: 1 })
  }

  const at = new Map(points.map((p) => [p.id, p]))
  const near = active ? neighbours.get(active) ?? new Set<string>() : null
  const faded = (id: string) => (active && near ? id !== active && !near.has(id) : false)

  const labels = mapLanes
    .map((lane) => {
      const mine = points.filter((p) => p.lane === lane.id)
      if (mine.length === 0) return null
      const top = mine.reduce((a, b) => (b.y < a.y ? b : a))
      return { id: lane.id, label: lane.label, x: top.x, y: top.y - NODE_H / 2 - 16 }
    })
    .filter((l): l is { id: (typeof mapLanes)[number]["id"]; label: (typeof mapLanes)[number]["label"]; x: number; y: number } => l !== null)

  return (
    <div className="space-y-3">
      <svg
        ref={frame}
        viewBox={`0 0 ${size.w} ${size.h}`}
        className="h-[42.5rem] w-full touch-none select-none rounded-xl border border-border bg-card/30 text-muted-foreground"
        style={{ cursor: "grab" }}
        aria-hidden="true"
        focusable="false"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerOver={(e) => {
          if (drag.current) return
          setActive((e.target as Element).closest("[data-node]")?.getAttribute("data-node") ?? null)
        }}
        onPointerLeave={() => { if (!drag.current) setActive(null) }}
      >
        <defs>
          <marker id="project-map-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <g transform={`translate(${size.w / 2 + view.x} ${size.h / 2 + view.y}) scale(${k})`}>
          {layout.links.map((l) => {
            const a = at.get(l.from), b = at.get(l.to)
            if (!a || !b) return null
            const [x1, y1] = edge(b.x, b.y, a.x, a.y, 0)
            const [x2, y2] = edge(a.x, a.y, b.x, b.y, 4)
            const mine = active === l.from || active === l.to
            return (
              <line
                key={`${l.from}-${l.to}`}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="currentColor"
                strokeWidth={mine ? 3 : 1.75}
                strokeDasharray={l.draft ? "6 5" : undefined}
                opacity={active && !mine ? 0.55 : 1}
                markerEnd="url(#project-map-arrow)"
              />
            )
          })}
          {labels.map((l) => (
            <text key={l.id} x={l.x} y={l.y} textAnchor="middle" className="fill-foreground" fontSize={14} fontWeight={700} opacity={active ? 0.7 : 1}>
              {l.label}
            </text>
          ))}
          {layout.nodes.map((n) => {
            const p = at.get(n.id)!
            const lines = n.planned ? [...n.lines, "(planned)"] : n.since ? [...n.lines, n.since] : n.lines
            const gap = lines.length > 2 ? 15 : 18
            const first = p.y - ((lines.length - 1) * gap) / 2
            const last = !n.planned && !!n.since
            return (
              <g key={n.id} data-node={n.id} opacity={faded(n.id) ? 0.55 : 1} style={{ cursor: n.href ? "pointer" : "grab" }}>
                <rect
                  x={p.x - NODE_W / 2}
                  y={p.y - NODE_H / 2}
                  width={NODE_W}
                  height={NODE_H}
                  rx={8}
                  className="fill-card"
                  stroke="currentColor"
                  strokeWidth={active === n.id ? 3 : 1.75}
                  strokeDasharray={n.planned ? "6 5" : undefined}
                />
                {lines.map((line, i) => (
                  <text
                    key={i}
                    x={p.x}
                    y={first + i * gap}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className={last && i === lines.length - 1 ? "fill-muted-foreground" : "fill-foreground"}
                    fontSize={lines.length > 2 ? 13 : lines.length > 1 ? 14 : 16}
                    fontWeight={last && i === lines.length - 1 ? 400 : 600}
                  >
                    {line}
                  </text>
                ))}
              </g>
            )
          })}
        </g>
      </svg>
      <div role="group" aria-label="Map drawing" className="flex flex-wrap items-center gap-2">
        <button type="button" className={button} onClick={() => zoom(1.25)} aria-disabled={view.k >= MAX_ZOOM}>Zoom in</button>
        <button type="button" className={button} onClick={() => zoom(0.8)} aria-disabled={view.k <= MIN_ZOOM}>Zoom out</button>
        <button type="button" className={button} onClick={reset}>Reset the map</button>
        <p className="text-sm text-muted-foreground">Drag the background to move the map. Drag a box to pull the graph about.</p>
      </div>
    </div>
  )
}
