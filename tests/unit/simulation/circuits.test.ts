import { describe, expect, it } from "vitest"
import lift from "@/data/firmware/goods-lift-control.json"
import mill from "@/data/firmware/cnc-mill-control.json"
import { BOARD, colX, HEADER_Y, layOut, LIFT_CIRCUIT, MILL_CIRCUIT, pinState, type Circuit } from "@/lib/simulation/circuits"
import { LiftRig } from "@/lib/simulation/lift"
import { MillRig } from "@/lib/simulation/mill"

type Line = [number, number, number, number]
const lines = (circuit: Circuit) => layOut(circuit).map((w): Line[] => [[w.from, HEADER_Y, w.from, w.lane], [Math.min(w.from, w.to), w.lane, Math.max(w.from, w.to), w.lane], [w.to, w.lane, w.to, w.end]])
const meet = (a: Line, b: Line) => {
  const [ax, bx] = [a, b].map((l) => [Math.min(l[0], l[2]), Math.max(l[0], l[2])])
  const [ay, by] = [a, b].map((l) => [Math.min(l[1], l[3]), Math.max(l[1], l[3])])
  return ax[0] <= bx[1] && bx[0] <= ax[1] && ay[0] <= by[1] && by[0] <= ay[1]
}
const state = (circuit: Circuit, pin: number, view: { levels: string; power?: number }) => pinState(circuit.parts.find((p) => p.pins.includes(pin))!, pin, view.levels[pin] === "1", view.power ?? 0)

describe("the drawn circuits", () => {
  it.each([["lift", LIFT_CIRCUIT], ["mill", MILL_CIRCUIT]] as const)("gives every wire of the %s a way of its own", (_, circuit) => {
    const all = lines(circuit)
    all.forEach((a, i) => all.slice(i + 1).forEach((b, j) => expect(a.some((x) => b.some((y) => meet(x, y))), `wires ${i} and ${i + 1 + j}`).toBe(false)))
    for (const w of layOut(circuit)) {
      expect(w.lane).toBeGreaterThan(BOARD.y + BOARD.h)
      expect(w.lane).toBeLessThan(HEADER_Y - 10)
    }
  })

  it("uses every pin once, from left to right", () => {
    const pins = (c: Circuit) => c.parts.flatMap((p) => p.pins)
    expect(pins(LIFT_CIRCUIT)).toEqual([13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0])
    expect(pins(MILL_CIRCUIT)).toEqual([10, 9, 8, 7, 6, 5, 4, 3, 2])
  })

  it("gives every pin a column of its own on the board", () => {
    for (const circuit of [LIFT_CIRCUIT, MILL_CIRCUIT]) {
      const columns = circuit.parts.flatMap((p) => p.pins.map((pin) => p.at[pin]))
      expect(new Set(columns).size).toBe(columns.length)
      expect([...columns].sort((a, b) => a - b)).toEqual(columns)
      expect(colX(Math.max(...columns))).toBeLessThan(BOARD.x + BOARD.w)
    }
  })

  it("starts as the machines do", () => {
    expect(new LiftRig(lift.hex).view().levels).toBe(LIFT_CIRCUIT.rest)
    expect(new MillRig(mill.hex).view().levels).toBe(MILL_CIRCUIT.rest)
  })

  it("follows the chip", { timeout: 60_000 }, () => {
    const l = new LiftRig(lift.hex)
    l.advance(1300)
    l.callFor(1, 120)
    l.advance(4500)
    expect([1, 10, 11, 5, 4].map((p) => state(LIFT_CIRCUIT, p, l.view()))).toEqual(["High, lit", "High, up", "Low, off", "High, open", "High, open"])
    expect(state(LIFT_CIRCUIT, 9, l.view())).toBe("Pulsed, 100% power")
    l.turn("stop", true)
    l.advance(50)
    expect([8, 10, 9, 12].map((p) => state(LIFT_CIRCUIT, p, l.view()))).toEqual(["High, open, pressed", "Low, off", "Low, no power", "High, sounding"])

    const m = new MillRig(mill.hex)
    m.advance(200)
    m.turn("door", true)
    m.advance(100)
    expect([7, 2, 4].map((p) => state(MILL_CIRCUIT, p, m.view()))).toEqual(["High, open", "High, lit", "Low, dark"])
  })
})
