import type { LiftRig } from "@/lib/simulation/lift"
import type { MillRig } from "@/lib/simulation/mill"

export const shows = (rig: LiftRig | MillRig) => [rig.view().top, rig.view().bottom]
export const newest = (rig: LiftRig | MillRig) => rig.view().notes[0]?.text ?? ""
export function micros(note: string): number {
  const [, n, unit] = /off ([\d.,]+) (µs|ms)/.exec(note) ?? []
  return Number(n?.replace(",", "")) * (unit === "ms" ? 1000 : 1)
}
