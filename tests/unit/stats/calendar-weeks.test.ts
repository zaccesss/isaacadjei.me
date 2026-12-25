import { describe, expect, it } from "vitest"
import { CALENDAR_SIDE, daySize, weekColumns } from "@/components/analytics/calendar-weeks"

describe("weekColumns", () => {
  it("counts the weeks of a year from Monday to Sunday", () => {
    expect(weekColumns("2025-12-25", "2026-12-24")).toBe(53)
    expect(weekColumns("2025-12-28", "2026-12-27")).toBe(53)
    expect(weekColumns("2025-12-29", "2026-12-28")).toBe(53)
  })

  it("gives a Sunday and the Monday after it a column each", () => {
    expect(weekColumns("2026-12-20", "2026-12-21")).toBe(2)
    expect(weekColumns("2026-12-21", "2026-12-27")).toBe(1)
  })
})

describe("daySize", () => {
  it("takes slightly smaller days where the whole year then fits", () => {
    const size = daySize(630, 53, 12)
    expect(size).toBeLessThan(12)
    expect(size).toBeGreaterThan(11)
    expect(size * 53 + 2 * CALENDAR_SIDE).toBeLessThanOrEqual(630)
  })

  it("keeps full sized days on a phone, on a wide card and before the card is measured", () => {
    for (const width of [0, 220, 290, 500, 1200]) expect(daySize(width, 53, 12)).toBe(12)
  })
})
