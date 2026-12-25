import { Rig, type RigView } from "./rig"

const PIN = { light0: 0, light1: 1, call0: 2, call1: 3, level0: 4, level1: 5, cabinDoor: 6, landingDoor: 7, stop: 8, up: 10, down: 11, buzzer: 12, load: 13 } as const

const SHAFT_PER_SECOND = 0.135
const SWITCH_REACH = 0.004

export type LiftDoor = "cabinDoor" | "landingDoor"
export type LiftSwitch = LiftDoor | "stop" | "load" | "jam"

export type LiftView = RigView & {
  position: number
  direction: -1 | 0 | 1
  power: number
  called: [boolean, boolean]
  atLevel: [boolean, boolean]
  on: Record<LiftSwitch, boolean>
}

const CAUSE: Partial<Record<LiftSwitch, string>> = { stop: "the emergency stop", cabinDoor: "the cabin door opened", landingDoor: "the landing door opened" }

export class LiftRig extends Rig {
  private position = 0
  private on: Record<LiftSwitch, boolean> = { cabinDoor: false, landingDoor: false, stop: false, load: false, jam: false }

  constructor(hex: readonly string[]) {
    super(hex)
    this.uno.set(PIN.call0, true)
    this.uno.set(PIN.call1, true)
    this.levels()
  }

  callDown(level: 0 | 1) {
    this.press(level ? PIN.call1 : PIN.call0)
  }

  callUp(level: 0 | 1) {
    this.release(level ? PIN.call1 : PIN.call0)
  }

  callFor(level: 0 | 1, ms: number) {
    this.press(level ? PIN.call1 : PIN.call0, ms)
  }

  turn(which: LiftSwitch, on: boolean) {
    this.on = { ...this.on, [which]: on }
    if (which === "jam") return
    this.wire(PIN[which], on, on ? CAUSE[which] : undefined)
  }

  view(): LiftView {
    const base = this.base(PIN.buzzer)
    const power = this.direction() ? this.uno.power : 0
    return {
      ...base,
      levels: `${base.levels.slice(0, 9)}${power > 0 ? 1 : 0}${base.levels.slice(10)}`,
      position: this.position,
      direction: this.direction(),
      power,
      called: [this.uno.get(PIN.light0), this.uno.get(PIN.light1)],
      atLevel: [this.at(0), this.at(1)],
      on: this.on,
    }
  }

  protected motorOn() {
    return this.uno.get(PIN.up) || this.uno.get(PIN.down)
  }

  protected pressedLevel() {
    return false
  }

  protected move() {
    const step = (this.direction() * this.uno.power * SHAFT_PER_SECOND) / 1000
    if (step === 0 || this.on.jam) return
    this.position = Math.min(1, Math.max(0, this.position + step))
    this.levels()
  }

  private direction(): -1 | 0 | 1 {
    return this.uno.get(PIN.up) ? 1 : this.uno.get(PIN.down) ? -1 : 0
  }

  private at(level: 0 | 1) {
    return Math.abs(this.position - level) <= SWITCH_REACH
  }

  private closed: [boolean | null, boolean | null] = [null, null]

  private levels() {
    for (const level of [0, 1] as const) {
      const here = this.at(level)
      if (this.closed[level] === here) continue
      this.closed[level] = here
      this.wire(level ? PIN.level1 : PIN.level0, !here, here ? `the level ${level} switch closed` : undefined)
    }
  }
}
