import { describe, expect, it } from "vitest"
import { dateAxis } from "@/components/analytics/Gantt"

const day = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000)
const labels = (from: string, to: string, fit?: number) => dateAxis(day(from), day(to), fit).ticks.map((t) => t.label)

describe("the dates under a timeline", () => {
  it("marks each week of a short span from its Monday", () => {
    expect(labels("2026-10-01", "2026-10-20")).toEqual(["28 Sep", "5 Oct", "12 Oct", "19 Oct", "26 Oct"])
  })

  it("marks each month of a long span with the year where it changes", () => {
    expect(labels("2026-09-10", "2027-02-11")).toEqual(["Sep 2026", "Oct", "Nov", "Dec", "Jan 2027", "Feb", "Mar"])
  })

  it("leaves labels out when they do not fit and still shows both years", () => {
    const shown = labels("2026-02-03", "2027-02-20", 4)
    expect(shown.length).toBeLessThanOrEqual(4)
    expect(shown[0]).toContain("2026")
    expect(shown.some((l) => l.includes("2027"))).toBe(true)
  })

  it("covers the whole span, ends on a whole unit and never marks past it", () => {
    for (const [from, to] of [["2026-10-01", "2026-10-20"], ["2025-01-15", "2027-06-02"], ["2026-01-01", "2026-06-01"]]) {
      for (const fit of [2, 3, 5, 12]) {
        const a = dateAxis(day(from), day(to), fit)
        expect(a.start).toBeLessThanOrEqual(day(from))
        expect(a.end).toBeGreaterThanOrEqual(day(to))
        expect(a.ticks[0].offset).toBe(0)
        expect(Math.max(...a.ticks.map((t) => t.offset))).toBeLessThanOrEqual(a.end - a.start)
      }
    }
  })
})
