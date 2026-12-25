"use client"

import { useMemo, useState } from "react"
import { useElementWidth } from "@/hooks/useElementWidth"
import ReactECharts from "./EChart"
import { useChartSeries, useEChartsColours, type EChartsColours } from "./echarts-theme"
import type { TreeNode } from "./BarList"
import { DEFAULT_CHART_COLOURS, SeriesLegend } from "./charts"
import { RING, RING_LINE, ringGroups, ringSlices } from "./ring-names"
import { pageFont, textWidth } from "@/lib/ui/text-width"

export type { TreeNode }

function tooltip(c: EChartsColours) {
  return { backgroundColor: c.card, borderColor: c.border, textStyle: { color: c.foreground, fontSize: 13 } }
}
function axis(c: EChartsColours, name?: string, extra: Record<string, unknown> = {}) {
  return {
    type: "value" as const,
    name,
    nameTextStyle: { color: c.mutedForeground, fontSize: 13 },
    axisLabel: { color: c.mutedForeground, fontSize: 13 },
    axisLine: { lineStyle: { color: c.border } },
    splitNumber: 4,
    splitLine: { lineStyle: { color: c.border } },
    ...extra,
  }
}
const UNDER = { nameLocation: "middle", nameGap: 28 }

function Chart({ option, height }: { option: Record<string, unknown>; height: number }) {
  return <ReactECharts option={option} style={{ height, width: "100%" }} opts={{ renderer: "svg" }} notMerge />
}

export function Candlestick({ data, height = 240 }: { data: { name: string; open: number; close: number; low: number; high: number }[]; height?: number }) {
  const c = useEChartsColours()
  const series = useChartSeries()
  return (
    <Chart
      height={height}
      option={{
        tooltip: { trigger: "axis", ...tooltip(c) },
        grid: { left: 44, right: 12, top: 12, bottom: 28 },
        xAxis: { type: "category", data: data.map((d) => d.name), axisLabel: { color: c.mutedForeground, fontSize: 13 }, axisLine: { lineStyle: { color: c.border } } },
        yAxis: axis(c, undefined, { scale: true }),
        series: [{ type: "candlestick", data: data.map((d) => [d.open, d.close, d.low, d.high]), itemStyle: { color: c.card, color0: series[3], borderColor: series[1], borderColor0: series[3] } }],
      }}
    />
  )
}

export function ParallelCoordinates({ dimensions, rows, height = 260 }: { dimensions: string[]; rows: number[][]; height?: number }) {
  const c = useEChartsColours()
  return (
    <Chart
      height={height}
      option={{
        tooltip: tooltip(c),
        parallelAxis: dimensions.map((name, dim) => ({ dim, name, nameTextStyle: { color: c.mutedForeground, fontSize: 13 }, axisLabel: { color: c.mutedForeground, fontSize: 13 }, axisLine: { lineStyle: { color: c.border } } })),
        parallel: { left: 40, right: 40, top: 36, bottom: 16 },
        series: [{ type: "parallel", lineStyle: { width: 1.5, opacity: 0.55, color: c.accent }, data: rows }],
      }}
    />
  )
}

const plain = (v: number) => v.toLocaleString("en-GB", { maximumFractionDigits: 1 })
const percent = (share: number) => `${share * 100}%`

