import { mapLanes, type MapLink, type MapNode } from "@/data/projects/map"

export type PlacedNode = MapNode & { x: number; y: number; lines: string[] }
export type MapLayout = { nodes: PlacedNode[]; links: MapLink[]; width: number; height: number }
export type Point = { id: string; lane: string; x: number; y: number; fixed?: boolean }

export const NODE_W = 184
export const NODE_H = 56

export function visibleMap(nodes: MapNode[], links: MapLink[], showDrafts: boolean): { nodes: MapNode[]; links: MapLink[] } {
  const shown = nodes.filter((n) => showDrafts || !n.draft)
  const allowed = new Set(shown.map((n) => n.id))
  const kept = links.filter((l) => (showDrafts || !l.draft) && allowed.has(l.from) && allowed.has(l.to))
  return { nodes: shown, links: kept }
}

export function titleLines(title: string, max = 20): string[] {
  if (title.length <= max) return [title]
  const words = title.split(" ")
  let best = 1
  let bestGap = Infinity
  for (let i = 1; i < words.length; i++) {
    const gap = Math.abs(words.slice(0, i).join(" ").length - title.length / 2)
    if (gap < bestGap) { bestGap = gap; best = i }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")]
}

const SQUASH = 2.4
const REST = 118
const GAP_X = NODE_W + 26
const GAP_Y = NODE_H + 22

function homes(): Map<string, { x: number; y: number }> {
  const spots = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1.6], [0, 1.6]]
  return new Map(mapLanes.map((l, i) => [l.id, { x: spots[i % spots.length][0] * 300, y: spots[i % spots.length][1] * 170 }]))
}

export function step(points: Point[], links: { from: string; to: string }[], heat: number): void {
  const home = homes()
  const at = new Map(points.map((p) => [p.id, p]))
  const move = new Map(points.map((p) => [p.id, { x: 0, y: 0 }]))
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i], b = points[j]
      const dx = (a.x - b.x) / SQUASH || 0.01 * (i - j)
      const dy = a.y - b.y || 0.01 * (j - i)
      const d2 = Math.max(dx * dx + dy * dy, 100)
      const push = 4200 / d2
      const d = Math.sqrt(d2)
      move.get(a.id)!.x += (dx / d) * push * SQUASH; move.get(a.id)!.y += (dy / d) * push
      move.get(b.id)!.x -= (dx / d) * push * SQUASH; move.get(b.id)!.y -= (dy / d) * push
    }
  }
  for (const l of links) {
    const a = at.get(l.from), b = at.get(l.to)
    if (!a || !b) continue
    const dx = (b.x - a.x) / SQUASH, dy = b.y - a.y
    const d = Math.sqrt(dx * dx + dy * dy) || 1
    const pull = (d - REST) * 0.3
    move.get(a.id)!.x += (dx / d) * pull * SQUASH; move.get(a.id)!.y += (dy / d) * pull
    move.get(b.id)!.x -= (dx / d) * pull * SQUASH; move.get(b.id)!.y -= (dy / d) * pull
  }
  for (const l of links) {
    const a = at.get(l.from), b = at.get(l.to)
    if (!a || !b) continue
    const ex = (b.x - a.x) / SQUASH, ey = b.y - a.y
    const len2 = ex * ex + ey * ey || 1
    for (const p of points) {
      if (p === a || p === b) continue
      const px = (p.x - a.x) / SQUASH, py = p.y - a.y
      const along = Math.max(0.1, Math.min(0.9, (px * ex + py * ey) / len2))
      const ox = px - ex * along, oy = py - ey * along
      const d = Math.sqrt(ox * ox + oy * oy) || 0.01
      if (d > 70) continue
      const push = (70 - d) * 0.5
      const sx = d < 0.02 ? -ey / Math.sqrt(len2) : ox / d
      const sy = d < 0.02 ? ex / Math.sqrt(len2) : oy / d
      move.get(p.id)!.x += sx * push * SQUASH; move.get(p.id)!.y += sy * push
    }
  }
  for (const p of points) {
    const h = home.get(p.lane) ?? { x: 0, y: 0 }
    const m = move.get(p.id)!
    m.x += (h.x - p.x) * 0.03
    m.y += (h.y - p.y) * 0.03
    if (p.fixed) continue
    p.x += Math.max(-40, Math.min(40, m.x)) * heat
    p.y += Math.max(-40, Math.min(40, m.y)) * heat
  }
}

