import type { FromWorker, LiftCommand, MillCommand, ToWorker } from "./messages"
import type { LiftRig } from "./lift"
import type { MillRig } from "./mill"

const FRAME_MS = 33
const BUDGET_MS = 40

let rig: LiftRig | MillRig | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let last = 0
let owed = 0
let pace = 1

const COMMANDS: ReadonlySet<string> = new Set<(LiftCommand | MillCommand)["do"]>([
  "callDown", "callUp", "callFor", "startDown", "startUp", "startFor", "turn", "hang", "cutPower",
])

function obey(command: LiftCommand | MillCommand) {
  const method = COMMANDS.has(command.do) ? rig?.[command.do as keyof typeof rig] : undefined
  if (typeof method === "function") (method as (...args: unknown[]) => void).apply(rig, command.with)
}

const say = (message: FromWorker) => self.postMessage(message)

function show() {
  if (rig) say({ view: rig.view(), pace })
}

function frame() {
  if (!rig) return
  const began = performance.now()
  const passed = Math.min(began - last, 250)
  last = began
  owed += passed
  let done = 0
  while (owed >= 1 && performance.now() - began < BUDGET_MS) {
    const step = Math.min(5, Math.floor(owed))
    rig.advance(step)
    owed -= step
    done += step
  }
  if (passed > 0) pace += (Math.min(1, done / passed) - pace) * 0.1
  owed = Math.min(owed, 5)
  show()
  timer = setTimeout(frame, Math.max(0, FRAME_MS - (performance.now() - began)))
}

function run(on: boolean) {
  clearTimeout(timer)
  timer = undefined
  if (!on || !rig) return
  last = performance.now()
  owed = 0
  frame()
}

async function start(machine: "lift" | "mill") {
  if (machine === "lift") {
    const [{ LiftRig }, { default: firmware }] = await Promise.all([import("./lift"), import("@/data/firmware/goods-lift-control.json")])
    rig = new LiftRig(firmware.hex)
  } else {
    const [{ MillRig }, { default: firmware }] = await Promise.all([import("./mill"), import("@/data/firmware/cnc-mill-control.json")])
    rig = new MillRig(firmware.hex)
  }
  show()
}

let queue: Promise<void> = Promise.resolve()

self.onmessage = ({ data }: MessageEvent<ToWorker>) => {
  queue = queue
    .then(async () => {
      if ("start" in data) await start(data.start)
      else if ("run" in data) run(data.run)
      else obey(data.command)
    })
    .catch((error: unknown) => say({ failed: String(error) }))
}
