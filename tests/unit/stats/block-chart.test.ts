import { createElement, type ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it, vi } from "vitest"

type Box = Record<string, unknown>
vi.mock("recharts", async (load) => ({
  ...(await load<typeof import("recharts")>()),
  ResponsiveContainer: ({ children }: { children: ReactNode }) => children,
  Treemap: ({ data, dataKey, content }: { data: Box[]; dataKey: string; content: (props: Box) => ReactNode }) =>
    createElement("svg", null, data.map((d, index) => createElement("g", { key: index }, content({ ...d, value: d[dataKey], depth: 1, index, x: 0, y: 0, width: 200, height: 100 })))),
}))

const { Treemap, boxName } = await import("@/components/analytics/charts")
const FIELDS = [["Software Engineering", 1348], ["Other Engineering", 1273], ["AI and Machine Learning", 919], ["IT", 686]].map(([name, value]) => ({ name: String(name), value: Number(value) }))
const draw = (data = FIELDS, valueFormatter?: (v: number) => string) => {
  const html = renderToStaticMarkup(createElement(Treemap, { data, valueFormatter }))
  const at = html.indexOf('<div class="sm:hidden">')
  return { boxes: html.slice(0, at), phone: html.slice(at) }
}

describe("Treemap", () => {
  it("prints the figure a box stands for and not the size it is drawn at", () => {
    const { boxes } = draw()
    for (const figure of ["1,348", "1,273", "919", "686"]) expect(boxes).toContain(`>${figure}</text>`)
    expect(boxes).not.toContain("36.7")
  })

  it("writes the figure with its unit", () => {
    expect(draw([{ name: "TypeScript", value: 37.2 }], (v) => `${v}%`).boxes).toContain(">37.2%</text>")
  })

  it("lists every name and figure on a phone", () => {
    const many = Array.from({ length: 30 }, (_, i) => ({ name: `Subject ${i + 1}`, value: 40 - i }))
    const { phone } = draw(many)
    expect(phone.match(/<li>/g)).toHaveLength(10)
    for (const d of many.slice(10)) expect(phone).toContain(`${d.name} (${d.value})`)
  })

  it("draws a bar for each when only one or two would be left over", () => {
    const { phone } = draw(Array.from({ length: 12 }, (_, i) => ({ name: `Subject ${i + 1}`, value: 12 - i })))
    expect(phone.match(/<li>/g)).toHaveLength(12)
    expect(phone).not.toContain("The rest")
  })
})

describe("boxName", () => {
  const seven = (text: string) => text.length * 7

  it("wraps a long name onto as many lines as it takes", () => {
    expect(boxName("Software Engineering", 100, 70, seven)).toEqual({ lines: ["Software", "Engineering"], figure: true })
    expect(boxName("Software Engineering", 200, 70, seven)).toEqual({ lines: ["Software Engineering"], figure: true })
  })

  it("leaves out the figure before the name when the box is low", () => {
    expect(boxName("Software Engineering", 100, 44, seven)).toEqual({ lines: ["Software", "Engineering"], figure: false })
  })

  it("writes nothing rather than half a name", () => {
    expect(boxName("Software Engineering", 80, 70, seven)).toBeNull()
    expect(boxName("Software Engineering", 100, 36, seven)).toBeNull()
  })
})
