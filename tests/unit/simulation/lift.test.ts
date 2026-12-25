import { describe, expect, it, vi } from "vitest"
import lift from "@/data/firmware/goods-lift-control.json"
import { LiftRig } from "@/lib/simulation/lift"
import { micros, newest, shows } from "./reading"

vi.setConfig({ testTimeout: 60_000 })

function readyLift() {
  const rig = new LiftRig(lift.hex)
  rig.advance(1300)
  return rig
}

function going(rig: LiftRig, level: 0 | 1, ms = 4500) {
  rig.callFor(level, 120)
  rig.advance(ms)
}

describe("the goods lift", () => {
  it("goes up when it is called and stops at the level", () => {
    const rig = readyLift()
    expect(shows(rig)).toEqual(["Level 0", "Ready"])
    going(rig, 1)
    const half = rig.view()
    expect([half.top, half.bottom]).toEqual(["Going up", "To level 1"])
    expect(half).toMatchObject({ direction: 1, called: [false, true], atLevel: [false, false], power: 1 })
    expect(half.position).toBeGreaterThan(0.1)
    rig.advance(8000)
    expect(rig.view()).toMatchObject({ top: "Level 1", bottom: "Open the door", motor: false, power: 0, atLevel: [false, true], called: [false, false] })
    expect(newest(rig)).toMatch(/^Motor off 0\.\d+ ms after the level 1 switch closed$|^Motor off \d+ µs after the level 1 switch closed$/)
  })

  it("comes back down", () => {
    const rig = readyLift()
    going(rig, 1, 17_500)
    going(rig, 0)
    expect(rig.view()).toMatchObject({ top: "Going down", direction: -1 })
    rig.advance(8000)
    expect(rig.view()).toMatchObject({ top: "Level 0", atLevel: [true, false] })
  })

  it.each([
    ["stop", "Emergency stop"],
    ["cabinDoor", "Door opened"],
    ["landingDoor", "Door opened"],
  ] as const)("cuts the motor within microseconds of %s", (which, message) => {
    const rig = readyLift()
    going(rig, 1)
    expect(rig.view().motor).toBe(true)
    rig.turn(which, true)
    rig.advance(50)
    expect(rig.view()).toMatchObject({ top: message, motor: false, power: 0 })
    expect(micros(newest(rig))).toBeGreaterThan(0)
    expect(micros(newest(rig))).toBeLessThan(20)
  })

  it("waits for a person after an emergency stop, then finds the bottom level", () => {
    const rig = readyLift()
    going(rig, 1)
    rig.turn("stop", true)
    rig.advance(1000)
    expect(rig.view()).toMatchObject({ bottom: "Release the stop", buzzer: true })
    rig.turn("stop", false)
    rig.advance(5100)
    expect(rig.view().bottom).toBe("Hold call 0: 3 s")
    rig.advance(5000)
    expect(rig.view()).toMatchObject({ top: "Emergency stop", motor: false })
    rig.callFor(0, 3500)
    rig.advance(3500)
    expect(rig.view().top).toBe("Finding level 0")
    rig.advance(14_000)
    expect(shows(rig)).toEqual(["Level 0", "Ready"])
  })
})
