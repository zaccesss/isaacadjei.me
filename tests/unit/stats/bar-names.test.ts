import { describe, expect, it } from "vitest"
import { columnAxisHeight, columnLabelStep, firstLabelRoom, nameAxisWidth, wrapLabel } from "@/components/analytics/charts"

const RECORDS = ["Two-Stage Audio Amplifier", "NeoPixel LED Cube", "git-unlocked"]

describe("nameAxisWidth", () => {
  it("gives a wide chart the room its longest name asks for", () => {
    expect(nameAxisWidth(RECORDS, 560)).toBe(197)
    expect(nameAxisWidth(["C", "Go"], 560)).toBe(56)
  })

  it("never takes more than 220 pixels however long a name is", () => {
    expect(nameAxisWidth(["A very long name indeed that goes on and on"], 900)).toBe(220)
  })

  it("leaves more than half of a narrow chart to the bars", () => {
    expect(nameAxisWidth(RECORDS, 238)).toBeLessThanOrEqual(238 * 0.45)
    expect(nameAxisWidth(RECORDS, 308)).toBeLessThanOrEqual(308 * 0.45)
  })

  it("never cuts a single word to fit", () => {
    const width = nameAxisWidth(["Microcontrollers", "Web"], 200)
    const letters = Math.floor((width - 12) / 7.4)
    expect(wrapLabel("Microcontrollers", letters)).toEqual(["Microcontrollers"])
  })

  it("keeps the wide layout until the box has been measured", () => {
    expect(nameAxisWidth(RECORDS, 0)).toBe(nameAxisWidth(RECORDS, 2000))
  })
})

describe("columnLabelStep", () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"].map((m) => `${m} 2026`)

  it("names every bar of a wide chart", () => {
    expect(columnLabelStep(months, true, 460)).toBe(1)
  })

  it("names every second bar where twelve slanted months would run together", () => {
    expect(columnLabelStep(months, true, 220)).toBe(2)
    expect(columnLabelStep(months, true, 160)).toBe(2)
  })

  it("keeps flat names a whole name apart", () => {
    expect(columnLabelStep(["10", "11", "12", "13", "14"], false, 400)).toBe(1)
    expect(columnLabelStep(["10", "11", "12", "13", "14"], false, 60)).toBe(2)
  })

  it("names every bar until the box has been measured", () => {
    expect(columnLabelStep(months, true, -64)).toBe(1)
    expect(columnLabelStep([], true, 300)).toBe(1)
  })
})

describe("columnAxisHeight", () => {
  it("keeps a few long names flat where there is room for them", () => {
    const names = ["A Two-Stage Amplifier", "An LED Light Cube", "git-example"]
    expect(columnAxisHeight(names, 900)).toBe(30)
    expect(columnAxisHeight(names, 220)).toBeGreaterThan(30)
  })
  const areas = ["Coding", "Gaming", "Listening", "GitHub"]

  it("leaves a short list flat where the chart is wide or not measured yet", () => {
    expect(columnAxisHeight(areas)).toBe(30)
    expect(columnAxisHeight(areas, 640)).toBe(30)
  })

  it("slants a short list on a phone, where one flat name would run into the next and be left out", () => {
    expect(columnAxisHeight(areas, 214)).toBeGreaterThan(30)
    expect(columnLabelStep(areas, true, 214)).toBe(1)
  })

  it("measures each name beside its neighbours, which keeps one long name from slanting a list that fits", () => {
    expect(columnAxisHeight(areas, 270)).toBe(30)
    expect(columnAxisHeight(["1 day", "2 to 3", "4 to 7", "8 to 14", "15+"], 290)).toBe(30)
  })

  it("keeps short months flat where only every third is named", () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    expect(columnAxisHeight(months, 230)).toBeGreaterThan(30)
    expect(columnAxisHeight(months, 230, 3)).toBe(30)
  })

  it("keeps the hours of a day flat, since only every third is written", () => {
    const hours = Array.from({ length: 24 }, (_, i) => String(i))
    expect(columnAxisHeight(hours, 214)).toBe(30)
  })
})

describe("firstLabelRoom", () => {
  const days = (first: string) => [first, ...Array.from({ length: 29 }, (_, i) => `${i + 1} Dec 2026`)]

  it("asks for the room a long first date needs beside the value axis", () => {
    const need = "25 Nov 2026".length * 7.4 * 0.82
    const room = 52 + 214 / 30 / 2 + firstLabelRoom(days("25 Nov 2026"), 214, 52)
    expect(room).toBeGreaterThanOrEqual(need)
  })

  it("asks for nothing where the name fits, which keeps launch markers in place over the bars", () => {
    const months = ["Sept 2025", ...["Oct", "Nov", "Dec"].map((m) => `${m} 2025`), ...["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map((m) => `${m} 2026`)]
    for (const plot of [168, 214, 230, 600]) expect(firstLabelRoom(months, plot, 52)).toBe(0)
  })

  it("asks for nothing until the box has been measured", () => {
    expect(firstLabelRoom(days("25 Nov 2026"), -70, 52)).toBe(0)
  })
})
