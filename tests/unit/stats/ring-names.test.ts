import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { PieChart } from "@/components/analytics/charts"
import { RING, RING_LINE, inside, ringGroups, ringName, ringSlices, type Slice } from "@/components/analytics/ring-names"

const letters = (text: string) => text.length * 7.2
const FULL = 2 * Math.PI
const HALF = 120
const outer = (start: number, share: number): Slice => ({ inner: HALF * RING.meet, outer: HALF * RING.rim, start: start * FULL, sweep: share * FULL })

function corners(slice: Slice, name: { lines: string[]; rotate: 0 | "tangential" | "radial" }) {
  const middle = slice.start + slice.sweep / 2, r = (slice.inner + slice.outer) / 2
  const turn = name.rotate === 0 ? 0 : name.rotate === "tangential" ? middle : middle - Math.PI / 2
  const w = Math.max(...name.lines.map(letters)) / 2, h = (name.lines.length * RING_LINE) / 2
  return [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => ({
    x: r * Math.sin(middle) + x * Math.cos(turn) - y * Math.sin(turn),
    y: -r * Math.cos(middle) + x * Math.sin(turn) + y * Math.cos(turn),
  }))
}

describe("ringName", () => {
  const NAMES = ["TypeScript", "JavaScript", "EA SPORTS FC 27", "Grand Theft Auto VI", "United Kingdom", "Fortnite", "C"]

  it("keeps every written name between the two edges of its ring wherever the slice starts", () => {
    let written = 0
    for (const text of NAMES) for (let start = 0; start < 1; start += 0.05) for (const share of [0.02, 0.05, 0.1, 0.2, 0.35, 0.6, 1]) {
      const slice = outer(start, share), name = ringName(text, slice, letters)
      if (!name) continue
      written++
      expect(name.lines.join(" ")).toBe(text)
      for (const { x, y } of corners(slice, name)) {
        const r = Math.hypot(x, y)
        expect(r).toBeGreaterThan(slice.inner)
        expect(r).toBeLessThan(slice.outer)
      }
    }
    expect(written).toBeGreaterThan(200)
  })

  it("writes a short name level where there is room and leaves a sliver blank", () => {
    expect(ringName("C", outer(0, 0.3), letters)).toEqual({ lines: ["C"], rotate: 0 })
    expect(ringName("Netherlands", outer(0.6, 0.01), letters)).toBeNull()
  })

  it("breaks a long name onto two lines where one would run past the sides of its slice", () => {
    expect(ringName("United Kingdom", outer(0.85, 0.3), letters)).toEqual({ lines: ["United Kingdom"], rotate: 0 })
    expect(ringName("United Kingdom", outer(0.925, 0.15), letters)).toEqual({ lines: ["United", "Kingdom"], rotate: 0 })
  })

  it("turns a name along the arc at the side of the ring, where a level one would leave it", () => {
    expect(ringName("United Kingdom", outer(0.1, 0.3), letters)).toEqual({ lines: ["United Kingdom"], rotate: "tangential" })
  })

  it("does not let a wide name cross the hole between two safe corners", () => {
    expect(inside({ inner: 30, outer: 100, start: 0, sweep: FULL }, 120, 60, 0)).toBe(false)
  })
})

describe("ringSlices", () => {
  const DATA = [
    { name: "Scripting", children: [{ name: "Python", value: 30.2 }, { name: "Lua", value: 0.3 }] },
    { name: "Web", children: [{ name: "HTML", value: 1.7 }, { name: "TypeScript", value: 37.2 }] },
    { name: "Empty", children: [{ name: "Nothing", value: 0 }] },
  ]
  const groups = ringGroups(DATA)

  it("orders the groups and their parts from the largest and remembers each group's place in the data", () => {
    expect(groups.map((g) => [g.name, g.place])).toEqual([["Web", 1], ["Scripting", 0]])
    expect(groups[0].parts.map((p) => p.name)).toEqual(["TypeScript", "HTML"])
  })

  it("gives a part the colour of its group and says when a name did not fit", () => {
    const { slices, unnamed } = ringSlices(groups, ["#111111", "#222222"], HALF, letters)
    expect(slices[0].children.every((p) => p.itemStyle.color === "#222222")).toBe(true)
    expect(slices[1].children[1]).toMatchObject({ name: "Lua", label: { show: false } })
    expect(unnamed).toBe(true)
  })
})

describe("totals of decimal hours", () => {
  const hours = [{ name: "PS5", value: 48.2 }, { name: "Gaming PC", value: 0.1 }]

  it("prints a clean total in the middle of a ring", () => {
    const html = renderToStaticMarkup(createElement(PieChart, { data: hours, valueFormatter: (v) => `${v} h` }))
    expect(html).toContain("48.3 h")
    expect(html).not.toContain("48.30")
  })

  it("gives a group a clean total", () => {
    expect(ringGroups([{ name: "Consoles", children: hours }])[0].value).toBe(48.3)
  })
})
