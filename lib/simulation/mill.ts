import { howLong, Rig, type RigView } from "./rig"

const PIN = { red: 2, yellow: 3, green: 4, buzzer: 5, stop: 6, door: 7, tool: 8, start: 9, motor: 10 } as const

const CUT_MS = 10_000

export type MillSwitch = "door" | "stop" | "tool"

export type MillView = RigView & {
  lamps: { red: boolean; yellow: boolean; green: boolean }
  cut: number
  turned: number
  on: Record<MillSwitch, boolean>
}

const CAUSE: Record<MillSwitch, string> = { door: "the door opened", stop: "the emergency stop", tool: "the tool jammed" }

export class MillRig extends Rig {
  private on: Record<MillSwitch, boolean> = { door: false, stop: false, tool: false }
  private cut = 0
  private turned = 0

  startDown() {
    this.press(PIN.start)
  }

  startUp() {
    this.release(PIN.start)
  }

  startFor(ms: number) {
    this.press(PIN.start, ms)
  }

  turn(which: MillSwitch, on: boolean) {
    if (which === "door" && on && !this.motorOn()) this.cut = 0
    this.on = { ...this.on, [which]: on }
    this.wire(PIN[which], on, on ? CAUSE[which] : undefined)
  }

  view(): MillView {
    return {
      ...this.base(PIN.buzzer),
      lamps: { red: this.uno.get(PIN.red), yellow: this.uno.get(PIN.yellow), green: this.uno.get(PIN.green) },
      cut: this.cut,
      turned: this.turned,
      on: this.on,
    }
  }

  protected motorOn() {
    return this.uno.get(PIN.motor)
  }

  protected pressedLevel() {
    return true
  }

  protected move() {
    if (!this.motorOn() || this.on.tool) return
    this.turned += 1
    this.cut = Math.min(1, this.cut + 1 / CUT_MS)
  }

  protected motorDone(cycles: number) {
    this.note(`The cut lasted ${howLong(cycles)}`)
  }
}
