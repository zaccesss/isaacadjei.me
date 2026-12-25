import { describe, expect, it, vi } from "vitest"
import lift from "@/data/firmware/goods-lift-control.json"
import { LiftRig } from "@/lib/simulation/lift"
import { newest, shows } from "./reading"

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

describe("a goods lift with something wrong", () => {
  it("does not move while it is too heavy", () => {
    const rig = readyLift()
    rig.turn("load", true)
    rig.advance(1100)
    going(rig, 1)
    expect(rig.view()).toMatchObject({ top: "Too heavy", bottom: "Take some off", motor: false, position: 0 })
    rig.turn("load", false)
    rig.advance(5000)
    expect(rig.view().top).toBe("Going up")
  })

  it("gives up on a jammed cabin after 20 seconds", () => {
    const rig = readyLift()
    going(rig, 1)
    rig.turn("jam", true)
    const { position } = rig.view()
    rig.advance(20_000)
    expect(rig.view()).toMatchObject({ top: "Lift is stuck", motor: false, position })
  })

  it("is caught by its watchdog and stays stopped", () => {
    const rig = readyLift()
    going(rig, 1)
    rig.hang()
    rig.advance(200)
    expect(rig.view().motor).toBe(true)
    rig.advance(400)
    expect(rig.view()).toMatchObject({ top: "Board restarted", motor: false })
    expect(newest(rig)).toMatch(/^The watchdog restarted the board 2\d\d ms after the program hung$/)
    rig.advance(8000)
    expect(rig.view().motor).toBe(false)
  })

  it("looks for the bottom level after a power cut on the way", () => {
    const rig = readyLift()
    going(rig, 1)
    rig.cutPower()
    expect(shows(rig)).toEqual(["", ""])
    rig.advance(200)
    expect(rig.view()).toMatchObject({ top: "Finding level 0", motor: false })
    rig.advance(15_000)
    expect(shows(rig)).toEqual(["Level 0", "Ready"])
  })

  it("counts a click too quick for a frame", () => {
    const rig = readyLift()
    rig.callDown(1)
    rig.callUp(1)
    rig.advance(200)
    expect(rig.view().called).toEqual([false, true])
    going(rig, 1, 17_500)
    expect(shows(rig)).toEqual(["Level 1", "Ready"])
  })
})
