import { describe, expect, it } from "vitest"
import { axisTicks, marksThatFit } from "@/lib/ui/axis-ticks"

describe("axisTicks", () => {
  it("never puts part of a thing beside a count of things", () => {
    expect(axisTicks([1])).toEqual([0, 1])
    expect(axisTicks([1, 2])).toEqual([0, 1, 2])
    expect(axisTicks([3, 1, 2])).toEqual([0, 1, 2, 3])
    for (let top = 1; top <= 500; top++) {
      const marks = axisTicks([0, top])
      expect(marks.every(Number.isInteger)).toBe(true)
    }
  })

  it("picks round marks that clear the largest figure without much empty room", () => {
    expect(axisTicks([71, 12, 40])).toEqual([0, 25, 50, 75])
    expect(axisTicks([7.6])).toEqual([0, 2, 4, 6, 8])
    expect(axisTicks([0.13, 0.02])).toEqual([0, 0.05, 0.1, 0.15])
    for (let i = 1; i <= 4000; i++) {
      const top = i * 0.37
      const marks = axisTicks([top], { whole: false })
      expect(marks[0]).toBe(0)
      expect(marks[marks.length - 1]).toBeGreaterThanOrEqual(top - 1e-9)
      expect(marks[marks.length - 1]).toBeLessThanOrEqual(top * 1.7)
      expect(marks.length).toBeGreaterThanOrEqual(3)
      expect(marks.length).toBeLessThanOrEqual(6)
    }
  })

  it("keeps zero as a mark when figures fall below it", () => {
    for (const values of [[-6, 2], [-0.4, 0.3], [-80, -20], [-5, 900]]) {
      const marks = axisTicks(values)
      expect(marks).toContain(0)
      expect(marks[0]).toBeLessThanOrEqual(Math.min(...values))
      expect(marks[marks.length - 1]).toBeGreaterThanOrEqual(Math.max(0, ...values))
    }
  })

  it("rounds in the unit the reader sees, not the one the figures are kept in", () => {
    expect(axisTicks([20_400], { unit: 3600 }).map((t) => t / 3600)).toEqual([0, 2, 4, 6])
  })

  it("copes with nothing to draw", () => {
    expect(axisTicks([])).toEqual([0, 1])
    expect(axisTicks([0, 0])).toEqual([0, 1])
    expect(axisTicks([Number.NaN, 2])).toEqual([0, 1, 2])
  })
})

describe("a line that starts near its smallest figure", () => {
  it("frames the figures closely and never loses one", () => {
    const ticks = axisTicks([82.33, 83.31, 82.85], { fit: true })
    expect(ticks[0]).toBeLessThanOrEqual(82.33)
    expect(ticks[0]).toBeGreaterThan(81)
    expect(ticks.at(-1)).toBeGreaterThanOrEqual(83.31)
  })
  it("still has an axis for one figure and starts at zero unless asked", () => {
    expect(axisTicks([80, 80], { fit: true })).toEqual([79, 80, 81])
    expect(axisTicks([], { fit: true })).toEqual([0, 1])
    expect(axisTicks([80, 90])[0]).toBe(0)
  })
})

describe("the marks along the bottom", () => {
  const pounds = (v: number) => `£${v.toLocaleString("en-GB")}`
  it("keep all of them where there is room and fewer, from the first, where there is not", () => {
    const ticks = [0, 5000, 10000, 15000, 20000]
    expect(marksThatFit(ticks, pounds, 900)).toEqual(ticks)
    expect(marksThatFit(ticks, pounds, 160)).toEqual([0, 10000, 20000])
    expect(marksThatFit(ticks, pounds, 0)).toEqual(ticks)
  })
})
