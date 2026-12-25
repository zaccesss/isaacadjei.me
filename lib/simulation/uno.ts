import { AVRClock, AVRIOPort, AVRTimer, AVRWatchdog, CPU, avrInstruction, portBConfig, portCConfig, portDConfig, timer0Config, timer1Config, watchdogConfig } from "avr8js"

export const CYCLES_PER_MS = 16_000
const FLASH_WORDS = 0x4000
const SRAM_BYTES = 2048
const SRAM_START = 0x100
const carryOut = avrInstruction
const JUMP_TO_ITSELF = 0xcfff

export function readHex(lines: readonly string[]): Uint16Array {
  const flash = new Uint8Array(FLASH_WORDS * 2).fill(0xff)
  let written = 0
  for (const line of lines) {
    if (!line.startsWith(":")) throw new Error("not an Intel HEX line")
    const bytes = line.slice(1).match(/../g)?.map((pair) => Number.parseInt(pair, 16)) ?? []
    if (bytes.length < 5 || bytes.some(Number.isNaN) || (bytes.reduce((a, b) => a + b, 0) & 0xff) !== 0) throw new Error("a damaged Intel HEX line")
    const [count, high, low, kind] = bytes
    if (kind !== 0) continue
    flash.set(bytes.slice(4, 4 + count), (high << 8) | low)
    written += count
  }
  if (written === 0) throw new Error("the firmware is empty")
  return new Uint16Array(flash.buffer)
}

class Display {
  private cells = new Uint8Array(0x80).fill(0x20)
  private wide = true
  private half: number | null = null
  private at = 0

  take(now: number, before: number) {
    const enable = 0b10
    if (!(before & enable) || now & enable) return
    const nibble = (now >> 2) & 0xf
    if (this.wide) {
      this.command(nibble << 4)
    } else if (this.half === null) {
      this.half = nibble
    } else {
      const value = (this.half << 4) | nibble
      this.half = null
      if (now & 1) this.cells[this.at++ & 0x7f] = value
      else this.command(value)
    }
  }

  private command(value: number) {
    if (value & 0x80) this.at = value & 0x7f
    else if ((value & 0xe0) === 0x20) {
      this.wide = (value & 0x10) !== 0
      this.half = null
    } else if (value === 0x01) {
      this.cells.fill(0x20)
      this.at = 0
    }
  }

  line(row: 0 | 1): string {
    return String.fromCharCode(...this.cells.subarray(row * 0x40, row * 0x40 + 16)).trimEnd()
  }
}

type Chip = { cpu: CPU; b: AVRIOPort; c: AVRIOPort; d: AVRIOPort }

export class Uno {
  private readonly program: Uint16Array
  private chip!: Chip
  private display = new Display()
  private wires = { b: 0, d: 0 }
  private earlier = 0
  private restarting = false
  onOutput: () => void = () => {}
  onRestart: () => void = () => {}

  constructor(hex: readonly string[]) {
    this.program = readHex(hex)
    this.boot()
  }

  get cycles(): number {
    return this.earlier + this.chip.cpu.cycles
  }

  set(pin: number, high: boolean) {
    const port = pin < 8 ? "d" : "b"
    const bit = pin < 8 ? pin : pin - 8
    this.wires[port] = high ? this.wires[port] | (1 << bit) : this.wires[port] & ~(1 << bit)
    this.chip[port].setPin(bit, high)
  }

  get(pin: number): boolean {
    const { data } = this.chip.cpu
    const bit = 1 << (pin < 8 ? pin : pin - 8)
    const { PORT, DDR } = pin < 8 ? portDConfig : portBConfig
    return (data[PORT] & data[DDR] & bit) !== 0
  }

  get levels(): string {
    const { data } = this.chip.cpu
    const level = (pin: number) => {
      const bit = 1 << (pin < 8 ? pin : pin - 8)
      const driven = (data[pin < 8 ? portDConfig.DDR : portBConfig.DDR] & bit) !== 0
      return driven ? this.get(pin) : ((pin < 8 ? this.wires.d : this.wires.b) & bit) !== 0
    }
    return Array.from({ length: 14 }, (_, pin) => (level(pin) ? "1" : "0")).join("")
  }

  get power(): number {
    const { data } = this.chip.cpu
    const connected = (data[timer1Config.TCCRA] & 0x80) !== 0 && (data[timer1Config.TCCRB] & 0x07) !== 0
    return connected ? data[timer1Config.OCRA] / 255 : 0
  }

  line(row: 0 | 1): string {
    return this.display.line(row)
  }

  run(cycles: number) {
    const end = this.cycles + cycles
    while (this.cycles < end) {
      const { cpu } = this.chip
      const stop = end - this.earlier
      while (cpu.cycles < stop && !this.restarting) {
        carryOut(cpu)
        cpu.tick()
      }
      if (this.restarting) {
        this.boot(cpu.data.slice(SRAM_START))
        this.onRestart()
      }
    }
  }

  hang() {
    const { cpu } = this.chip
    const at = FLASH_WORDS - 1
    cpu.progMem[at] = JUMP_TO_ITSELF
    cpu.pc = at
  }

  powerCycle() {
    this.display = new Display()
    this.boot()
  }

  private boot(memory?: Uint8Array) {
    this.earlier = this.chip ? this.cycles : 0
    this.restarting = false
    const cpu = new CPU(this.program, SRAM_BYTES)
    if (memory) cpu.data.set(memory, SRAM_START)
    const b = new AVRIOPort(cpu, portBConfig)
    const c = new AVRIOPort(cpu, portCConfig)
    const d = new AVRIOPort(cpu, portDConfig)
    new AVRTimer(cpu, timer0Config)
    new AVRTimer(cpu, timer1Config)
    new AVRWatchdog(cpu, watchdogConfig, new AVRClock(cpu, CYCLES_PER_MS * 1000))
    cpu.reset = () => {
      this.restarting = true
    }
    const { display } = this
    c.addListener((now, before) => display.take(now, before))
    b.addListener(() => this.onOutput())
    d.addListener(() => this.onOutput())
    this.chip = { cpu, b, c, d }
    for (let bit = 0; bit < 8; bit++) {
      b.setPin(bit, (this.wires.b & (1 << bit)) !== 0)
      d.setPin(bit, (this.wires.d & (1 << bit)) !== 0)
    }
  }
}
