export type BarMotion = {
  beats: number
  rate: (bar: number) => number
  lift: (through: number) => number
  wave: number
}

const EASY: BarMotion = { beats: 0, rate: (bar) => 2.3 + (bar % 7) * 0.18, lift: () => 1, wave: 3.2 }

export function beatsPerSecond(bpm: number): number {
  let pace = bpm
  while (pace >= 150) pace /= 2
  while (pace < 70) pace *= 2
  return pace / 60
}

const RISE = 0.1

export function barMotion(bpm: number | null, energy: number | null): BarMotion {
  if (!bpm || bpm <= 0) return EASY
  const beats = beatsPerSecond(bpm)
  const height = 0.7 + 0.3 * Math.min(1, Math.max(0, energy ?? 0.6))
  return {
    beats,
    rate: (bar) => Math.PI * beats * (bar % 3 === 2 ? 0.5 : 1),
    lift: (through) => height * (through < RISE ? 0.75 + 0.25 * (through / RISE) : 0.75 + 0.25 * Math.exp(-4 * (through - RISE))),
    wave: Math.PI * beats,
  }
}
