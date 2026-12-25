import { describe, expect, it } from "vitest"
import { contrastRatio, ratioLabel } from "@/lib/content/contrast"

describe("contrastRatio", () => {
  it("runs from 1 for the same colour to 21 for black on white", () => {
    expect(contrastRatio("#7f7f7f", "#7f7f7f")).toBe(1)
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 10)
  })

  it("is the same whichever colour comes first", () => {
    expect(contrastRatio("#342410", "#f4ead5")).toBe(contrastRatio("#f4ead5", "#342410"))
  })

  it("puts #767676 above 4.5 on white and #777777 below", () => {
    expect(contrastRatio("#767676", "#ffffff")).toBeGreaterThan(4.5)
    expect(contrastRatio("#777777", "#ffffff")).toBeLessThan(4.5)
  })
})

describe("ratioLabel", () => {
  it("never rounds a ratio up", () => {
    expect(contrastRatio("#777777", "#ffffff").toFixed(1)).toBe("4.5")
    expect(ratioLabel("#777777", "#ffffff")).toBe("4.4 to 1")
  })

  it("keeps a whole number whole", () => {
    expect(ratioLabel("#ffffff", "#000000")).toBe("21 to 1")
  })
})