export function Sunburst({ data, height = 300, valueFormatter = plain }: { data: TreeNode[]; height?: number; valueFormatter?: (value: number) => string }) {
  const c = useEChartsColours()
  const series = useChartSeries()
  const [measure, width] = useElementWidth<HTMLDivElement>()
  const [only, setOnly] = useState<string | null>(null)
  const events = useMemo(() => ({
    click: (p: { treePathInfo?: { name: string }[] }) => {
      const group = p.treePathInfo?.[1]?.name
      setOnly((now) => (now === null && group ? group : null))
    },
  }), [])

  const groups = ringGroups(data)
  const alone = groups.filter((g) => g.name === only)
  const { slices, unnamed } = ringSlices(alone.length ? alone : groups, series, Math.min(width || height, height) / 2, textWidth)
  const nothing = valueFormatter(0)
  return (
    <div>
      <div ref={measure}>
        <ReactECharts
          style={{ height, width: "100%" }}
          opts={{ renderer: "svg" }}
          notMerge
          onEvents={events}
          option={{
            tooltip: { ...tooltip(c), valueFormatter: (v: unknown) => valueFormatter(Number(v)) },
            series: [{
              type: "sunburst",
              data: slices,
              sort: null,
              nodeClick: false,
              levels: [{}, { r0: percent(RING.hole), r: percent(RING.meet) }, { r0: percent(RING.meet), r: percent(RING.rim) }],
              label: { color: c.card, fontSize: 13, lineHeight: RING_LINE, fontFamily: pageFont() },
              itemStyle: { borderColor: c.card, borderWidth: 2 },
            }],
          }}
        />
      </div>
      {alone.length > 0
        ? <p className="mt-2 text-sm text-muted-foreground">Only {only} is shown. Press the ring to bring back the rest.</p>
        : unnamed && <p className="mt-2 text-sm text-muted-foreground max-sm:hidden">Point at a slice for its name. Press it to see its group on its own.</p>}
      <ul className="mt-3 space-y-2 text-sm sm:hidden">
        {groups.map((g) => {
          const parts = g.parts.filter((p) => valueFormatter(p.value) !== nothing)
          return (
            <li key={g.name} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-2">
              <span aria-hidden className="h-3 w-3 rounded-sm" style={{ background: DEFAULT_CHART_COLOURS[g.place % DEFAULT_CHART_COLOURS.length] }} />
              <span className="font-medium">{g.name}</span>
              <span className="font-medium tabular-nums">{valueFormatter(g.value)}</span>
              {parts.length > 0 && !(parts.length === 1 && parts[0].name === g.name) && (
                <span className="col-span-2 col-start-2 text-muted-foreground">{parts.map((p) => `${p.name} (${valueFormatter(p.value)})`).join(", ")}</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const leafNames = (n: TreeNode): string[] => (n.children?.length ? n.children.flatMap(leafNames) : [n.name])

export function TreeChart({ data, height = 300 }: { data: TreeNode; height?: number }) {
  const c = useEChartsColours()
  return (
    <Chart
      height={height}
      option={{
        tooltip: tooltip(c),
        series: [{
          type: "tree", data: [{ ...data, label: { position: "left", verticalAlign: "middle", align: "right" } }], top: 20, bottom: 12, symbolSize: 8, initialTreeDepth: 3,
          left: Math.ceil(textWidth(data.name)) + 12, right: Math.ceil(Math.max(...leafNames(data).map((n) => textWidth(n)))) + 12,
          lineStyle: { color: c.mutedForeground, width: 1.2 }, itemStyle: { color: c.accent, borderColor: c.accent },
          label: { position: "top", distance: 6, color: c.foreground, fontSize: 13 },
          leaves: { label: { position: "right", verticalAlign: "middle", align: "left" } },
        }],
      }}
    />
  )
}

export function NetworkGraph({ nodes, links, height = 300 }: { nodes: { id: string; group?: number; size?: number }[]; links: { source: string; target: string }[]; height?: number }) {
  const c = useEChartsColours()
  const series = useChartSeries()
  return (
    <Chart
      height={height}
      option={{
        tooltip: tooltip(c),
        color: series,
        series: [{
          type: "graph", layout: "force", roam: true, draggable: true, force: { repulsion: 180, edgeLength: 60 },
          label: { show: true, color: c.foreground, fontSize: 13, position: "right" },
          lineStyle: { color: c.mutedForeground, width: 1.2, opacity: 0.7 },
          categories: [...new Set(nodes.map((n) => n.group ?? 0))].map((g) => ({ name: String(g) })),
          data: nodes.map((n) => ({ id: n.id, name: n.id, symbolSize: n.size ?? 16, category: n.group ?? 0 })),
          links,
        }],
      }}
    />
  )
}

export function Nyquist({ points, height = 260 }: { points: { re: number; im: number }[]; height?: number }) {
  const c = useEChartsColours()
  const series = useChartSeries()
  return (
    <Chart
      height={height}
      option={{
        tooltip: { trigger: "item", ...tooltip(c) },
        grid: { left: 48, right: 16, top: 28, bottom: 44 },
        xAxis: axis(c, "Real", UNDER),
        yAxis: axis(c, "Imaginary"),
        series: [
          { type: "line", showSymbol: false, smooth: true, data: points.map((p) => [p.re, p.im]), lineStyle: { color: c.accent, width: 2 } },
          { type: "line", showSymbol: false, smooth: true, data: points.map((p) => [p.re, -p.im]), lineStyle: { color: c.accent, width: 1, type: "dashed" } },
          { type: "scatter", data: [[-1, 0]], symbol: "path://M-4,-4 L4,4 M-4,4 L4,-4", symbolSize: 12, itemStyle: { color: series[3], borderColor: series[3], borderWidth: 2 }, label: { show: true, formatter: "-1", position: "top", color: c.foreground, fontSize: 13 }, tooltip: { formatter: "Critical point (-1, 0)" } },
        ],
      }}
    />
  )
}

export function Constellation({ points, height = 260 }: { points: { i: number; q: number }[]; height?: number }) {
  const c = useEChartsColours()
  return (
    <Chart
      height={height}
      option={{
        tooltip: tooltip(c),
        grid: { left: 40, right: 16, top: 28, bottom: 44 },
        xAxis: axis(c, "I", { min: -2, max: 2, ...UNDER }),
        yAxis: axis(c, "Q", { min: -2, max: 2 }),
        series: [{ type: "scatter", symbolSize: 5, itemStyle: { color: c.accent, opacity: 0.45 }, data: points.map((p) => [p.i, p.q]) }],
      }}
    />
  )
}

export function EyeDiagram({ traces, height = 240 }: { traces: number[][]; height?: number }) {
  const c = useEChartsColours()
  const len = traces[0]?.length ?? 0
  return (
    <Chart
      height={height}
      option={{
        grid: { left: 40, right: 16, top: 28, bottom: 44 },
        xAxis: axis(c, "Time (symbol periods)", { min: 0, max: 2, ...UNDER }),
        yAxis: axis(c, "Amplitude"),
        series: traces.map((t) => ({ type: "line", showSymbol: false, silent: true, lineStyle: { color: c.accent, width: 1, opacity: 0.22 }, data: t.map((v, k) => [(k / Math.max(len - 1, 1)) * 2, v]) })),
      }}
    />
  )
}

export function SmithChart({ locus, height = 300 }: { locus: { re: number; im: number }[]; height?: number }) {
  const c = useEChartsColours()
  const circle = (cx: number, cy: number, r: number, from = 0, to = Math.PI * 2) =>
    Array.from({ length: 121 }, (_, k) => {
      const t = from + ((to - from) * k) / 120
      return [cx + r * Math.cos(t), cy + r * Math.sin(t)]
    }).filter(([x, y]) => x * x + y * y <= 1.0005)
  const grid: Record<string, unknown>[] = [{ type: "line", showSymbol: false, silent: true, data: circle(0, 0, 1), lineStyle: { color: c.mutedForeground, width: 1.4 } }]
  for (const r of [0.2, 0.5, 1, 2, 5]) grid.push({ type: "line", showSymbol: false, silent: true, data: circle(r / (1 + r), 0, 1 / (1 + r)), lineStyle: { color: c.border, width: 1 } })
  for (const x of [0.2, 0.5, 1, 2, 5]) {
    grid.push({ type: "line", showSymbol: false, silent: true, data: circle(1, 1 / x, 1 / x), lineStyle: { color: c.border, width: 1 } })
    grid.push({ type: "line", showSymbol: false, silent: true, data: circle(1, -1 / x, 1 / x), lineStyle: { color: c.border, width: 1 } })
  }
  grid.push({ type: "line", showSymbol: false, silent: true, data: [[-1, 0], [1, 0]], lineStyle: { color: c.border, width: 1 } })
  return (
    <div className="mx-auto" style={{ maxWidth: height + 40 }}>
      <Chart
        height={height}
        option={{
          grid: { left: 8, right: 8, top: 8, bottom: 8 },
          xAxis: { type: "value", min: -1.05, max: 1.05, show: false },
          yAxis: { type: "value", min: -1.05, max: 1.05, show: false },
          series: [...grid, { type: "line", showSymbol: true, symbolSize: 5, smooth: true, data: locus.map((p) => [p.re, p.im]), lineStyle: { color: c.accent, width: 2.2 }, itemStyle: { color: c.accent }, z: 5 }],
        }}
      />
    </div>
  )
}
