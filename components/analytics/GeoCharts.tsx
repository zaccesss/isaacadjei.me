"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import ReactECharts from "./EChart"
import * as echarts from "echarts"
import { useTheme } from "next-themes"
import { useEChartsColours } from "./echarts-theme"

let loading: Promise<void> | null = null
function useWorldMap(): boolean {
  const [ready, setReady] = useState(() => !!echarts.getMap("world"))
  useEffect(() => {
    if (echarts.getMap("world")) return
    loading ??= fetch("/maps/world.json").then((r) => r.json()).then((geo) => { echarts.registerMap("world", geo) })
    let live = true
    loading.then(() => { if (live) setReady(true) }).catch(() => { loading = null })
    return () => { live = false }
  }, [])
  return ready
}

export function Choropleth({ data, height = 300, valueLabel = "" }: { data: { name: string; value: number }[]; height?: number; valueLabel?: string }) {
  const c = useEChartsColours()
  const touch = useMediaQuery("(pointer: coarse)")
  const phone = useMediaQuery("(max-width: 639px)")
  const box = { className: "h-52 sm:h-(--map-height)", style: { "--map-height": `${height}px` } as CSSProperties }
  const dark = useTheme().resolvedTheme === "dark"
  const land = dark ? c.border : c.muted
  const ready = useWorldMap()
  if (!ready) return <div {...box} className={`${box.className} rounded-md bg-muted/40`} />
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div {...box}>
      <ReactECharts
        style={{ height: "100%", width: "100%" }}
        opts={{ renderer: "svg" }}
        notMerge
        option={{
          tooltip: { backgroundColor: c.card, borderColor: c.border, textStyle: { color: c.foreground, fontSize: 13 }, formatter: (p: { name: string; value?: number }) => `${p.name}<br/>${(p.value ?? 0).toLocaleString("en-GB")} ${valueLabel}` },
          visualMap: { min: 0, max, orient: "horizontal", left: 8, bottom: 4, itemWidth: 12, itemHeight: 90, text: ["More", "Less"], textStyle: { color: c.mutedForeground, fontSize: 13 }, inRange: { color: [land, c.accent] } },
          series: [{ type: "map", map: "world", roam: !touch, ...(phone ? { left: 4, right: 4, top: 4 } : {}), data, emphasis: { label: { show: false }, itemStyle: { borderColor: c.foreground, borderWidth: 1.2 } }, itemStyle: { areaColor: land, borderColor: dark ? c.mutedForeground : c.border, borderWidth: 0.4 } }],
        }}
      />
    </div>
  )
}

export function FlowMap({ routes, height = 300 }: { routes: { from: { name: string; coord: [number, number] }; to: { name: string; coord: [number, number] }; value?: number }[]; height?: number }) {
  const c = useEChartsColours()
  const dark = useTheme().resolvedTheme === "dark"
  const ready = useWorldMap()
  if (!ready) return <div className="rounded-md bg-muted/40" style={{ height }} />
  const points = new Map<string, [number, number]>()
  for (const r of routes) { points.set(r.from.name, r.from.coord); points.set(r.to.name, r.to.coord) }
  return (
    <ReactECharts
      style={{ height, width: "100%" }}
      notMerge
      option={{
        tooltip: { backgroundColor: c.card, borderColor: c.border, textStyle: { color: c.foreground, fontSize: 13 } },
        geo: { map: "world", roam: true, itemStyle: { areaColor: dark ? c.border : c.muted, borderColor: dark ? c.mutedForeground : c.border, borderWidth: 0.4 }, emphasis: { itemStyle: { areaColor: dark ? c.border : c.muted } } },
        series: [
          { type: "lines", coordinateSystem: "geo", zlevel: 1, lineStyle: { color: c.accent, width: 1.2, opacity: 0.7, curveness: 0.25 }, data: routes.map((r) => ({ coords: [r.from.coord, r.to.coord], lineStyle: { width: 0.8 + Math.min(r.value ?? 1, 6) * 0.35 } })) },
          { type: "scatter", coordinateSystem: "geo", zlevel: 2, symbolSize: 7, itemStyle: { color: c.accent }, label: { show: true, formatter: "{b}", position: "right", color: c.foreground, fontSize: 13 }, labelLayout: { hideOverlap: true }, data: [...points.entries()].map(([name, coord]) => ({ name, value: coord })) },
        ],
      }}
    />
  )
}
