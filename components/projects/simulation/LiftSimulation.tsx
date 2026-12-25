"use client"

import { useCallback } from "react"
import type { LiftDoor, LiftSwitch, LiftView } from "@/lib/simulation/lift"
import { LIFT_CIRCUIT } from "@/lib/simulation/circuits"
import { liftNextStep } from "@/lib/simulation/next-step"
import { Control, Controls, Frame, HoldButton, Lamp, useStill } from "./Parts"
import { useMachine } from "./useMachine"
import type { OnPart } from "./Wiring"

const AT_REST: LiftView = {
  top: "",
  bottom: "",
  buzzer: false,
  motor: false,
  notes: [],
  levels: LIFT_CIRCUIT.rest,
  position: 0,
  direction: 0,
  power: 0,
  called: [false, false],
  atLevel: [true, false],
  on: { cabinDoor: false, landingDoor: false, stop: false, load: false, jam: false },
}

const INK = "hsl(var(--foreground))"
const PAPER = "hsl(var(--background))"
const BLUE = "hsl(var(--primary))"
const FLOOR = [380, 210]
const RISE = FLOOR[0] - FLOOR[1]
const CABIN = 104

function Door({ x, floor, open }: { x: number; floor: number; open: boolean }) {
  const height = CABIN - 6
  return (
    <g>
      {open && <line x1={x} y1={floor - height + 18} x2={x} y2={floor} stroke={INK} strokeWidth="2" strokeDasharray="4 5" />}
      <line x1={x} y1={floor - height} x2={x} y2={open ? floor - height + 16 : floor} stroke={INK} strokeWidth="7" />
    </g>
  )
}

function Scene({ view }: { view: LiftView }) {
  const still = useStill()
  const position = still ? Math.round(view.position * 10) / 10 : view.position
  const floor = FLOOR[0] - position * RISE
  const nearest = view.position < 0.5 ? 0 : 1
  const wheel = still ? 0 : view.position * 900
  const where = view.atLevel[0] ? "at level 0" : view.atLevel[1] ? "at level 1" : "between the levels"
  const going = view.direction === 0 ? "The motor is off" : `The motor drives it ${view.direction > 0 ? "up" : "down"}`
  const said = [
    `The cabin is ${where}.`,
    `${going}.`,
    `The cabin door is ${view.on.cabinDoor ? "open" : "shut"} and the landing door is ${view.on.landingDoor ? "open" : "shut"}.`,
    view.on.load ? "It is overloaded." : "",
    view.on.jam ? "The cabin is jammed." : "",
  ]
  return (
    <svg viewBox="0 0 304 400" role="img" aria-label={said.filter(Boolean).join(" ")}>
      <rect x="96" y="76" width="118" height="308" fill="hsl(var(--muted))" stroke={INK} strokeWidth="2" />
      {FLOOR.map((y, level) => (
        <g key={y}>
          <rect x="0" y={y} width="96" height="7" fill={INK} />
          <text x="4" y={y - 74} fontWeight="600">{`Level ${level}`}</text>
          <Lamp x={18} y={y - 44} on={view.called[level]} colour={BLUE} />
          {view.called[level] && <text x="38" y={y - 39}>Called</text>}
          <Door x={92} floor={y} open={view.on.landingDoor && nearest === level} />
          <line x1="214" y1={y - 40} x2={view.atLevel[level] ? 206 : 200} y2={y - (view.atLevel[level] ? 34 : 52)} stroke={INK} strokeWidth="3" />
          <Lamp x={231} y={y - 40} on={view.atLevel[level]} colour={BLUE} />
          <text x="248" y={y - 35}>Switch</text>
          {view.atLevel[level] && <text x="248" y={y - 17}>closed</text>}
        </g>
      ))}

      <line x1="155" y1="44" x2="155" y2={floor - CABIN} stroke={INK} strokeWidth="2.5" />
      <circle cx="155" cy="40" r="26" fill={PAPER} stroke={INK} strokeWidth="3" />
      <g transform={`rotate(${wheel} 155 40)`} stroke={INK} strokeWidth="2.5">
        <line x1="155" y1="18" x2="155" y2="62" />
        <line x1="133" y1="40" x2="177" y2="40" />
      </g>
      {view.direction !== 0 && (
        <g>
          <path d={view.direction > 0 ? "M200 20 l12 20 h-24 z" : "M200 60 l12 -20 h-24 z"} fill={BLUE} />
          <text x="220" y="36" fontWeight="600">{view.direction > 0 ? "Up" : "Down"}</text>
          <text x="220" y="55">{`${Math.round(view.power * 100)}%`}</text>
        </g>
      )}

      <g transform={`translate(0 ${floor})`}>
        <rect x="106" y={-CABIN} width="94" height={CABIN} fill={PAPER} stroke={INK} strokeWidth="3" />
        {(view.on.load ? [[118, -34], [156, -34], [137, -66]] : [[137, -34]]).map(([x, y]) => (
          <g key={`${x} ${y}`} fill="hsl(var(--muted))" stroke={INK} strokeWidth="2">
            <rect x={x} y={y} width="32" height="30" />
            <path d={`M${x} ${y} l32 30 m0 -30 l-32 30`} fill="none" />
          </g>
        ))}
        {view.on.jam && (
          <g>
            <path d="M200 -84 l14 10 l-14 10 z" fill={INK} />
            <text x="222" y="-69" fontWeight="600">Jammed</text>
          </g>
        )}
        <Door x={106} floor={0} open={view.on.cabinDoor} />
      </g>
    </svg>
  )
}

