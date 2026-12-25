import { textWidth } from "@/lib/ui/text-width"

const STEPS = [1, 2, 2.5, 5]

export function marksThatFit(ticks: number[], written: (value: number) => string, room: number): number[] {
  if (room <= 0 || ticks.length < 2) return ticks
  const widest = Math.max(...ticks.map((t) => textWidth(written(t))))
  const every = Math.max(1, Math.ceil(((widest + 10) * (ticks.length - 1)) / room))
  return ticks.filter((_, i) => i % every === 0)
}

export function axisTicks(
  values: number[],
  {
    marks = 4,
    whole,
    unit = 1,
    fit = false,
  }: { marks?: number; whole?: boolean; unit?: number; fit?: boolean } = {},
): number[] {
  const figures = values.filter(Number.isFinite).map((v) => v / unit)
  const close = fit && figures.length > 0
  const low = close ? Math.min(...figures) : Math.min(0, ...figures)
  const high = close ? Math.max(...figures) : Math.max(0, ...figures)
  const span = high - low
  if (span === 0) return close ? [(low - 1) * unit, low * unit, (low + 1) * unit] : [0, unit]
  const onlyWhole = whole ?? (unit === 1 && figures.every(Number.isInteger))

  const power = Math.floor(Math.log10(span))
  let best: { step: number; first: number; last: number; cost: number } | null = null
  for (let p = power - 2; p <= power + 1; p++) {
    for (const s of STEPS) {
      const step = Number(`${s}e${p}`)
      if (onlyWhole && !Number.isInteger(step)) continue
      const first = Math.floor(low / step + 1e-9)
      const last = Math.ceil(high / step - 1e-9)
      const gaps = last - first
      if (gaps > 5 || (gaps < 2 && !(onlyWhole && step === 1))) continue
      const cost = ((last - first) * step) / span - 1 + 0.08 * Math.abs(gaps - (marks - 1))
      if (!best || cost < best.cost - 1e-9) best = { step, first, last, cost }
    }
  }
  if (!best) return [low * unit, high * unit]
  const { step, first, last } = best
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step * unit).toPrecision(12)))
}
