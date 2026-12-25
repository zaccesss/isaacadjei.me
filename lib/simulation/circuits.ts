export type PartKind = "led" | "button" | "startButton" | "contact" | "mushroom" | "sensor" | "buzzer" | "driver" | "transistor"

export type Part = {
  pins: number[]
  kind: PartKind
  at: Record<number, number>
  name: [string] | [string, string]
  colour?: "red" | "yellow" | "green" | "blue"
  opensWhenPushed?: true
  pressable?: true
  means: Record<number, [low: string, high: string]>
  pinNames?: Record<number, string>
}

export type Circuit = { parts: Part[]; rest: string }

const OPEN_SHUT: [string, string] = ["closed", "open"]
const LAMP: [string, string] = ["dark", "lit"]

export const LIFT_CIRCUIT: Circuit = {
  parts: [
    { pins: [13], kind: "contact", opensWhenPushed: true, pressable: true, at: { 13: 3 }, name: ["Load", "switch"], means: { 13: ["closed", "open, too heavy"] } },
    { pins: [12], kind: "buzzer", at: { 12: 8 }, name: ["Buzzer"], means: { 12: ["quiet", "sounding"] } },
    {
      pins: [11, 10, 9],
      kind: "driver",
      at: { 11: 13, 10: 14, 9: 15 },
      name: ["Motor driver"],
      means: { 11: ["off", "down"], 10: ["off", "up"], 9: ["no power", "power"] },
      pinNames: { 11: "Motor down", 10: "Motor up", 9: "Motor speed" },
    },
    { pins: [8], kind: "mushroom", pressable: true, at: { 8: 22 }, name: ["Stop"], means: { 8: ["closed", "open, pressed"] }, pinNames: { 8: "Emergency stop" } },
    { pins: [7], kind: "contact", pressable: true, at: { 7: 27 }, name: ["Landing", "door"], means: { 7: OPEN_SHUT } },
    { pins: [6], kind: "contact", pressable: true, at: { 6: 32 }, name: ["Cabin", "door"], means: { 6: OPEN_SHUT } },
    { pins: [5], kind: "contact", at: { 5: 37 }, name: ["Level 1", "switch"], means: { 5: ["closed, cabin here", "open"] } },
    { pins: [4], kind: "contact", at: { 4: 42 }, name: ["Level 0", "switch"], means: { 4: ["closed, cabin here", "open"] } },
    { pins: [3], kind: "button", pressable: true, at: { 3: 46 }, name: ["Call", "level 1"], means: { 3: ["pressed", "not pressed"] } },
    { pins: [2], kind: "button", pressable: true, at: { 2: 51 }, name: ["Call", "level 0"], means: { 2: ["pressed", "not pressed"] } },
    { pins: [1], kind: "led", at: { 1: 57 }, name: ["Light", "level 1"], colour: "blue", means: { 1: LAMP } },
    { pins: [0], kind: "led", at: { 0: 63 }, name: ["Light", "level 0"], colour: "blue", means: { 0: LAMP } },
  ],
  rest: "00110100000000",
}

export const MILL_CIRCUIT: Circuit = {
  parts: [
    { pins: [10], kind: "transistor", at: { 10: 8 }, name: ["Transistor"], means: { 10: ["off", "on"] }, pinNames: { 10: "Motor" } },
    { pins: [9], kind: "startButton", pressable: true, at: { 9: 20 }, name: ["Start"], means: { 9: ["not pressed", "pressed"] } },
    { pins: [8], kind: "sensor", pressable: true, at: { 8: 26 }, name: ["Tool", "sensor"], means: { 8: ["closed", "open, too much current"] } },
    { pins: [7], kind: "contact", pressable: true, at: { 7: 33 }, name: ["Door", "switch"], means: { 7: OPEN_SHUT } },
    { pins: [6], kind: "mushroom", pressable: true, at: { 6: 40 }, name: ["Stop"], means: { 6: ["closed", "open, pressed"] }, pinNames: { 6: "Emergency stop" } },
    { pins: [5], kind: "buzzer", at: { 5: 47 }, name: ["Buzzer"], means: { 5: ["quiet", "sounding"] } },
    { pins: [4], kind: "led", at: { 4: 53 }, name: ["Green"], colour: "green", means: { 4: LAMP }, pinNames: { 4: "Green light" } },
    { pins: [3], kind: "led", at: { 3: 58 }, name: ["Yellow"], colour: "yellow", means: { 3: LAMP }, pinNames: { 3: "Yellow light" } },
    { pins: [2], kind: "led", at: { 2: 63 }, name: ["Red"], colour: "red", means: { 2: LAMP }, pinNames: { 2: "Red light" } },
  ],
  rest: "00000000000000",
}

export const pinName = (part: Part, pin: number) => part.pinNames?.[pin] ?? part.name.join(" ")

export function pinState(part: Part, pin: number, high: boolean, power: number): string {
  if (part.kind === "driver" && pin === 9) return power > 0 ? `Pulsed, ${Math.round(power * 100)}% power` : "Low, no power"
  return `${high ? "High" : "Low"}, ${part.means[pin][high ? 1 : 0]}`
}

export const SCALE = 1.25
export const PITCH = 12
export const WIDTH = 940
export const HEIGHT = 912
export const UNO = { x: 96, y: 592 }
export const LCD = { x: 540, y: 664 }
export const HEADER_Y = UNO.y + 9 * SCALE
export const BOARD = { x: 106, y: 250, w: 780, h: 236 }
export const TOP_RAIL = { minus: 266, plus: 278 }
export const LOW_RAIL = { minus: 458, plus: 470 }
export const colX = (col: number) => 124 + (col - 1) * PITCH
export const rowY = (row: string) => {
  const i = "abcdefghij".indexOf(row)
  return i < 5 ? 302 + i * PITCH : 386 + (i - 5) * PITCH
}
export const pinX = (pin: number) => UNO.x + (pin > 7 ? 125 + (13 - pin) * 9.55 : 189 + (7 - pin) * 9.5) * SCALE
export const GROUND_X = UNO.x + 115.5 * SCALE
export const analogueX = (n: number) => UNO.x + (208 + n * 9.5) * SCALE
export const lcdX = (pin: number) => LCD.x + (32 + (pin - 1) * 9.6) * SCALE

export type Wire = { pin: number | "ground"; from: number; to: number; lane: number; end: number }

export function layOut(circuit: Circuit): Wire[] {
  const all = [
    { pin: "ground" as const, from: GROUND_X, to: colX(1), end: LOW_RAIL.minus },
    ...circuit.parts.flatMap((p) => p.pins.map((pin) => ({ pin, from: pinX(pin), to: colX(p.at[pin]), end: rowY("j") }))),
  ]
  const right = all.filter((w) => w.to >= w.from)
  const left = all.filter((w) => w.to < w.from).reverse()
  return [right, left].flatMap((group) => group.map((w, i) => ({ ...w, lane: 500 + i * 9 })))
}
