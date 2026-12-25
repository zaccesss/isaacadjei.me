"use client"

import { useCallback, useId } from "react"
import type { MillSwitch, MillView } from "@/lib/simulation/mill"
import { MILL_CIRCUIT } from "@/lib/simulation/circuits"
import { millNextStep } from "@/lib/simulation/next-step"
import { Control, Controls, Frame, HoldButton, Lamp, useStill } from "./Parts"
import { useMachine } from "./useMachine"
import type { OnPart } from "./Wiring"
import styles from "./simulation.module.css"

const AT_REST: MillView = {
  top: "",
  bottom: "",
  buzzer: false,
  motor: false,
  notes: [],
  levels: MILL_CIRCUIT.rest,
  lamps: { red: false, yellow: false, green: false },
  cut: 0,
  turned: 0,
  on: { door: false, stop: false, tool: false },
}

const INK = "hsl(var(--foreground))"
const PAPER = "hsl(var(--background))"
const LAMPS = [
  { key: "red", word: "Red", colour: "#d92d20", x: 40 },
  { key: "yellow", word: "Yellow", colour: "#d99a00", x: 122 },
  { key: "green", word: "Green", colour: "#1f9d55", x: 218 },
] as const
const FROM = 76
const TO = 224

function Scene({ view }: { view: MillView }) {
  const still = useStill()
  const clip = useId()
  const cut = still ? Math.round(view.cut * 10) / 10 : view.cut
  const x = FROM + cut * (TO - FROM)
  const lowered = view.motor || (view.cut > 0 && view.cut < 1)
  const twist = still ? 0 : (view.turned / 9) % 14
  const lit = LAMPS.filter((l) => view.lamps[l.key]).map((l) => l.word.toLowerCase())
  const said = [
    lit.length ? `The ${lit.join(" and ")} lamp is on.` : "All lamps are off.",
    `The door is ${view.on.door ? "open" : "shut"}.`,
    view.motor ? "The cutter is turning." : "The cutter is still.",
    view.cut > 0 ? `The cut is ${Math.round(view.cut * 100)}% done.` : "The workpiece is uncut.",
    view.on.tool ? "The tool is jammed." : "",
  ]
  return (
    <svg viewBox="0 0 300 330" role="img" aria-label={said.filter(Boolean).join(" ")}>
      {LAMPS.map((l) => (
        <g key={l.key}>
          <Lamp x={l.x} y={28} on={view.lamps[l.key]} colour={l.colour} />
          <text x={l.x + 18} y="33" fontWeight={view.lamps[l.key] ? 700 : 400}>{l.word}</text>
        </g>
      ))}

      <rect x="12" y="60" width="276" height="244" fill="hsl(var(--muted))" stroke={INK} strokeWidth="3" />
      <line x1="30" y1="96" x2="270" y2="96" stroke={INK} strokeWidth="6" />
      <rect x="40" y="262" width="220" height="14" fill={INK} />
      <rect x="58" y="212" width="184" height="50" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      {cut > 0 && <path d={`M${FROM - 7} 212 v22 H${x + 7} v-22`} fill="hsl(var(--muted))" stroke={INK} strokeWidth="2.5" />}

      <g className={styles.head} style={{ transform: `translate(${x}px, ${lowered ? 0 : -34}px)` }}>
        <rect x="-26" y="122" width="52" height="52" rx="4" fill={PAPER} stroke={INK} strokeWidth="3" />
        <text x="0" y="153" textAnchor="middle" fontWeight="600">{view.motor ? "On" : "Off"}</text>
        <clipPath id={clip}>
          <rect x="-7" y="174" width="14" height="60" />
        </clipPath>
        <rect x="-7" y="174" width="14" height="60" fill={PAPER} stroke={INK} strokeWidth="2.5" />
        <g clipPath={`url(#${clip})`} stroke={INK} strokeWidth="2.5">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <line key={n} x1="-9" x2="9" y1={160 + n * 14 + twist} y2={172 + n * 14 + twist} />
          ))}
        </g>
        {view.on.tool && (
          <g>
            <path d="M14 196 l8 6 l-6 5 l9 7" fill="none" stroke={INK} strokeWidth="3" />
            <text x={cut > 0.5 ? -14 : 30} y="200" textAnchor={cut > 0.5 ? "end" : "start"} fontWeight="700">Jammed</text>
          </g>
        )}
      </g>

      {view.on.door ? (
        <g>
          <rect x="250" y="66" width="34" height="232" fill={PAPER} stroke={INK} strokeWidth="3" />
          <line x1="260" y1="164" x2="260" y2="200" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <rect x="18" y="66" width="264" height="232" fill={INK} fillOpacity="0.07" stroke={INK} strokeWidth="3" />
          <line x1="30" y1="164" x2="30" y2="200" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      <text x="150" y="323" textAnchor="middle" fontWeight="600">{view.on.door ? "Door open" : "Door shut"}</text>
    </svg>
  )
}

export default function MillSimulation({ caption }: { caption?: string }) {
  const { box, view: live, phase, pace, start, pause, act } = useMachine("mill")
  const view = live ?? AT_REST
  const flip = (which: MillSwitch) => act({ do: "turn", with: [which, !view.on[which]] })
  const onPart = useCallback<OnPart>((pin, down, high) => {
    if (pin === 9) return act({ do: down ? "startDown" : "startUp", with: [] })
    const which = ({ 6: "stop", 7: "door", 8: "tool" } as const)[pin]
    if (which) act({ do: "turn", with: [which, !high] })
  }, [act])

  return (
    <Frame
      box={box}
      name="Milling machine simulation"
      phase={phase}
      pace={pace}
      view={view}
      scene={<Scene view={view} />}
      next={live ? millNextStep(view) : "Press Start the simulation or any button. The machine wakes up with its door shut."}
      caption={caption}
      circuit={MILL_CIRCUIT}
      onPart={onPart}
      onStart={start}
      onPause={pause}
    >
      <Controls title="Use the machine">
        <Control onClick={() => flip("door")}>{view.on.door ? "Shut the door" : "Open the door"}</Control>
        <HoldButton
          onDown={() => act({ do: "startDown", with: [] })}
          onUp={() => act({ do: "startUp", with: [] })}
          onTap={() => act({ do: "startFor", with: [120] })}
        >
          Start the cut
        </HoldButton>
        <Control onClick={() => flip("stop")}>{view.on.stop ? "Release the stop" : "Emergency stop"}</Control>
      </Controls>
      <Controls title="Make something go wrong">
        <Control onClick={() => flip("tool")}>{view.on.tool ? "Free the tool" : "Jam the tool"}</Control>
        <Control onClick={() => act({ do: "hang", with: [] })}>Hang the program</Control>
        <Control onClick={() => act({ do: "cutPower", with: [] })}>Cut the power</Control>
      </Controls>
    </Frame>
  )
}
