import { describe, expect, it } from "vitest"
import { diagramMinWidth, diagramStart, runsDown } from "@/lib/ui/diagram-size"

const svg = (width: number) => `<svg id="d" viewBox="0 0 ${width} 400" role="graphics-document">`

describe("diagramMinWidth", () => {
  it("lets a chart shrink until its 16 pixel letters are drawn at 13", () => {
    expect(diagramMinWidth(svg(800), "flowchart TB\n  A --> B")).toBe(650)
  })

  it("lets a table diagram shrink less, since its letters start at 14", () => {
    expect(diagramMinWidth(svg(700), "erDiagram\n  A { int id }")).toBe(650)
  })

  it("reads a drawing that starts left of zero", () => {
    expect(diagramMinWidth('<svg viewBox="-50 -10 1600.5 300">', "sequenceDiagram\n  A->>B: hi")).toBe(Math.ceil((1600.5 * 13) / 16))
  })

  it("asks for nothing when the drawing gives no size", () => {
    expect(diagramMinWidth("<svg>", "flowchart TB")).toBe(0)
  })
})

describe("runsDown", () => {
  it("turns a flowchart that runs sideways", () => {
    expect(runsDown("flowchart LR\n  A --> B")).toBe("flowchart TB\n  A --> B")
    expect(runsDown("graph RL\n  A --> B")).toBe("graph TB\n  A --> B")
  })

  it("has nothing to turn in any other diagram", () => {
    expect(runsDown("flowchart TB\n  A --> B")).toBeUndefined()
    expect(runsDown("sequenceDiagram\n  A->>LR: flowchart LR")).toBeUndefined()
  })

  it("leaves a direction inside a frame alone", () => {
    expect(runsDown("flowchart LR\n  subgraph S\n    direction LR\n  end")).toBe("flowchart TB\n  subgraph S\n    direction LR\n  end")
  })
})

describe("diagramStart", () => {
  const box = (left: number, right: number, top = 0, bottom = 40) => ({ left, right, top, bottom })

  it("puts a top row that fits in the middle of the view", () => {
    expect(diagramStart([box(400, 500), box(0, 100, 80, 120)], [], [], 300)).toBe(300)
  })

  it("shows a top row that is too wide from its left end", () => {
    expect(diagramStart([box(160, 300), box(520, 640)], [], [], 320)).toBe(152)
  })

  it("counts boxes of different heights as one row", () => {
    expect(diagramStart([box(420, 520, 0, 60), box(300, 400, 20, 40)], [], [], 320)).toBe(250)
  })

  it("never cuts through a frame drawn around boxes", () => {
    expect(diagramStart([box(400, 560), box(30, 120, 70, 110)], [box(20, 380, 50, 230)], [], 320)).toBe(12)
  })

  it("leaves a frame that is out of view alone", () => {
    expect(diagramStart([box(400, 560)], [box(0, 200, 50, 230)], [], 320)).toBe(320)
  })

  it("starts at a label that it would cut through", () => {
    expect(diagramStart([box(400, 500)], [], [box(280, 340, 50, 70)], 300)).toBe(272)
  })

  it("leaves a cut label when showing it would cut a box", () => {
    expect(diagramStart([box(400, 500), box(200, 278, 80, 120)], [], [box(280, 340, 50, 70)], 300)).toBe(300)
  })

  it("leaves a cut label when showing it would push the top row out", () => {
    expect(diagramStart([box(400, 660)], [], [box(330, 385, 50, 70)], 300)).toBe(380)
  })

  it("does not count a label with no words, which takes no room", () => {
    expect(diagramStart([box(400, 500)], [], [box(300, 300, 50, 50)], 300)).toBe(300)
  })

  it("never asks to scroll past the left edge", () => {
    expect(diagramStart([box(10, 60)], [], [], 320)).toBe(0)
  })

  it("opens at the left when there are no boxes", () => {
    expect(diagramStart([], [], [], 320)).toBe(0)
  })
})
