import { describe, expect, it } from "vitest"
import { hoursMinutes } from "@/lib/time/duration"

describe("hoursMinutes", () => {
  it("leaves out the part that is nought", () => {
    expect([0, 45, 60, 120].map(hoursMinutes)).toEqual(["0m", "45m", "1h", "2h"])
  })

  it("holds the hours and the minutes together on one line", () => {
    expect(hoursMinutes(587)).toBe("9h\u00a047m")
  })

  it("never writes sixty minutes past the hour", () => {
    expect(hoursMinutes(7185 / 60)).toBe("2h")
  })
})
