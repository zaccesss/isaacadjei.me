import { describe, expect, it } from "vitest"
import { mapLinks, mapNodes } from "@/data/projects/map"
import { projects } from "@/data/projects"
import { NODE_H, NODE_W, layoutMap, titleLines, visibleMap } from "@/lib/projects/project-map"

describe("project map data", () => {
  const ids = new Set(mapNodes.map((n) => n.id))

  it("gives every project one id", () => {
    expect(ids.size).toBe(mapNodes.length)
  })

  it("only links projects that are on the map and never links one to itself", () => {
    for (const l of mapLinks) {
      expect(ids.has(l.from), l.from).toBe(true)
      expect(ids.has(l.to), l.to).toBe(true)
      expect(l.from).not.toBe(l.to)
    }
  })

  it("lists each link once", () => {
    const keys = mapLinks.map((l) => `${l.from}>${l.to}`)
    expect(new Set(keys).size).toBe(keys.length)
  })

  it("gives every link a reason that ends as a sentence", () => {
    for (const l of mapLinks) expect(l.why, `${l.from}>${l.to}`).toMatch(/^[A-Z].{15,}\.$/)
  })

  it("points every project page at a project that exists", () => {
    const pages = new Set(projects.map((p) => `/projects/${p.id}`))
    for (const n of mapNodes) if (n.href) expect(pages.has(n.href), n.href).toBe(true)
  })

  it("keeps every planned project a draft until it is announced", () => {
    for (const n of mapNodes) if (n.planned) expect(n.draft, n.id).toBe(true)
  })

  it("has no loop, so no project leads back to itself", () => {
    const next = (id: string) => mapLinks.filter((l) => l.from === id).map((l) => l.to)
    const walk = (id: string, trail: string[]): void => {
      expect(trail.includes(id), [...trail, id].join(" > ")).toBe(false)
      for (const n of next(id)) walk(n, [...trail, id])
    }
    for (const n of mapNodes) walk(n.id, [])
  })
})

describe("what the page shows", () => {
  it("leaves every draft out of the live site", () => {
    const live = visibleMap(mapNodes, mapLinks, false)
    expect(live.links.some((l) => l.draft)).toBe(false)
    expect(live.nodes.some((n) => n.draft || n.planned)).toBe(false)
    expect(live.links.length).toBeGreaterThan(0)
  })

  it("keeps a project that has no link, so the map shows everything", () => {
    const live = visibleMap(mapNodes, mapLinks, false)
    const joined = new Set(live.links.flatMap((l) => [l.from, l.to]))
    expect(live.nodes.some((n) => !joined.has(n.id))).toBe(true)
    expect(live.nodes.map((n) => n.id)).toContain("lidarsat")
  })

  it("shows the drafts on a preview", () => {
    const preview = visibleMap(mapNodes, mapLinks, true)
    expect(preview.links.length).toBe(mapLinks.length)
    expect(preview.nodes.length).toBe(mapNodes.length)
  })
})

describe("the drawing", () => {
  for (const showDrafts of [false, true]) {
    const { nodes, links } = visibleMap(mapNodes, mapLinks, showDrafts)
    const layout = layoutMap(nodes, links)
    const label = showDrafts ? "with drafts" : "without drafts"

    it(`places every project and every link, ${label}`, () => {
      expect(layout.nodes.length).toBe(nodes.length)
      expect(layout.links.length).toBe(links.length)
    })

    it(`never puts two boxes on top of each other, ${label}`, () => {
      for (const a of layout.nodes) {
        for (const b of layout.nodes) {
          if (a.id >= b.id) continue
          const apart = Math.abs(a.x - b.x) >= NODE_W || Math.abs(a.y - b.y) >= NODE_H
          expect(apart, `${a.id} and ${b.id}`).toBe(true)
        }
      }
    })

    it(`centres the drawing and keeps every box inside it, ${label}`, () => {
      for (const n of layout.nodes) {
        expect(Math.abs(n.x) + NODE_W / 2).toBeLessThanOrEqual(layout.width / 2 + 1)
        expect(Math.abs(n.y) + NODE_H / 2).toBeLessThanOrEqual(layout.height / 2 + 1)
      }
    })

    it(`gives the same drawing every time and lets no two arrows cross, ${label}`, () => {
      expect(layoutMap(nodes, links).nodes.map((n) => [n.id, n.x, n.y])).toEqual(layout.nodes.map((n) => [n.id, n.x, n.y]))
      const at = new Map(layout.nodes.map((n) => [n.id, n]))
      type P = { x: number; y: number }
      const side = (a: P, b: P, c: P) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x))
      for (const one of layout.links) {
        for (const two of layout.links) {
          const ends = new Set([one.from, one.to, two.from, two.to])
          if (ends.size < 4) continue
          const [a, b, c, d] = [at.get(one.from)!, at.get(one.to)!, at.get(two.from)!, at.get(two.to)!]
          const cross = side(a, b, c) !== side(a, b, d) && side(c, d, a) !== side(c, d, b)
          expect(cross, `${one.from}>${one.to} and ${two.from}>${two.to}`).toBe(false)
        }
      }
    })

    it(`fits every title in its box on one or two lines, ${label}`, () => {
      for (const n of layout.nodes) {
        expect(n.lines.length).toBeLessThanOrEqual(2)
        for (const line of n.lines) expect(line.length, line).toBeLessThanOrEqual(22)
      }
    })
  }

  it("splits a long title near its middle and leaves a short one alone", () => {
    expect(titleLines("Footprints")).toEqual(["Footprints"])
    expect(titleLines("Contrast checker and colour tokens")).toEqual(["Contrast checker", "and colour tokens"])
  })
})
