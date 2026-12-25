import { describe, expect, it, vi } from "vitest"
import lift from "@/data/firmware/goods-lift-control.json"
import mill from "@/data/firmware/cnc-mill-control.json"
import { MillRig } from "@/lib/simulation/mill"
import { howLong } from "@/lib/simulation/rig"
import { readHex } from "@/lib/simulation/uno"
import { micros, newest } from "./reading"

vi.setConfig({ testTimeout: 60_000 })

function readyMill() {
  const rig = new MillRig(mill.hex)
  rig.advance(200)
  rig.turn("door", true)
  rig.advance(100)
  rig.turn("door", false)
  rig.advance(100)
  return rig
}

describe("reading the firmware", () => {
  it("refuses a file that is damaged or empty", () => {
    expect(() => readHex([lift.hex[0].replace(/.$/, (c) => (c === "0" ? "1" : "0"))])).toThrow()
    expect(() => readHex([":00000001FF"])).toThrow("empty")
    expect(() => readHex(["hello"])).toThrow()
  })

  it("writes a time in the unit that suits it", () => {
    expect(howLong(85)).toBe("5.3 µs")
    expect(howLong(16_000 * 0.14)).toBe("0.14 ms")
    expect(howLong(16_000 * 9999.9)).toBe("10,000 ms")
  })
})

describe("the milling machine", () => {
  it("wants the door opened and shut before a cut", () => {
    const rig = new MillRig(mill.hex)
    rig.advance(200)
    expect(rig.view()).toMatchObject({ top: "Not ready", bottom: "Open the door", lamps: { red: true, yellow: false, green: false } })
    rig.startFor(120)
    rig.advance(300)
    expect(rig.view().motor).toBe(false)
    rig.turn("door", true)
    rig.advance(100)
    expect(rig.view().top).toBe("Door open")
    rig.turn("door", false)
    rig.advance(100)
    expect(rig.view()).toMatchObject({ top: "Ready", lamps: { red: false, green: true } })
  })

  it("cuts for ten seconds and keeps the door shut for five more", () => {
    const rig = readyMill()
    rig.startFor(120)
    rig.advance(5000)
    expect(rig.view()).toMatchObject({ top: "Cutting", motor: true, lamps: { yellow: true } })
    expect(rig.view().cut).toBeCloseTo(0.5, 1)
    rig.advance(5200)
    expect(rig.view()).toMatchObject({ top: "Cycle complete", motor: false })
    expect(rig.view().cut).toBeGreaterThan(0.99)
    expect(newest(rig)).toBe("The cut lasted 10,000 ms")
    rig.advance(5000)
    expect(rig.view().top).toBe("Ready")
  })

  it.each([
    ["stop", "Emergency stop"],
    ["door", "Door opened"],
  ] as const)("cuts the motor within microseconds of %s", (which, message) => {
    const rig = readyMill()
    rig.startFor(120)
    rig.advance(1000)
    rig.turn(which, true)
    rig.advance(50)
    expect(rig.view()).toMatchObject({ top: message, motor: false, buzzer: true, lamps: { red: true } })
    expect(micros(newest(rig))).toBeGreaterThan(0)
    expect(micros(newest(rig))).toBeLessThan(20)
  })

  it("stops for a jammed tool and starts again only after a reset", () => {
    const rig = readyMill()
    rig.startFor(120)
    rig.advance(1000)
    rig.turn("tool", true)
    rig.advance(300)
    expect(rig.view()).toMatchObject({ top: "Tool fault", bottom: "Check the tool", motor: false })
    expect(micros(newest(rig))).toBeGreaterThan(140_000)
    rig.turn("tool", false)
    rig.advance(200)
    expect(rig.view().bottom).toBe("Start to reset")
    rig.startFor(120)
    rig.advance(300)
    expect(rig.view()).toMatchObject({ top: "Not ready", motor: false })
  })

  it("is caught by its watchdog and stays stopped", () => {
    const rig = readyMill()
    rig.startFor(120)
    rig.advance(1000)
    rig.hang()
    rig.advance(600)
    expect(rig.view()).toMatchObject({ top: "Board restarted", motor: false })
    expect(rig.view().notes.map((n) => n.text).join()).toMatch(/restarted the board 2\d\d ms after/)
  })
})