export function separate(points: Point[], rounds = 12): void {
  for (let r = 0; r < rounds; r++) {
    let moved = false
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j]
        const ox = GAP_X - Math.abs(a.x - b.x)
        const oy = GAP_Y - Math.abs(a.y - b.y)
        if (ox <= 0 || oy <= 0) continue
        moved = true
        const wa = a.fixed ? 0 : b.fixed ? 1 : 0.5
        if (ox / SQUASH < oy) {
          const s = a.x < b.x || (a.x === b.x && i < j) ? -1 : 1
          a.x += s * ox * wa; b.x -= s * ox * (1 - wa)
        } else {
          const s = a.y < b.y || (a.y === b.y && i < j) ? -1 : 1
          a.y += s * oy * wa; b.y -= s * oy * (1 - wa)
        }
      }
    }
    if (!moved) return
  }
}

function crossings(at: Map<string, Point>, links: { from: string; to: string }[]): number {
  const side = (a: Point, b: Point, c: Point) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x))
  let n = 0
  for (let i = 0; i < links.length; i++) {
    for (let j = i + 1; j < links.length; j++) {
      const a = at.get(links[i].from)!, b = at.get(links[i].to)!, c = at.get(links[j].from)!, d = at.get(links[j].to)!
      if (a === c || a === d || b === c || b === d) continue
      if (side(a, b, c) !== side(a, b, d) && side(c, d, a) !== side(c, d, b)) n++
    }
  }
  return n
}

function uncross(points: Point[], links: { from: string; to: string }[]): void {
  const at = new Map(points.map((p) => [p.id, p]))
  let best = crossings(at, links)
  for (let pass = 0; pass < 4 && best > 0; pass++) {
    let better = false
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i], b = points[j]
        if (a.lane !== b.lane) continue
        const swap = () => { const x = a.x, y = a.y; a.x = b.x; a.y = b.y; b.x = x; b.y = y }
        swap()
        const now = crossings(at, links)
        if (now < best) { best = now; better = true } else swap()
      }
    }
    if (!better) return
  }
}

export function layoutMap(nodes: MapNode[], links: MapLink[]): MapLayout {
  const ids = new Set(nodes.map((n) => n.id))
  const edges = links.filter((l) => ids.has(l.from) && ids.has(l.to))
  const home = homes()
  const seen = new Map<string, number>()
  const points: Point[] = nodes.map((n) => {
    const k = seen.get(n.lane) ?? 0
    seen.set(n.lane, k + 1)
    const h = home.get(n.lane) ?? { x: 0, y: 0 }
    const turn = k * 2.4
    return { id: n.id, lane: n.lane, x: h.x + Math.cos(turn) * (60 + k * 14), y: h.y + Math.sin(turn) * (30 + k * 7) }
  })
  const STEPS = 320
  for (let i = 0; i < STEPS; i++) step(points, edges, 1 - i / STEPS)
  uncross(points, edges)
  for (let i = 0; i < 60; i++) step(points, edges, 0.25 * (1 - i / 60))
  separate(points, 60)

  const xs = points.map((p) => p.x), ys = points.map((p) => p.y)
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2
  const at = new Map(points.map((p) => [p.id, p]))
  const placed: PlacedNode[] = nodes.map((n) => ({
    ...n,
    x: Math.round(at.get(n.id)!.x - cx),
    y: Math.round(at.get(n.id)!.y - cy),
    lines: titleLines(n.title),
  }))
  return {
    nodes: placed,
    links: edges,
    width: Math.round(Math.max(...xs) - Math.min(...xs)) + NODE_W,
    height: Math.round(Math.max(...ys) - Math.min(...ys)) + NODE_H,
  }
}
