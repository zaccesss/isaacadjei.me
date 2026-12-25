"use client"

import { memo, useMemo, type ReactNode } from "react"
import art from "@/data/firmware/parts.json"
import {
  analogueX, BOARD, colX, HEADER_Y, HEIGHT, layOut, LCD, lcdX, LOW_RAIL, PITCH, pinName, pinState, rowY, SCALE, TOP_RAIL, UNO, WIDTH,
  type Circuit, type Part,
} from "@/lib/simulation/circuits"
import styles from "./simulation.module.css"

type Point = [number, number]
export type OnPart = (pin: number, down: boolean, high: boolean) => void

const RED = "#e0261b"
const BLACK = "#22252b"
const WIRES = ["#1d6fd1", "#d97706", "#15803d", "#c026d3", "#0891b2", "#7c3aed", "#a16207", "#e11d63"]
const wireColour = (n: number) => WIRES[n % WIRES.length]

const picture = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`
const LIGHTS = { red: ["#e01b1b", "#ff8080"], yellow: ["#e5d400", "#ffff80"], green: ["#12a12c", "#80ff80"], blue: ["#1c39ff", "#8080ff"] }
const light = (svg: string, colour: keyof typeof LIGHTS) => picture(svg.replaceAll("COLOUR", LIGHTS[colour][0]).replaceAll("GLOW", LIGHTS[colour][1]))
const PICTURES = {
  uno: picture(art.uno),
  lcd: picture(art.lcd),
  button: picture(art.button),
  buttonPressed: picture(art.buttonPressed),
  buzzer: picture(art.buzzer),
  r220: picture(art.resistor220),
  r1k: picture(art.resistor1k),
  r10k: picture(art.resistor10k),
}

const Picture = ({ href, x, y, w, h }: { href: string; x: number; y: number; w: number; h: number }) => <image href={href} x={x} y={y} width={w * SCALE} height={h * SCALE} />

function path(points: Point[], r = 9): string {
  let d = `M${points[0].join(" ")}`
  for (let i = 1; i < points.length - 1; i++) {
    const [[ax, ay], [bx, by], [cx, cy]] = [points[i - 1], points[i], points[i + 1]]
    const before = Math.min(r, Math.hypot(bx - ax, by - ay) / 2)
    const after = Math.min(r, Math.hypot(cx - bx, cy - by) / 2)
    d += ` L${bx - Math.sign(bx - ax) * before} ${by - Math.sign(by - ay) * before} Q${bx} ${by} ${bx + Math.sign(cx - bx) * after} ${by + Math.sign(cy - by) * after}`
  }
  return `${d} L${points[points.length - 1].join(" ")}`
}

function Wire({ points, colour = BLACK, high = false }: { points: Point[]; colour?: string; high?: boolean }) {
  const [x, y] = points[points.length - 1]
  return (
    <g>
      <path d={path(points)} fill="none" stroke={colour} strokeWidth="6" strokeLinecap="round" />
      {high && <circle cx={x} cy={y} r="6.5" fill="#fff" stroke="#14161a" strokeWidth="2.5" />}
    </g>
  )
}

function Resistor({ href, x, y, down = false }: { href: string; x: number; y: number; down?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${down ? " rotate(90)" : ""}`}>
      <Picture href={href} x={-1} y={-7.1} w={59.13} h={11.34} />
    </g>
  )
}