export default function LiftSimulation({ caption }: { caption?: string }) {
  const { box, view: live, phase, pace, start, pause, act } = useMachine("lift")
  const view = live ?? AT_REST
  const flip = (which: LiftSwitch) => act({ do: "turn", with: [which, !view.on[which]] })
  const onPart = useCallback<OnPart>((pin, down, high) => {
    if (pin === 2 || pin === 3) return act({ do: down ? "callDown" : "callUp", with: [pin === 3 ? 1 : 0] })
    const which = ({ 6: "cabinDoor", 7: "landingDoor", 8: "stop", 13: "load" } as const)[pin]
    if (which) act({ do: "turn", with: [which, !high] })
  }, [act])
  const call = (level: 0 | 1) => (
    <HoldButton
      onDown={() => act({ do: "callDown", with: [level] })}
      onUp={() => act({ do: "callUp", with: [level] })}
      onTap={() => act({ do: "callFor", with: [level, 120] })}
    >
      {`Call level ${level}`}
    </HoldButton>
  )
  const door = (which: LiftDoor, name: string) => <Control onClick={() => flip(which)}>{`${view.on[which] ? "Shut" : "Open"} ${name}`}</Control>
  const holdNeeded = view.bottom.startsWith("Hold call 0")

  return (
    <Frame
      box={box}
      name="Goods lift simulation"
      phase={phase}
      pace={pace}
      view={view}
      scene={<Scene view={view} />}
      next={live ? liftNextStep(view, view.on.jam) : "Press Start the simulation or any button. The lift wakes up at level 0."}
      nextButton={holdNeeded && <Control onClick={() => act({ do: "callFor", with: [0, 3600] })}>Hold it for me</Control>}
      caption={caption}
      circuit={LIFT_CIRCUIT}
      power={view.power}
      onPart={onPart}
      onStart={start}
      onPause={pause}
    >
      <Controls title="Use the lift">
        {call(1)}
        {call(0)}
        {door("cabinDoor", "cabin door")}
        {door("landingDoor", "landing door")}
        <Control onClick={() => flip("stop")}>{view.on.stop ? "Release the stop" : "Emergency stop"}</Control>
      </Controls>
      <Controls title="Make something go wrong">
        <Control onClick={() => flip("load")}>{view.on.load ? "Take the extra load off" : "Overload the cabin"}</Control>
        <Control onClick={() => flip("jam")}>{view.on.jam ? "Free the cabin" : "Jam the cabin"}</Control>
        <Control onClick={() => act({ do: "hang", with: [] })}>Hang the program</Control>
        <Control onClick={() => act({ do: "cutPower", with: [] })}>Cut the power</Control>
      </Controls>
    </Frame>
  )
}
