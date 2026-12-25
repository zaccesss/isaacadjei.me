import { CYCLES_PER_MS, Uno } from "./uno"

export type Note = { id: number; at: number; text: string }
export type RigView = { top: string; bottom: string; buzzer: boolean; motor: boolean; notes: Note[]; levels: string }

const NOTES_KEPT = 5
const SHORTEST_PRESS_MS = 120

const TWO_FIGURES = new Intl.NumberFormat("en-GB", { maximumSignificantDigits: 2 })

export function howLong(cycles: number): string {
  const us = cycles / (CYCLES_PER_MS / 1000)
  if (us < 100) return `${TWO_FIGURES.format(us)} µs`
  return us < 10_000 ? `${TWO_FIGURES.format(us / 1000)} ms` : `${Math.round(us / 1000).toLocaleString("en-GB")} ms`
}

export abstract class Rig {
  protected readonly uno: Uno
  elapsed = 0
  private notes: Note[] = []
  private nextNote = 1
  private motorWasOn = false
  private motorStarted = 0
  private cause: { text: string; at: number } | null = null
  private hungAt: number | null = null
  private held = new Map<number, { since: number; until: number }>()

  constructor(hex: readonly string[]) {
    this.uno = new Uno(hex)
    this.uno.onOutput = () => this.watchMotor()
    this.uno.onRestart = () => {
      if (this.hungAt !== null) this.note(`The watchdog restarted the board ${howLong(this.uno.cycles - this.hungAt)} after the program hung`)
      this.hungAt = null
      this.watchMotor()
    }
  }

  protected abstract motorOn(): boolean
  protected abstract pressedLevel(pin: number): boolean
  protected abstract move(): void
  protected motorDone(_cycles: number): void {}

  advance(ms: number) {
    for (let i = 0; i < ms; i++) {
      for (const [pin, press] of this.held) {
        if (this.elapsed >= press.until) {
          this.uno.set(pin, !this.pressedLevel(pin))
          this.held.delete(pin)
        }
      }
      this.move()
      this.uno.run(CYCLES_PER_MS)
      this.elapsed += 1
    }
  }

  protected press(pin: number, ms = Infinity) {
    this.held.set(pin, { since: this.elapsed, until: this.elapsed + ms })
    this.uno.set(pin, this.pressedLevel(pin))
  }

  protected release(pin: number) {
    const press = this.held.get(pin)
    if (press) press.until = Math.max(this.elapsed, press.since + SHORTEST_PRESS_MS)
  }

  protected isHeld(pin: number): boolean {
    return this.held.has(pin)
  }

  protected wire(pin: number, high: boolean, cause?: string) {
    if (cause && this.motorOn()) this.cause = { text: cause, at: this.uno.cycles }
    this.uno.set(pin, high)
  }

  hang() {
    if (this.hungAt !== null) return
    this.hungAt = this.uno.cycles
    this.note("The program is stuck in a loop")
    this.uno.hang()
  }

  cutPower() {
    this.hungAt = null
    this.cause = null
    this.uno.powerCycle()
    this.motorWasOn = false
    this.note("Power off and on again")
  }

  protected note(text: string) {
    this.notes = [{ id: this.nextNote++, at: this.elapsed, text }, ...this.notes].slice(0, NOTES_KEPT)
  }

  protected base(buzzerPin: number): RigView {
    return { top: this.uno.line(0), bottom: this.uno.line(1), buzzer: this.uno.get(buzzerPin), motor: this.motorOn(), notes: this.notes, levels: this.uno.levels }
  }

  private watchMotor() {
    const on = this.motorOn()
    if (on === this.motorWasOn) return
    this.motorWasOn = on
    if (on) {
      this.motorStarted = this.uno.cycles
      return
    }
    if (this.cause) this.note(`Motor off ${howLong(this.uno.cycles - this.cause.at)} after ${this.cause.text}`)
    else if (this.hungAt === null) this.motorDone(this.uno.cycles - this.motorStarted)
    this.cause = null
  }
}
