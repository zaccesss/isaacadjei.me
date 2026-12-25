import { describe, expect, it } from "vitest"
import { barMotion, beatsPerSecond } from "@/lib/ui/bar-motion"

describe("beatsPerSecond", () => {
  it("halves or doubles a speed into a comfortable range, which stays in time", () => {
    expect(beatsPerSecond(120)).toBe(2)
    expect(beatsPerSecond(180)).toBe(1.5)
    expect(beatsPerSecond(60)).toBe(2)
    for (let bpm = 30; bpm <= 300; bpm++) {
      const pace = beatsPerSecond(bpm) * 60
      expect(pace).toBeGreaterThanOrEqual(70)
      expect(pace).toBeLessThan(150)
      expect(Number.isInteger(Math.round(Math.log2(pace / bpm) * 1e6) / 1e6)).toBe(true)
    }
  })
})

describe("barMotion", () => {
  it("keeps the easy pace for a song whose speed is not known", () => {
    for (const bpm of [null, 0, -5]) {
      const m = barMotion(bpm, 0.9)
      expect(m.beats).toBe(0)
      expect(m.lift(0.5)).toBe(1)
    }
  })

  it("moves every bar in whole or half beats", () => {
    const m = barMotion(120, 0.8)
    for (let bar = 0; bar < 30; bar++) expect([1, 0.5]).toContain(m.rate(bar) / (Math.PI * m.beats))
  })

  it("rises at the start of a beat and never passes full height", () => {
    const m = barMotion(100, 1)
    expect(m.lift(0.1)).toBeGreaterThan(m.lift(0))
    expect(m.lift(0.1)).toBeGreaterThan(m.lift(0.9))
    for (let i = 0; i <= 100; i++) {
      expect(m.lift(i / 100)).toBeLessThanOrEqual(1)
      expect(m.lift(i / 100)).toBeGreaterThan(0.4)
    }
  })

  it("keeps a quiet song lower than a loud one, with odd energies held in range", () => {
    expect(barMotion(100, 0).lift(0.1)).toBeLessThan(barMotion(100, 1).lift(0.1))
    expect(barMotion(100, 9).lift(0.1)).toBeLessThanOrEqual(1)
  })
})
