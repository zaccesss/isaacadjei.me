"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useRef, useState } from "react"
import HeadingLink from "@/components/shared/markdown/HeadingLink"
import { mediaSrc } from "@/lib/content/media"
import type { HardwareModel } from "@/data/projects"

const ModelCanvas = dynamic(() => import("./ModelCanvas"), {
  ssr: false,
  loading: () => <p className="text-sm text-muted-foreground" role="status">Loading the 3D viewer.</p>,
})

const KIND_LABEL = { board: "Boards", case: "Cases", scene: "In place" } as const

export default function HardwareModels({ models }: { models: HardwareModel[] }) {
  const [picked, setPicked] = useState(models[0].id)
  const [near, setNear] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const model = models.find((m) => m.id === picked) ?? models[0]

  const fromHash = useCallback(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!models.some((m) => m.id === id)) return
    setPicked(id)
    setNear(true)
    box.current?.scrollIntoView({ block: "start" })
  }, [models])
  useEffect(() => {
    const first = requestAnimationFrame(fromHash)
    window.addEventListener("hashchange", fromHash)
    return () => {
      cancelAnimationFrame(first)
      window.removeEventListener("hashchange", fromHash)
    }
  }, [fromHash])

  useEffect(() => {
    const el = box.current
    if (!el || near) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      setNear(true)
      io.disconnect()
    }, { rootMargin: "600px 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  const pick = (id: string) => {
    setPicked(id)
    window.history.replaceState(null, "", `#${id}`)
  }
  const kinds = (["board", "case", "scene"] as const).filter((k) => models.some((m) => m.kind === k))

  return (
    <div ref={box} className="scroll-mt-24 space-y-4">
      {models.length > 1 && (
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor={`${models[0].id}-picker`} className="text-sm font-semibold text-foreground">Model to show</label>
          <select
            id={`${models[0].id}-picker`}
            value={model.id}
            onChange={(e) => pick(e.target.value)}
            className="min-h-11 max-w-full rounded-md border border-border bg-background px-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {kinds.map((kind) => (
              <optgroup key={kind} label={KIND_LABEL[kind]}>
                {models.filter((m) => m.kind === kind).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      )}

      <div className="space-y-2">
        <h3 id={model.id} className="scroll-mt-24 text-xl font-semibold tracking-tight">
          <HeadingLink id={model.id}>{model.name}</HeadingLink>
        </h3>
        <p className="max-w-[68ch] leading-relaxed text-foreground/90">{model.description}</p>
      </div>

      {near ? (
        <ModelCanvas src={mediaSrc(model.src)} name={model.name} dimensions={model.kind === "board"} />
      ) : model.still ? (
        // eslint-disable-next-line @next/next/no-img-element -- served from the site itself beside the model, at one fixed size
        <img src={mediaSrc(model.still, 1600)} alt={model.stillAlt ?? ""} width={1280} height={800} loading="lazy" className="h-auto w-full rounded-lg border border-border" />
      ) : (
        <div className="aspect-video w-full rounded-xl border border-border bg-card/30" aria-hidden="true" />
      )}

      <noscript>
        <ul className="space-y-6">
          {models.map((m) => (
            <li key={m.id} className="space-y-2">
              <p className="font-semibold">{m.name}</p>
              <p>{m.description}</p>
              {m.still && <img src={mediaSrc(m.still, 1600)} alt={m.stillAlt ?? ""} width={1280} height={800} className="h-auto w-full rounded-lg border border-border" />}
            </li>
          ))}
        </ul>
      </noscript>
    </div>
  )
}
