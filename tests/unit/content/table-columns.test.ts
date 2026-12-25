import { describe, expect, it } from "vitest"
import { blockLook, shortColumns } from "@/lib/content/table-columns"

const long = "A sentence that takes more room than a date or a size would."

describe("shortColumns", () => {
  it("picks the columns whose every value is short", () => {
    expect([...shortColumns(["Version", "Date", "What changed"], [["v2.9.0", "21 December 2026", long]])]).toEqual([0, 1])
  })

  it("leaves a column out when one of its values is long", () => {
    expect([...shortColumns(["Name", "Note"], [["a", "b"], ["c", long]])]).toEqual([0])
  })

  it("lets the values wrap when the short columns alone would fill the page", () => {
    const row = Array.from({ length: 5 }, () => "12.5 V at 440 Hz")
    expect(shortColumns(row, [row]).size).toBe(0)
  })

  it("copes with a row that is missing a cell", () => {
    expect([...shortColumns(["A", "B"], [["x"]])]).toEqual([0, 1])
  })
})

describe("blockLook", () => {
  const three = (...cells: string[]) => blockLook(["Part", "Built so far", "Still to come"], [cells])

  it("names every value when two columns hold sentences", () => {
    expect(three("Studio", "Nine views, seven room modes", "Tested in one browser only")).toBe("labelled")
  })

  it("names every value when one column of three holds long sentences", () => {
    expect(three("v1", "2026", `${long} And a second one.`)).toBe("labelled")
  })

  it("leaves three columns alone when only one holds a sentence that fits beside the others", () => {
    expect(three("v1", "2026", "word ".repeat(12))).toBeUndefined()
    expect(three("v1", "2026", `${"word ".repeat(12)}x`)).toBe("labelled")
  })

  it("reads a row's number together with the cell beside it", () => {
    expect(blockLook(["#", "Project", "What it teaches"], [["1", "Blink", long], ["12", "Clock", long + long]])).toBe("numbered")
  })

  it("does not take a short name for a number", () => {
    expect(blockLook(["Key", "Project", "What it teaches"], [["1", "Blink", long], ["A2", "Clock", long + long]])).toBe("labelled")
  })

  it("keeps the names of two columns as the key when a cell runs past four lines", () => {
    expect(blockLook(["Input", "How it is read"], [["Photo", "x".repeat(161)]])).toBe("pair")
    expect(blockLook(["Input", "How it is read"], [["Photo", "x".repeat(160)]])).toBeUndefined()
  })

  it("leaves a table of figures alone, however many columns it has", () => {
    const row = ["Breadboard", "10.6 dB", "28 kHz", "0.8 %", "1.2 W", "8.9 V", "440 Hz"]
    expect(blockLook(row, [row])).toBeUndefined()
  })

  it("names every value when one long word would push the last column out of view", () => {
    const row = ["Ubuntu 24.04 and 26.04, ARM64 and x86_64", "linux-bootstrap", "bootstrap/bootstrap.sh"]
    expect(blockLook(["Platform", "Repository", "Entry point"], [row])).toBe("labelled")
    expect(blockLook(["Platform", "Repository", "Entry point"], [[row[0], row[1], "run bootstrap.sh"]])).toBeUndefined()
  })

  it("counts the words of a link and of code, not the address or the backticks", () => {
    const link = `[Release notes](https://example.com/${"a".repeat(80)})`
    expect(three("v1", link, "`npm test`")).toBeUndefined()
  })

  it("copes with a row that is missing a cell", () => {
    expect(three("Studio", `${long} And a second one.`)).toBe("labelled")
  })
})
