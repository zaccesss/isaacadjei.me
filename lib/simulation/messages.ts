import type { LiftRig, LiftView } from "./lift"
import type { MillRig, MillView } from "./mill"

type Command<R> = { [K in keyof R]: R[K] extends (...args: infer A) => void ? { do: K; with: A } : never }[keyof R]

export type LiftCommand = Command<Pick<LiftRig, "callDown" | "callUp" | "callFor" | "turn" | "hang" | "cutPower">>
export type MillCommand = Command<Pick<MillRig, "startDown" | "startUp" | "startFor" | "turn" | "hang" | "cutPower">>
export type Machine = "lift" | "mill"
export type ViewOf<M extends Machine> = M extends "lift" ? LiftView : MillView
export type CommandFor<M extends Machine> = M extends "lift" ? LiftCommand : MillCommand

export type ToWorker = { start: Machine } | { run: boolean } | { command: LiftCommand | MillCommand }
export type FromWorker = { view: LiftView | MillView; pace: number } | { failed: string }
