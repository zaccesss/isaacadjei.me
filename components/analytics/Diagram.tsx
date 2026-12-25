"use client"

import { useEffect, useId, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { diagramMinWidth, diagramStart, runsDown } from "@/lib/ui/diagram-size"
import { cn } from "@/lib/utils"

const ROOMY = {
  flowchart: { nodeSpacing: 32, rankSpacing: 36, padding: 10, wrappingWidth: 200 },
  sequence: { wrap: true, width: 130, actorMargin: 24, messageMargin: 32 },
}

const PHONE = "(max-width: 639px)"

const SPARE = 6

const TO_THE_EDGES = "max-sm:-mx-4"

interface Props {
  code: string
  className?: string
  readable?: boolean | "phone"
  label?: string
}

export function Diagram({ code, className, readable = false, label }: Props) {
  const id = "mmd" + useId().replace(/[^a-zA-Z0-9]/g, "")
  const { resolvedTheme } = useTheme()
  const [{ svg, from }, setDrawn] = useState({ svg: "", from: code })
  const [error, setError] = useState("")
  const box = useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = useState(false)
  const drawings = useRef(0)

  useEffect(() => {
    const phone = window.matchMedia(PHONE)
    const turned = readable ? runsDown(code) : undefined
    const draw = async () => {
      drawings.current += 1
      const mine = drawings.current
      try {
        const mermaid = (await import("mermaid")).default
        mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: resolvedTheme === "dark" ? "dark" : "neutral", fontFamily: "inherit", ...(resolvedTheme === "dark" ? { themeVariables: { edgeLabelBackground: "hsl(0 0% 15%)", tertiaryTextColor: "hsl(0 0% 95%)", textColor: "hsl(0 0% 95%)" } } : {}), ...(readable === true ? ROOMY : {}) })
        let drawn = { svg: (await mermaid.render(`${id}n${mine}`, code)).svg, from: code }
        if (turned && phone.matches && diagramMinWidth(drawn.svg, code) > (box.current?.clientWidth ?? 0)) {
          const { svg } = await mermaid.render(`${id}n${mine}down`, turned)
          if (diagramMinWidth(svg, turned) < diagramMinWidth(drawn.svg, code)) drawn = { svg, from: turned }
        }
        if (mine === drawings.current) { setDrawn(drawn); setError("") }
      } catch (e) {
        if (mine === drawings.current) setError(e instanceof Error ? e.message : "The diagram could not be drawn")
      }
    }
    void draw()
    if (turned) phone.addEventListener("change", draw)
    return () => { drawings.current += 1; phone.removeEventListener("change", draw) }
  }, [code, id, resolvedTheme, readable])

  useEffect(() => {
    const el = box.current
    if (!readable || !el) return
    const watch = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth + SPARE))
    watch.observe(el)
    return () => watch.disconnect()
  }, [readable, svg])

  useEffect(() => {
    const el = box.current
    if (!readable || !el || runsDown(from)) return
    const edge = el.getBoundingClientRect()
    const shapes = (selector: string) => [...el.querySelectorAll(selector)].map((n) => {
      const r = n.getBoundingClientRect()
      const left = r.left - edge.left + el.scrollLeft
      return { left, right: left + r.width, top: r.top, bottom: r.bottom }
    })
    el.scrollLeft = diagramStart(shapes(".node"), shapes(".cluster"), shapes("g.edgeLabel"), el.clientWidth)
  }, [readable, svg, from])

  if (error) return <p className="text-xs text-destructive whitespace-pre-wrap">{error}</p>
  if (!svg) return <div ref={box} className={cn("h-32 rounded-md bg-muted/40 motion-safe:animate-pulse", readable && TO_THE_EDGES)} />
  if (readable) {
    return (
      <div className={className}>
        <div
          ref={box}
          {...(scrolls ? { role: "region", tabIndex: 0, "aria-label": label ?? "Diagram" } : {})}
          style={{ "--diagram-min": `${diagramMinWidth(svg, from)}px` } as React.CSSProperties}
          className={cn(
            TO_THE_EDGES,
            scrolls ? "overflow-x-auto" : "overflow-x-hidden",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&_svg]:mx-auto [&_svg]:max-w-full print:[&_svg]:min-w-0",
            readable === "phone" ? "max-sm:[&_svg]:min-w-(--diagram-min)" : "[&_svg]:min-w-(--diagram-min)",
          )}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        {scrolls && <p className="mt-2 text-sm text-muted-foreground print:hidden" aria-hidden="true">Scroll sideways to see the rest.</p>}
      </div>
    )
  }
  return <div className={`overflow-x-auto [&_svg]:mx-auto [&_svg]:max-w-full ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: svg }} />
}
