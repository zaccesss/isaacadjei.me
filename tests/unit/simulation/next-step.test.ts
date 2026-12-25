import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import lift from "@/data/firmware/goods-lift-control.json"
import mill from "@/data/firmware/cnc-mill-control.json"
import { liftNextStep, millNextStep } from "@/lib/simulation/next-step"

const LIFT = [
  ["Finding level 0", "Close the doors"], ["Finding level 0", "Stand clear"], ["Level 0", "Ready"], ["Level 1", "Ready"],
  ["Level 1", "Door open"], ["Level 0", "Close the doors"], ["Going to level 1", "Stand clear"], ["Going up", "To level 1"],
  ["Going down", "To level 0"], ["Level 1", "Open the door"], ["Door opened", "Close the doors"], ["Too heavy", "Take some off"],
  ["Emergency stop", "Release the stop"], ["Lift is stuck", "Wait 4 s"], ["Level switch bad", "Close the doors"], ["Board restarted", "Hold call 0: 3 s"],
]
const MILL = [
  ["Not ready", "Open the door"], ["Door open", "Close to start"], ["Ready", "Press Start"], ["Cutting", "10 s left"],
  ["Cycle complete", "Keep shut  5 s"], ["Emergency stop", "Release the stop"], ["Tool fault", "Check the tool"], ["Door opened", "Start to reset"],
]
const STARTING = "The board is starting."

function words(hex: string[]) {
  const bytes = hex.filter((l) => l.slice(7, 9) === "00").flatMap((l) => (l.slice(9, -2).match(/../g) ?? []).map((b) => Number.parseInt(b, 16)))
  return String.fromCharCode(...bytes)
}

describe("what to do now", () => {
  it("has a sentence for every message", () => {
    for (const [top, bottom] of LIFT) expect(liftNextStep({ top, bottom }), `${top} / ${bottom}`).not.toBe(STARTING)
    for (const [top, bottom] of MILL) expect(millNextStep({ top, bottom }), `${top} / ${bottom}`).not.toBe(STARTING)
    expect(liftNextStep({ top: "", bottom: "" })).toBe(STARTING)
    expect(millNextStep({ top: "", bottom: "" })).toBe(STARTING)
  })

  it("explains a jam only while the motor should be moving the cabin", () => {
    expect(liftNextStep({ top: "Going up", bottom: "To level 1" }, true)).toContain("the cabin does not")
    expect(liftNextStep({ top: "Level 0", bottom: "Ready" }, true)).not.toContain("the cabin does not")
  })

  it("knows the messages the firmware really has", () => {
    const plain = (s: string) => s.replace(/\d+ s( left)?$|\d$/, "").trim()
    const inLift = words(lift.hex)
    for (const line of LIFT.flat()) expect(inLift, line).toContain(plain(line))
    const inMill = words(mill.hex)
    for (const line of MILL.flat()) expect(inMill, line).toContain(plain(line))
  })

  it("names buttons that are on the page", () => {
    expect(readFileSync("components/projects/simulation/MillSimulation.tsx", "utf8")).toContain("Start the cut")
    expect(readFileSync("components/projects/simulation/LiftSimulation.tsx", "utf8")).toContain("Call level ${level}")
  })
})
