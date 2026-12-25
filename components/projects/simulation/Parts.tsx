"use client"

import { useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode, type RefObject } from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Note, RigView } from "@/lib/simulation/rig"
import type { Phase } from "./useMachine"
import type { Circuit } from "@/lib/simulation/circuits"
import { Wiring, type OnPart } from "./Wiring"
import { useBuzzer } from "./useBuzzer"
import styles from "./simulation.module.css"

const STILL = "(prefers-reduced-motion: reduce)"
const watchStill = (changed: () => void) => {
  const query = window.matchMedia(STILL)
  query.addEventListener("change", changed)
  return () => query.removeEventListener("change", changed)
}
export const useStill = () => useSyncExternalStore(watchStill, () => window.matchMedia(STILL).matches, () => false)

function Display({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div className={styles.display} role="img" aria-label={top || bottom ? `Display: ${top}. ${bottom}` : "The display is blank"}>
      {[top, bottom].map((line, row) => (
        <span key={row} className={styles.line} aria-hidden="true">
          {line.padEnd(16).slice(0, 16)}
        </span>
      ))}
    </div>
  )
}

export function Lamp({ x, y, on, colour }: { x: number; y: number; on: boolean; colour: string }) {
  return (
    <g>
      {on && <circle cx={x} cy={y} r="13" fill="none" stroke={colour} strokeWidth="2" />}
      <circle cx={x} cy={y} r="8" fill={on ? colour : "hsl(var(--background))"} stroke="hsl(var(--foreground))" strokeWidth="2" />
    </g>
  )
}

export function HoldButton({ onDown, onUp, onTap, held, children }: { onDown: () => void; onUp: () => void; onTap: () => void; held?: boolean; children: ReactNode }) {
  const down = useRef(false)
  const press = () => {
    if (down.current) return
    down.current = true
    onDown()
  }
  const lift = () => {
    if (!down.current) return
    down.current = false
    onUp()
  }
  const isPress = (e: KeyboardEvent) => e.key === "Enter" || e.key === " "
  return (
    <Button
      type="button"
      variant="outline"
      className={`${styles.control} ${styles.hold}`}
      data-held={held || undefined}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        press()
      }}
      onPointerUp={lift}
      onPointerCancel={lift}
      onLostPointerCapture={lift}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (!isPress(e)) return
        e.preventDefault()
        if (!e.repeat) press()
      }}
      onKeyUp={(e) => {
        if (!isPress(e)) return
        e.preventDefault()
        lift()
      }}
      onBlur={lift}
      onClick={(e) => {
        if (e.detail === 0) onTap()
      }}
    >
      {children}
    </Button>
  )
}

export function Control({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <Button type="button" variant="outline" className={styles.control} onClick={onClick}>
      {children}
    </Button>
  )
}

export function Controls({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title} className="space-y-2">
      <p className="text-sm font-semibold" aria-hidden="true">{title}</p>
      <div className={styles.controls}>{children}</div>
    </div>
  )
}

const clock = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`

function Notes({ notes }: { notes: Note[] }) {
  return (
    <div className={styles.notes}>
      <p className="text-sm font-semibold">Measured on the chip</p>
      {notes.length === 0 ? (
        <p className="text-base text-muted-foreground">Stop the motor on purpose and its time appears here.</p>
      ) : (
        <ol className="space-y-1 text-base">
          {notes.map((n) => (
            <li key={n.id} className="flex gap-3">
              <span className="shrink-0 tabular-nums text-muted-foreground">{clock(n.at)}</span>
              <span className="min-w-0">{n.text}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

const STATE: Record<Phase, string> = {
  off: "Not started",
  loading: "Loading the board",
  running: "Running",
  paused: "Paused",
  failed: "The simulation did not load. Check the connection and press Start the simulation again.",
}

export function Frame({
  box,
  name,
  phase,
  pace,
  view,
  scene,
  next,
  nextButton,
  caption,
  onStart,
  onPause,
  circuit,
  power = 0,
  onPart,
  children,
}: {
  circuit: Circuit
  power?: number
  onPart: OnPart
  box: RefObject<HTMLDivElement | null>
  name: string
  phase: Phase
  pace: number
  view: RigView
  scene: ReactNode
  next: string
  nextButton?: ReactNode
  caption?: string
  onStart: () => void
  onPause: () => void
  children: ReactNode
}) {
  const running = phase === "running"
  const buzzer = useBuzzer(view.buzzer && running)
  const toggle = (
    <Button type="button" onClick={running ? onPause : onStart} disabled={phase === "loading"} className="min-h-11 px-4">
      {running ? <Pause className="mr-2 h-4 w-4" aria-hidden="true" /> : <Play className="mr-2 h-4 w-4" aria-hidden="true" />}
      {running ? "Pause" : phase === "paused" ? "Carry on" : "Start the simulation"}
    </Button>
  )
  const said = `${view.top}. ${/\d/.test(view.bottom) ? "" : `${view.bottom}.`}`
  return (
    <figure>
      <div ref={box} role="group" aria-label={name} className={styles.frame}>
        <div className={styles.bar}>
          {toggle}
          <Button type="button" variant="outline" onClick={buzzer.toggle} className="min-h-11 px-4">
            {buzzer.on ? <Volume2 className="mr-2 h-4 w-4" aria-hidden="true" /> : <VolumeX className="mr-2 h-4 w-4" aria-hidden="true" />}
            {buzzer.on ? "Turn sound off" : "Turn sound on"}
          </Button>
          <p role="status" className="min-w-0 text-base text-foreground/80">
            {STATE[phase]}
            {running && pace < 0.9 && ` at ${Math.max(5, Math.round(pace * 20) * 5)}% of real speed on this device`}
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.scene}>{scene}</div>
          <div className="min-w-0 space-y-5">
            <div className="space-y-3">
              <Display top={view.top} bottom={view.bottom} />
              <dl className="flex flex-wrap gap-x-6 gap-y-1 text-base">
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Motor</dt>
                  <dd className={styles.word}>{view.motor ? "On" : "Off"}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Buzzer</dt>
                  <dd className={styles.word}>{view.buzzer ? "Sounding" : "Quiet"}</dd>
                </div>
              </dl>
              <div className={styles.next}>
                <p className="text-base">{next}</p>
                {nextButton}
              </div>
              <p role="status" className="sr-only">{running && view.top ? said : ""}</p>
            </div>
            {children}
          </div>
          <Notes notes={view.notes} />
        </div>
        <Wiring circuit={circuit} levels={view.levels} power={power} top={view.top} bottom={view.bottom} onPart={onPart}>
          {toggle}
        </Wiring>
        <noscript>
          <p className="mt-4 text-base">The simulation needs JavaScript. The rest of this page says what it shows.</p>
        </noscript>
      </div>
      {caption && <figcaption className="mt-3">{caption}</figcaption>}
    </figure>
  )
}