const BOARD_PICTURE = (() => {
  const columns = Array.from({ length: 63 }, (_, i) => colX(i + 1))
  const railColumns = columns.filter((_, i) => i % 6 !== 5)
  const { minus, plus } = TOP_RAIL
  const low = LOW_RAIL
  const holes = (xs: number[], ys: number[]) => ys.map((y) => xs.map((x) => `M${x - 2.5} ${y - 2.5}h5v5h-5z`).join("")).join("")
  const words = (list: { x: number; y: number; t: string }[], fill: string, size: number) =>
    `<g fill="${fill}" font-size="${size}" font-family="Arial, sans-serif" text-anchor="middle">${list.map((w) => `<text x="${w.x}" y="${w.y}">${w.t}</text>`).join("")}</g>`
  const letters = [..."abcdefghij"].flatMap((t) => [112, 880].map((x) => ({ x, y: rowY(t) + 3, t })))
  const numbers = columns.flatMap((x, i) => (i === 0 || i % 5 === 4 ? [294.5, 446.5].map((y) => ({ x, y, t: String(i + 1) })) : []))
  const signs = (ys: number[], t: string) => ys.flatMap((y) => [112, 880].map((x) => ({ x, y: y + 4, t })))
  const line = (y: number, colour: string) => `<path d="M120 ${y}h752" stroke="${colour}" stroke-width="1.6"/>`
  return picture(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BOARD.x} ${BOARD.y} ${BOARD.w} ${BOARD.h}">` +
      `<rect x="${BOARD.x}" y="${BOARD.y}" width="${BOARD.w}" height="${BOARD.h}" rx="5" fill="#eceded"/>` +
      `<rect x="${BOARD.x + 0.5}" y="${BOARD.y + 0.5}" width="${BOARD.w - 1}" height="${BOARD.h - 1}" rx="5" fill="none" stroke="#bcbfc3"/>` +
      `<path d="M${BOARD.x} 286.5h${BOARD.w}M${BOARD.x} 449.5h${BOARD.w}" stroke="#cfd2d5" stroke-width="2"/>` +
      `<rect x="${BOARD.x}" y="361" width="${BOARD.w}" height="14" fill="#d3d6d9"/>` +
      line(258, "#22252b") + line(284, "#e0352b") + line(452, "#22252b") + line(477, "#e0352b") +
      `<path d="${holes(railColumns, [minus, plus, low.minus, low.plus])}${holes(columns, [..."abcdefghij"].map(rowY))}" fill="#3f4349"/>` +
      words(letters, "#6b7078", 9) + words(numbers, "#6b7078", 7) + words(signs([minus, low.minus], "-"), "#22252b", 12) + words(signs([plus, low.plus], "+"), "#e0352b", 12) +
      "</svg>",
  )
})()

function Board({ topPlus }: { topPlus: boolean }) {
  return (
    <g>
      <image href={BOARD_PICTURE} x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} />
      <Wire points={[[868, LOW_RAIL.minus], [902, LOW_RAIL.minus], [902, TOP_RAIL.minus], [868, TOP_RAIL.minus]]} />
      {topPlus && <Wire colour={RED} points={[[868, LOW_RAIL.plus], [914, LOW_RAIL.plus], [914, 240], [892, 240], [892, TOP_RAIL.plus], [868, TOP_RAIL.plus]]} />}
    </g>
  )
}

const Terminals = ({ at, y }: { at: number[]; y: number }) => (
  <g>
    {at.map((x) => (
      <g key={x}>
        <rect x={x - 8} y={y - 9} width="16" height="18" rx="2" fill="#2f7fd6" stroke="#1b4f8a" />
        <circle cx={x} cy={y} r="5" fill="#d5d8dc" stroke="#6b7078" />
        <path d={`M${x - 3.500} ${y}h7`} stroke="#6b7078" strokeWidth="1.5" />
      </g>
    ))}
  </g>
)

function Motor({ x, y, state }: { x: number; y: number; state: string }) {
  const turning = state !== "Stopped"
  return (
    <g>
      <rect x={x - 26} y={y + 26} width="52" height="14" rx="3" fill="#3b3f46" />
      <circle cx={x} cy={y} r="35" fill="#aeb4bc" stroke="#5b616a" strokeWidth="2.5" />
      <circle cx={x} cy={y} r="27" fill="#d3d7dc" stroke="#8a9099" />
      <circle cx={x} cy={y} r="10" fill="#e9c46a" stroke="#8a6d1f" strokeWidth="2" />
      <path d={`M${x} ${y - 9}v9`} stroke="#5b4510" strokeWidth="3" />
      {turning && (
        <g transform={state === "Down" ? `translate(${2 * x} 0) scale(-1 1)` : undefined} stroke="#14161a" strokeWidth="3.500" fill="none" strokeLinecap="round">
          <path d={`M${x - 15} ${y + 11}a19 19 0 1 1 26 5`} />
          <path d={`M${x + 20} ${y + 9}l-9.500 7.500 11.500 3`} strokeLinejoin="round" />
        </g>
      )}
    </g>
  )
}

const Label = ({ x, y, children, anchor = "middle" }: { x: number; y: number; children: string; anchor?: "start" | "middle" }) => <text x={x} y={y} textAnchor={anchor} fontWeight="600">{children}</text>

