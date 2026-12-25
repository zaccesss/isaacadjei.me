import { cleanSum } from "@/lib/stats/stats-helpers"

export type Slice = {
  inner: number
  outer: number
  start: number
  sweep: number
}
export type RingName = { lines: string[]; rotate: 0 | "tangential" | "radial" }

export const RING_LINE = 15
const GAP = 4

function splits(words: string[], lines: number): string[][] {
  if (lines === 1) return [[words.join(" ")]]
  const out: string[][] = []
  for (let i = 1; i <= words.length - lines + 1; i++) {
    for (const rest of splits(words.slice(i), lines - 1)) out.push([words.slice(0, i).join(" "), ...rest])
  }
  return out
}

export function inside(slice: Slice, width: number, height: number, turn: number): boolean {
  const middle = slice.start + slice.sweep / 2
  const radius = (slice.inner + slice.outer) / 2
  const cx = radius * Math.sin(middle), cy = -radius * Math.cos(middle)
  const cos = Math.cos(turn), sin = Math.sin(turn)
  const STEPS = 12
  for (let i = 0; i <= STEPS; i++) {
    const along = (i / STEPS - 0.5)
    for (const [x, y] of [[along * width, -height / 2], [along * width, height / 2], [-width / 2, along * height], [width / 2, along * height]]) {
      const px = cx + x * cos - y * sin, py = cy + x * sin + y * cos
      const r = Math.hypot(px, py)
      if (r < slice.inner + GAP || r > slice.outer - GAP) return false
      if (slice.sweep < 2 * Math.PI - 0.001) {
        let off = Math.atan2(px, -py) - middle
        off = Math.abs(((off % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI)
        if (off + GAP / 2 / r > slice.sweep / 2) return false
      }
    }
  }
  return true
}

export function ringName(name: string, slice: Slice, width: (text: string) => number): RingName | null {
  const words = name.split(/\s+/).filter(Boolean)
  if (!words.length || slice.sweep <= 0) return null
  const layouts = [1, 2, 3].filter((n) => n <= words.length).map((n) => {
    const best = splits(words, n).map((lines) => ({ lines, wide: Math.max(...lines.map(width)) })).sort((a, b) => a.wide - b.wide)[0]
    return { ...best, high: n * RING_LINE }
  })
  const middle = slice.start + slice.sweep / 2
  for (const [rotate, turn] of [[0, 0], ["tangential", middle], ["radial", middle - Math.PI / 2]] as const) {
    const fit = layouts.find((l) => inside(slice, l.wide, l.high, turn))
    if (fit) return { lines: fit.lines, rotate }
  }
  return null
}

export const RING = { hole: 0.14, meet: 0.52, rim: 0.96 }

type Node = { name: string; value?: number; children?: Node[] }
export type RingGroup = { name: string; value: number; place: number; parts: { name: string; value: number }[] }

const sum = (n: Node): number => (n.children?.length ? cleanSum(n.children.map(sum)) : Math.max(n.value ?? 0, 0))
const largest = (a: { value: number }, b: { value: number }) => b.value - a.value

export function ringGroups(data: Node[]): RingGroup[] {
  return data
    .map((g, place) => ({
      name: g.name,
      value: sum(g),
      place,
      parts: (g.children ?? []).map((p) => ({ name: p.name, value: sum(p) })).filter((p) => p.value > 0).sort(largest),
    }))
    .filter((g) => g.value > 0)
    .sort(largest)
}

export function ringSlices(groups: RingGroup[], colours: string[], half: number, width: (text: string) => number) {
  const total = groups.reduce((t, g) => t + g.value, 0) || 1
  let unnamed = false
  const slice = (name: string, value: number, colour: string, before: number, inner: number, outer: number) => {
    const fit = ringName(name, { inner: inner * half, outer: outer * half, start: (before / total) * 2 * Math.PI, sweep: (value / total) * 2 * Math.PI }, width)
    if (!fit) unnamed = true
    return { name, value, itemStyle: { color: colour }, label: fit ? { rotate: fit.rotate, formatter: fit.lines.join("\n") } : { show: false } }
  }
  let before = 0
  const slices = groups.map((g) => {
    const colour = colours[g.place % colours.length]
    let within = before
    const children = g.parts.map((p) => {
      const part = slice(p.name, p.value, colour, within, RING.meet, RING.rim)
      within += p.value
      return part
    })
    const group = { ...slice(g.name, g.value, colour, before, RING.hole, RING.meet), children }
    before += g.value
    return group
  })
  return { slices, unnamed }
}
