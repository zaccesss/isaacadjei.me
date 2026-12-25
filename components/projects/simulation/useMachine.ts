"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { CommandFor, FromWorker, Machine, ToWorker, ViewOf } from "@/lib/simulation/messages"

export type Phase = "off" | "loading" | "running" | "paused" | "failed"

export function useMachine<M extends Machine>(machine: M) {
  const box = useRef<HTMLDivElement>(null)
  const worker = useRef<Worker | null>(null)
  const [view, setView] = useState<ViewOf<M> | null>(null)
  const [pace, setPace] = useState(1)
  const [phase, setPhase] = useState<Phase>("off")
  const [inSight, setInSight] = useState(true)

  const send = useCallback((message: ToWorker) => worker.current?.postMessage(message), [])

  const fail = useCallback(() => {
    worker.current?.terminate()
    worker.current = null
    setPhase("failed")
  }, [])

  const start = useCallback(() => {
    if (worker.current) {
      setPhase((p) => (p === "paused" ? "running" : p))
      return
    }
    setPhase("loading")
    try {
      const w = new Worker(new URL("../../../lib/simulation/worker.ts", import.meta.url), { type: "module" })
      worker.current = w
      w.onmessage = ({ data }: MessageEvent<FromWorker>) => {
        if (worker.current !== w) return
        if ("failed" in data) return fail()
        setView(data.view as ViewOf<M>)
        setPace(data.pace)
        setPhase((p) => (p === "loading" ? "running" : p))
      }
      w.onerror = fail
      send({ start: machine })
    } catch {
      fail()
    }
  }, [fail, machine, send])

  const act = useCallback(
    (command: CommandFor<M>) => {
      start()
      send({ command })
    },
    [send, start],
  )

  const pause = useCallback(() => setPhase("paused"), [])

  useEffect(() => {
    send({ run: phase === "running" && inSight })
  }, [phase, inSight, send])

  useEffect(() => {
    const el = box.current
    if (!el) return
    let near = true
    const look = () => setInSight(near && !document.hidden)
    const seen = new IntersectionObserver(([entry]) => {
      near = entry?.isIntersecting ?? true
      look()
    })
    seen.observe(el)
    document.addEventListener("visibilitychange", look)
    return () => {
      seen.disconnect()
      document.removeEventListener("visibilitychange", look)
      worker.current?.terminate()
      worker.current = null
    }
  }, [])

  return { box, view, phase, pace, start, pause, act }
}