function OnBench({ part, high }: { part: Part; high: (pin: number) => boolean }) {
  const pin = part.pins[0]
  const col = part.at[pin]
  const x = colX(col)
  const on = high(pin)
  switch (part.kind) {
    case "led": {
      const colour = part.colour ?? "red"
      return (
        <g>
          <Wire points={[[x - PITCH, rowY("e")], [x - 2 * PITCH, rowY("e")], [x - 2 * PITCH, TOP_RAIL.minus]]} />
          <Resistor href={PICTURES.r220} x={x} y={rowY("e")} down />
          <Picture href={light(on ? art.ledOn : art.led, colour)} x={x - 25 * SCALE} y={rowY("d") - 42 * SCALE} w={40} h={50} />
          <Label x={x - 6} y={242}>{part.name.at(-1)!.replace("level ", "Light ")}</Label>
        </g>
      )
    }
    case "buzzer":
      return (
        <g>
          <Picture href={PICTURES.buzzer} x={x - 37 * SCALE} y={rowY("f") - 75.6 * SCALE} w={64.25} h={75.6} />
          <Wire points={[[x - PITCH, rowY("j")], [x - PITCH, LOW_RAIL.minus]]} />
          {on && <path d={`M${x - 57} 306a56 56 0 0 0 0 56 M${x + 45} 306a56 56 0 0 1 0 56`} fill="none" stroke="#14161a" strokeWidth="4" strokeLinecap="round" />}
          <Label x={x + 2} y={242}>{part.name[0]}</Label>
        </g>
      )
    case "button":
    case "startButton": {
      const start = part.kind === "startButton"
      const pressed = start ? on : !on
      const middle = (rowY("b") + rowY("g")) / 2
      return (
        <g>
          <g transform={`translate(${x + PITCH} ${middle}) rotate(90)`}>
            <Picture href={pressed ? PICTURES.buttonPressed : PICTURES.button} x={-33.64 * SCALE} y={-22.68 * SCALE} w={67.28} h={45.35} />
          </g>
          {pressed && <circle cx={x + PITCH} cy={middle} r="23" fill="none" stroke="#14161a" strokeWidth="4" />}
          <Wire colour={start ? RED : BLACK} points={[[x + 2 * PITCH, rowY("j")], [x + 2 * PITCH, start ? LOW_RAIL.plus : LOW_RAIL.minus]]} />
          {start && <Resistor href={PICTURES.r1k} x={x - 6 * PITCH} y={rowY("h")} />}
          <Label x={x + PITCH} y={242}>{start ? part.name[0] : part.name[1]!.replace("level", "Call")}</Label>
        </g>
      )
    }
    case "driver": {
      const [down, up, speed] = part.pins.map((p) => colX(part.at[p]))
      return (
        <g>
          <Wire colour={RED} points={[[126, 44], [138, 44], [138, 215], [156, 215], [156, 192]]} />
          <Wire points={[[122, 62], [128, 62], [128, 226], [176, 226], [176, 192]]} />
          <Wire points={[[176, 220], [176, TOP_RAIL.minus]]} />
          <Wire colour={RED} points={[[314, 108], [340, 108], [340, 22], [722, 22], [722, 92], [770, 92]]} />
          <Wire points={[[314, 128], [352, 128], [352, 36], [708, 36], [708, 110], [770, 110]]} />
          {part.pins.map((p, i) => <Wire key={p} colour={wireColour(p)} high={high(p)} points={[[[down, up, speed][i], rowY("f")], [[down, up, speed][i], 194]]} />)}
          <Resistor href={PICTURES.r10k} x={speed} y={rowY("h")} />
          <Wire points={[[speed + 6 * PITCH, rowY("j")], [speed + 6 * PITCH, LOW_RAIL.minus]]} />

          <rect x="12" y="26" width="114" height="54" rx="6" fill="#26282d" stroke="#111" />
          <rect x="12" y="26" width="26" height="54" rx="6" fill="#c98a3a" />
          <text x="50" y="59" fontWeight="700" style={{ fill: "#fff" }}>Battery</text>

          <rect x="146" y="70" width="174" height="134" rx="5" fill="#b3261e" stroke="#6f1611" strokeWidth="1.5" />
          {[[154, 78], [312, 78]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="4" fill="#f5f4ef" stroke="#6f1611" />)}
          <rect x="186" y="78" width="96" height="44" rx="2" fill="#17181b" />
          <path d="M194 78v44 M204 78v44 M214 78v44 M224 78v44 M234 78v44 M244 78v44 M254 78v44 M264 78v44 M274 78v44" stroke="#4a4d54" strokeWidth="3" />
          <rect x="206" y="122" width="56" height="14" fill="#26282d" />
          <Terminals at={[306]} y={108} />
          <Terminals at={[306]} y={128} />
          <Terminals at={[160]} y={108} />
          <Terminals at={[160]} y={128} />
          <Terminals at={[156, 176, 196]} y={192} />
          <rect x="226" y="184" width="74" height="15" rx="2" fill="#17181b" />
          {[232, 244, 256, 268, 280, 292].map((at) => <rect key={at} x={at - 2.5} y="189" width="5" height="5" fill="#e4c15a" />)}
          <text x="234" y="162" textAnchor="middle" fontWeight="700" style={{ fill: "#fff" }}>L298N</text>
          <Label x={234} y={60}>{part.name[0]}</Label>
          <Motor x={808} y={96} state={high(10) ? "Up" : high(11) ? "Down" : "Stopped"} />
          <Terminals at={[770]} y={90} />
          <Terminals at={[770]} y={110} />
          <Label x={808} y={48}>Motor</Label>
          <Label x={808} y={160}>{high(10) ? "Going up" : high(11) ? "Going down" : "Stopped"}</Label>
        </g>
      )
    }
    case "transistor": {
      const [collector, emitter] = [x - 2 * PITCH, x + 2 * PITCH]
      return (
        <g>
          <Wire colour={RED} points={[[148, 150], [148, TOP_RAIL.plus]]} />
          <Wire points={[[collector, 150], [collector, rowY("a")]]} colour="#7a4b1e" />
          <Wire points={[[emitter, rowY("a")], [emitter, TOP_RAIL.minus]]} />
          <Wire colour={RED} points={[[colX(1), rowY("a")], [colX(1), TOP_RAIL.plus]]} />
          <path d={`M${colX(1)} ${rowY("d")}H${collector}`} stroke="#9aa0a8" strokeWidth="3" />
          <rect x={colX(1) + 14} y={rowY("d") - 7} width="32" height="14" rx="3" fill="#1b1c20" />
          <rect x={colX(1) + 18} y={rowY("d") - 7} width="6" height="14" fill="#e6e8eb" />
          <Resistor href={PICTURES.r1k} x={x} y={rowY("d")} down />
          <Resistor href={PICTURES.r10k} x={x} y={rowY("i")} />
          <Wire points={[[x + 6 * PITCH, rowY("j")], [x + 6 * PITCH, LOW_RAIL.minus]]} />
          <path d={`M${x - 6} 316L${collector} ${rowY("c")} M${x} 316V${rowY("c")} M${x + 6} 316L${emitter} ${rowY("c")}`} stroke="#9aa0a8" strokeWidth="3" />
          <path d={`M${x - 15} 318v-12a15 15 0 0 1 30 0v12z`} fill="#26282d" stroke="#0d0e10" />
          <Motor x={166} y={96} state={on ? "On" : "Stopped"} />
          <Terminals at={[148, 184]} y={146} />
          <Label x={166} y={48}>Motor</Label>
          <Label x={216} y={102} anchor="start">{on ? "Turning" : "Stopped"}</Label>
          <Label x={x + 44} y={242} anchor="start">{part.name[0]}</Label>
        </g>
      )
    }
    default: {
      const beside = col < 5
      const middle = beside ? 58 : x + PITCH
      const signal = beside ? middle + PITCH : x
      const ground = beside ? middle - PITCH : x + 2 * PITCH
      const pushed = part.kind === "mushroom" || part.kind === "sensor" || part.opensWhenPushed ? on : !on
      return (
        <g>
          <Wire points={beside ? [[ground, 204], [ground, TOP_RAIL.minus], [colX(1), TOP_RAIL.minus]] : [[ground, 200], [ground, TOP_RAIL.minus]]} />
          <Wire colour={wireColour(pin)} high={on} points={beside ? [[signal, 204], [signal, 241], [x, 241], [x, rowY("f")]] : [[x, 200], [x, rowY("f")]]} />
          <path d={`M${middle - PITCH} 188v16 M${middle + PITCH} 188v16`} stroke="#b08d3c" strokeWidth="5" />
          {part.kind === "mushroom" ? (
            <g>
              <rect x={middle - 27} y="138" width="54" height="54" rx="5" fill="#f2c200" stroke="#7a6200" strokeWidth="1.5" />
              <circle cx={middle} cy="165" r="22" fill={pushed ? "#7f1710" : "#a51d14"} />
              <circle cx={middle} cy={pushed ? 165 : 162} r={pushed ? 17 : 21} fill="#e02b20" stroke="#7f1710" strokeWidth="1.5" />
              {pushed && <circle cx={middle} cy="165" r="25" fill="none" stroke="#14161a" strokeWidth="3.500" />}
            </g>
          ) : part.kind === "sensor" ? (
            <g>
              <rect x={middle - 29} y="138" width="58" height="54" rx="4" fill="#1f4fa3" stroke="#12305f" strokeWidth="1.5" />
              <rect x={middle - 14} y="154" width="28" height="20" rx="1" fill="#17181b" />
              <path d={`M${middle - 9} 151v26 M${middle - 3} 151v26 M${middle + 3} 151v26 M${middle + 9} 151v26`} stroke="#c9ccd1" strokeWidth="2" strokeDasharray="4 18" />
              <circle cx={middle + 21} cy="146" r="4.500" fill={pushed ? "#ff4d3d" : "#5f6670"} stroke="#fff" />
              {pushed && <circle cx={middle + 21} cy="146" r="9" fill="none" stroke="#14161a" strokeWidth="3" />}
            </g>
          ) : (
            <g>
              <g transform={pushed ? undefined : `rotate(-20 ${middle - 20} 157)`}>
                <path d={`M${middle - 20} 155h40`} stroke="#8d949d" strokeWidth="4" strokeLinecap="round" />
                <circle cx={middle + 21} cy="150" r="6.500" fill="#e7e9ec" stroke="#5b616a" strokeWidth="2" />
              </g>
              <rect x={middle - 26} y="160" width="52" height="30" rx="3" fill="#26282d" stroke="#0d0e10" />
              <rect x={middle + 2} y="155" width="8" height="6" fill="#d92d20" />
              <circle cx={middle - 17} cy="181" r="4" fill="#eceff2" />
              <circle cx={middle + 17} cy="181" r="4" fill="#eceff2" />
            </g>
          )}
          {part.name.map((line, i) => <Label key={line} x={middle} y={part.name.length === 1 ? 126 : 108 + i * 18}>{line}</Label>)}
        </g>
      )
    }
  }
}

function dots(text: string, row: number): string {
  let d = ""
  for (let i = 0; i < Math.min(text.length, 16); i++) {
    const code = text.charCodeAt(i) - 32
    if (code < 1 || code > 94) continue
    for (let y = 0; y < 8; y++) {
      const line = parseInt(art.font.slice((code * 8 + y) * 2, (code * 8 + y) * 2 + 2), 16)
      for (let x = 0; x < 5; x++) if (line & (1 << x)) d += `M${(12.45 + i * 3.55 + x * 0.6).toFixed(2)} ${(12.55 + row * 5.95 + y * 0.7).toFixed(2)}h.55v.65h-.55z`
    }
  }
  return d
}

function Press({ part, high, onPart }: { part: Part; high: boolean; onPart: OnPart }) {
  const pin = part.pins[0]
  const x = colX(part.at[pin])
  if (part.kind === "button" || part.kind === "startButton") {
    const up = () => onPart(pin, false, high)
    return (
      <rect
        className={styles.press} x={x + PITCH - 30} y={326} width="60" height="60" rx="8"
        onPointerDown={(e) => {
          if (e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          onPart(pin, true, high)
        }}
        onPointerUp={up} onPointerCancel={up} onContextMenu={(e) => e.preventDefault()}
      />
    )
  }
  const middle = part.at[pin] < 5 ? 58 : x + PITCH
  return <rect className={styles.press} x={middle - 30} y="134" width="60" height="62" rx="8" onClick={() => onPart(pin, true, high)} />
}

const DISPLAY_PINS = [4, 6, 11, 12, 13, 14]
const LCD_PIN_Y = LCD.y + 15

const GRID = Array.from({ length: Math.floor(WIDTH / 24) }, (_, i) => `M${(i + 1) * 24 - 8} 0V${HEIGHT}`).join("") + Array.from({ length: Math.floor(HEIGHT / 24) }, (_, i) => `M0 ${(i + 1) * 24 - 8}H${WIDTH}`).join("")

function DisplayWires() {
  return (
    <g>
      <Wire points={[[868, LOW_RAIL.minus], [894, LOW_RAIL.minus], [894, 656], [lcdX(1), 656], [lcdX(1), LCD_PIN_Y]]} />
      <Wire colour={RED} points={[[868, LOW_RAIL.plus], [880, LOW_RAIL.plus], [880, 644], [lcdX(2), 644], [lcdX(2), LCD_PIN_Y]]} />
      {[3, 5, 16].map((pin) => <Wire key={pin} points={[[lcdX(pin), 656], [lcdX(pin), LCD_PIN_Y]]} />)}
      <Wire colour={RED} points={[[lcdX(15), 644], [lcdX(15), LCD_PIN_Y]]} />
      {DISPLAY_PINS.map((pin, n) => {
        const x = analogueX(n)
        const up = 456 + (5 - n) * 9
        const low = 858 + (5 - n) * 9
        const lane = 588 + (5 - n) * 9
        return <Wire key={pin} colour={wireColour(n)} points={[[x, UNO.y + 191.5 * SCALE], [x, low], [up, low], [up, lane], [lcdX(pin), lane], [lcdX(pin), LCD_PIN_Y]]} />
      })}
    </g>
  )
}

function Drawing({ circuit, levels, top, bottom, onPart }: { circuit: Circuit; levels: string; top: string; bottom: string; onPart: OnPart }) {
  const wires = useMemo(() => layOut(circuit), [circuit])
  const letters = useMemo(() => dots(top, 0) + dots(bottom, 1), [top, bottom])
  const high = (pin: number) => levels[pin] === "1"
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="An Arduino Uno wired to a breadboard with every part of the machine and to a 16x2 display. The list below names each wire and its level">
      <path d={GRID} stroke="#dfe8f1" strokeWidth="1" />
      <Picture href={PICTURES.uno} x={UNO.x} y={UNO.y} w={274.3} h={201.6} />
      <Picture href={PICTURES.lcd} x={LCD.x} y={LCD.y} w={302.4} h={136.1} />
      <path d={letters} transform={`translate(${LCD.x} ${LCD.y}) scale(${(96 / 25.4) * SCALE})`} fill="#0f1a05" />
      <Board topPlus={circuit.parts.some((p) => p.kind === "transistor")} />
      {circuit.parts.map((part) => <OnBench key={part.pins[0]} part={part} high={high} />)}
      <Wire colour={RED} points={[[UNO.x + 160 * SCALE, UNO.y + 191.5 * SCALE], [UNO.x + 160 * SCALE, 866], [82, 866], [82, LOW_RAIL.plus], [colX(1), LOW_RAIL.plus]]} />
      <DisplayWires />
      {wires.map((w) => (
        <Wire
          key={w.pin}
          colour={w.pin === "ground" ? BLACK : wireColour(w.pin)}
          high={w.pin !== "ground" && high(w.pin)}
          points={[[w.from, HEADER_Y], [w.from, w.lane], [w.to, w.lane], [w.to, w.end]]}
        />
      ))}
      {circuit.parts.filter((p) => p.pressable).map((part) => <Press key={part.pins[0]} part={part} high={high(part.pins[0])} onPart={onPart} />)}
    </svg>
  )
}

export const Wiring = memo(function Wiring({ circuit, levels, power, top, bottom, onPart, children }: { circuit: Circuit; levels: string; power: number; top: string; bottom: string; onPart: OnPart; children: ReactNode }) {
  return (
    <div className={styles.wiring}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base font-semibold">The circuit</p>
        {children}
      </div>
      <p className="text-base text-foreground/80">
        Press the buttons, the doors and the stop on the drawing itself. A white dot at the end of a wire means it is high, at 5 volts. The levels come from the running chip.
      </p>
      <div className={styles.bench} role="region" aria-label="Drawing of the wiring, scrolls sideways on a small screen" tabIndex={0}>
        <Drawing circuit={circuit} levels={levels} top={top} bottom={bottom} onPart={onPart} />
      </div>
      <ul className={styles.pins} aria-label="Every pin and its level">
        {circuit.parts.flatMap((part) =>
          part.pins.map((pin) => (
            <li key={pin}>
              <span className="tabular-nums text-muted-foreground">Pin {pin}</span>
              <span>
                <span className="font-medium">{pinName(part, pin)}</span>
                <span className="block text-foreground/80">{pinState(part, pin, levels[pin] === "1", power)}</span>
              </span>
            </li>
          )),
        )}
        <li>
          <span className="text-muted-foreground">A0 to A5</span>
          <span>
            <span className="font-medium">Display</span>
            <span className="block text-foreground/80">RS, E and D4 to D7</span>
          </span>
        </li>
      </ul>
    </div>
  )
})
