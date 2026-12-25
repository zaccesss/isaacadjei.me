"use client"

import * as React from "react"
import { CHART_COLOURS, CHART_NEUTRAL, chartVar } from "@/lib/ui/chart-palette"
import EmptyState from "@/components/shared/EmptyState"
import { ThemedTooltip } from "./ThemedTooltip"
import { BarList } from "./BarList"
import { cleanSum } from "@/lib/stats/stats-helpers"
import { axisTicks, marksThatFit } from "@/lib/ui/axis-ticks"
import { textWidth } from "@/lib/ui/text-width"
import { ukShortDate } from "@/lib/time/short-date"
import { cn } from "@/lib/utils"
import {
  LineChart as RLineChart, Line, BarChart as RBarChart, Bar, Cell, LabelList, ReferenceLine,
  PieChart as RPieChart, Pie,
  Treemap as RTreemap, Sankey as RSankey,
  RadarChart as RRadarChart, Radar as RRadar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart as RScatterChart, Scatter, ZAxis,
  AreaChart as RAreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"

export { ThemedTooltip }

export const DEFAULT_CHART_COLOURS = CHART_COLOURS
const ACCENT = chartVar("chart-1")

export const CHART_ANIMATION = false

export const Y_AXIS_WIDTH = 48
const MARGIN = { top: 8, right: 18, bottom: 0, left: 4 }
export const PLOT_INSET = { left: MARGIN.left + Y_AXIS_WIDTH, right: MARGIN.right }

const TICK = { fontSize: 13, fill: "hsl(var(--muted-foreground))" }
const AXIS_LINE = { stroke: "hsl(var(--border))" }
const GRID = "hsl(var(--border))"

const compact = new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 2 })
export const formatTick = (v: number) => compact.format(v)

export function valueAxis(values: number[], unit?: number, fit?: boolean) {
  const ticks = axisTicks(values, { unit, fit })
  return { ticks, domain: [ticks[0], ticks[ticks.length - 1]] as [number, number], interval: 0 as const }
}
const plain = (v: number) => v.toLocaleString("en-GB", { maximumFractionDigits: 1 })

type ChartDatum = Record<string, string | number>

const allZero = (data: ChartDatum[], keys: string[]) => data.length === 0 || data.every((d) => keys.every((k) => !Number(d[k])))

function ChartEmpty({ title, description }: { title?: string; description?: React.ReactNode }) {
  return <EmptyState title={title ?? "Nothing to show yet"} description={description ?? "Figures appear here once there is data for this period."} className="py-8" />
}

type EmptyProps = { emptyTitle?: string; emptyDescription?: React.ReactNode }

const yTitle = (value?: string) => (value ? { value, angle: -90, position: "insideLeft" as const, offset: 12, style: { fontSize: 13, fill: "hsl(var(--muted-foreground))", textAnchor: "middle" as const } } : undefined)
const xTitle = (value?: string) => (value ? { value, position: "insideBottom" as const, offset: 0, style: { fontSize: 13, fill: "hsl(var(--muted-foreground))" } } : undefined)

export function SeriesLegend({ items }: { items: { name: string; colour: string; shape?: "box" | "line" }[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground" aria-label="Legend">
      {items.map((s) => (
        <li key={s.name} className="flex items-center gap-1.5">
          <span aria-hidden className={s.shape === "line" ? "inline-block h-0.5 w-4 rounded" : "inline-block h-2.5 w-2.5 rounded-sm"} style={{ background: s.colour }} />
          {s.name}
        </li>
      ))}
    </ul>
  )
}

export function LineChart({
  data,
  dataKey,
  xKey = "name",
  height = 160,
  colour = ACCENT,
  valueFormatter,
  tickFormatter = formatTick,
  tickUnit,
  dots = false,
  fit = false,
  name,
  xLabel,
  yLabel,
  emptyTitle,
  emptyDescription,
}: {
  data: ChartDatum[]
  dataKey: string
  xKey?: string
  height?: number
  colour?: string
  fit?: boolean
  valueFormatter?: (value: number) => string
  tickFormatter?: (value: number) => string
  tickUnit?: number
  dots?: boolean
  name?: string
  xLabel?: string
  yLabel?: string
} & EmptyProps) {
  if (allZero(data, [dataKey])) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RLineChart data={data} margin={MARGIN}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={TICK} tickLine={false} axisLine={AXIS_LINE} interval="preserveStartEnd" minTickGap={24} height={xLabel ? 48 : 30} label={xTitle(xLabel)} />
        <YAxis width={yLabel ? Y_AXIS_WIDTH + 18 : Y_AXIS_WIDTH} tick={TICK} tickLine={false} axisLine={false} {...valueAxis(data.map((d) => Number(d[dataKey])), tickUnit, fit)} tickFormatter={(v) => tickFormatter(Number(v))} label={yTitle(yLabel)} />
        <Tooltip
          content={({ active, payload, label }) => (
            <ThemedTooltip
              active={active}
              payload={payload?.map((p) => ({ name: String(name ?? p.name ?? dataKey), value: Number(p.value ?? 0), color: colour }))}
              label={String(label ?? "")}
              valueFormatter={valueFormatter}
            />
          )}
          cursor={{ stroke: GRID, strokeWidth: 1 }}
        />
        <Line type="monotone" dataKey={dataKey} name={name} stroke={colour} strokeWidth={2} dot={dots ? { r: 3, fill: colour, strokeWidth: 0 } : false} activeDot={{ r: 4, strokeWidth: 0 }} isAnimationActive={CHART_ANIMATION} />
      </RLineChart>
    </ResponsiveContainer>
  )
}

export function wrapLabel(text: string, width: number): string[] {
  const lines: string[] = []
  let line = ""
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (!line) line = word
    else if (line.length + 1 + word.length <= width) line += ` ${word}`
    else { lines.push(line); line = word }
    while (line.length > width) { lines.push(line.slice(0, width)); line = line.slice(width) }
  }
  if (line) lines.push(line)
  return lines.length ? lines : [""]
}

const CHAR_PX = 7.4
const LINE_PX = 16

export function nameAxisWidth(labels: string[], width: number): number {
  const letters = (n: number) => Math.ceil(n * CHAR_PX) + 12
  const longest = Math.max(0, ...labels.map((l) => l.length))
  const word = Math.max(0, ...labels.flatMap((l) => l.split(/\s+/).map((w) => w.length)))
  const wanted = Math.min(220, Math.max(56, letters(Math.min(longest, 28))))
  return width ? Math.min(wanted, Math.max(Math.floor(width * 0.45), letters(word))) : wanted
}

export function columnAxisHeight(labels: string[], plot = 0, every = 1): number {
  const longest = Math.max(0, ...labels.map((l) => l.length))
  const flat = columnLabelStep(labels, false, plot) <= every
  const slanted = plot > 0 && flat ? false : labels.length * longest > 48 || (labels.length <= 12 && !flat)
  return slanted ? Math.round(Math.min(longest, 16) * CHAR_PX * 0.6 + 26) : 30
}

export function firstLabelRoom(labels: string[], plot: number, axis: number): number {
  if (plot <= 0 || labels.length === 0) return 0
  return Math.max(0, Math.ceil(labels[0].length * CHAR_PX * 0.82 + 4 - axis - plot / labels.length / 2))
}

const NAME_GAP = 6

export function columnLabelStep(labels: string[], slanted: boolean, plot: number): number {
  if (plot <= 0 || labels.length === 0) return 1
  const band = plot / labels.length
  if (slanted) return Math.max(1, Math.ceil(24 / band))
  const wide = labels.map((l) => textWidth(l))
  if (wide.every((w, i) => i === 0 || (w + wide[i - 1]) / 2 + NAME_GAP <= band)) return 1
  return Math.max(2, Math.ceil((Math.max(...wide) + NAME_GAP) / band))
}

export function BarChart({
  data,
  dataKey,
  xKey = "name",
  height = 160,
  colour = ACCENT,
  valueFormatter,
  tickFormatter = formatTick,
  tickUnit,
  interval,
  legend = false,
  name,
  hideXAxisTicks = false,
  layout = "auto",
  highlight,
  showValues = false,
  xLabel,
  yLabel,
  emptyTitle,
  emptyDescription,
}: {
  data: ChartDatum[]
  dataKey: string
  xKey?: string
  height?: number
  colour?: string
  colours?: string[]
  valueFormatter?: (value: number) => string
  tickFormatter?: (value: number) => string
  tickUnit?: number
  interval?: number
  legend?: boolean
  name?: string
  hideXAxisTicks?: boolean
  layout?: "auto" | "vertical" | "horizontal"
  highlight?: number | string
  showValues?: boolean
  xLabel?: string
  yLabel?: string
} & EmptyProps) {
  const [width, setWidth] = React.useState(0)
  if (allZero(data, [dataKey])) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const labels = data.map((d) => String(d[xKey] ?? ""))
  const longest = Math.max(0, ...labels.map((l) => l.length))
  const horizontal = layout === "horizontal" || (layout === "auto" && (legend || hideXAxisTicks || (longest > 10 && data.length <= 24)))
  const fill = (d: ChartDatum, i: number) => (highlight === undefined || highlight === i || highlight === d[xKey] ? colour : CHART_NEUTRAL)
  const values = data.map((d) => Number(d[dataKey] ?? 0))
  const negative = values.some((v) => v < 0)
  const scale = valueAxis(values, tickUnit)
  const tooltip = (
    <Tooltip
      content={({ active, payload, label }) => (
        <ThemedTooltip
          active={active}
          payload={payload?.map((p) => ({ name: String(name ?? p.name ?? dataKey), value: Number(p.value ?? 0), color: colour }))}
          label={String(label ?? "")}
          valueFormatter={valueFormatter}
        />
      )}
      cursor={{ fill: "hsl(var(--muted))", radius: 3 }}
    />
  )
  const written = valueFormatter ?? plain
  const bars = (radius: [number, number, number, number], size?: number) => (
    <Bar dataKey={dataKey} name={name} fill={colour} radius={radius} barSize={size} isAnimationActive={CHART_ANIMATION}>
      {highlight !== undefined && data.map((d, i) => <Cell key={`${labels[i]}-${i}`} fill={fill(d, i)} />)}
      {showValues && horizontal && <LabelList dataKey={dataKey} position="right" formatter={(v: unknown) => written(Number(v ?? 0))} style={{ fontSize: 13, fill: "hsl(var(--foreground))" }} />}
    </Bar>
  )

  if (horizontal) {
    const axisWidth = nameAxisWidth(labels, width)
    const chars = Math.max(6, Math.floor((axisWidth - 12) / CHAR_PX))
    const maxLines = Math.max(...labels.map((l) => wrapLabel(l, chars).length))
    const band = Math.max(30, maxLines * LINE_PX + 12)
    const right = showValues ? Math.max(16, Math.ceil(Math.max(...values.map((v) => textWidth(written(v))))) + 10) : 16
    const marks = marksThatFit(scale.ticks, tickFormatter, width ? width - axisWidth - right - 4 : 0)
    return (
      <ResponsiveContainer width="100%" height={data.length * band + (xLabel ? 52 : 36)} onResize={setWidth}>
        <RBarChart data={data} layout="vertical" margin={{ top: 4, right, bottom: 0, left: 4 }}>
          <CartesianGrid stroke={GRID} horizontal={false} />
          <XAxis type="number" {...scale} ticks={marks} tick={TICK} tickLine={false} axisLine={false} tickFormatter={(v) => tickFormatter(Number(v))} height={xLabel ? 46 : 30} label={xTitle(xLabel)} />
          <YAxis
            type="category"
            dataKey={xKey}
            width={axisWidth}
            interval={0}
            tickLine={false}
            axisLine={AXIS_LINE}
            tick={(props: { x?: number | string; y?: number | string; payload?: { value?: unknown } }) => {
              const x = Number(props.x ?? 0)
              const y = Number(props.y ?? 0)
              const lines = wrapLabel(String(props.payload?.value ?? ""), chars)
              return (
                <text x={x - 4} y={y} textAnchor="end" fontSize={13} fill="hsl(var(--muted-foreground))">
                  {lines.map((l, i) => <tspan key={i} x={x - 4} dy={i === 0 ? 4 - ((lines.length - 1) * LINE_PX) / 2 : LINE_PX}>{l}</tspan>)}
                </text>
              )
            }}
          />
          {tooltip}
          {negative && <ReferenceLine x={0} stroke="hsl(var(--foreground))" />}
          {bars([0, 3, 3, 0], Math.min(20, band - 10))}
        </RBarChart>
      </ResponsiveContainer>
    )
  }

  const axisWidth = yLabel ? Y_AXIS_WIDTH + 18 : Y_AXIS_WIDTH
  const plot = width - axisWidth - MARGIN.left - MARGIN.right
  const axisHeight = columnAxisHeight(labels, plot, (interval ?? 0) + 1)
  const slanted = axisHeight > 30
  const step = columnLabelStep(labels, slanted, plot)
  const extra = slanted ? firstLabelRoom(labels, plot, axisWidth + MARGIN.left) : 0
  return (
    <ResponsiveContainer width="100%" height={height} onResize={setWidth}>
      <RBarChart data={data} margin={{ ...MARGIN, left: MARGIN.left + extra }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis
          dataKey={xKey}
          tick={TICK}
          tickLine={false}
          axisLine={AXIS_LINE}
          interval={interval ?? Math.max(step, data.length > 12 ? Math.ceil(data.length / 10) : 1) - 1}
          angle={slanted ? -35 : 0}
          textAnchor={slanted ? "end" : "middle"}
          height={axisHeight + (xLabel ? 18 : 0)}
          label={xTitle(xLabel)}
        />
        <YAxis width={axisWidth} {...scale} tick={TICK} tickLine={false} axisLine={false} tickFormatter={(v) => tickFormatter(Number(v))} label={yTitle(yLabel)} />
        {tooltip}
        {negative && <ReferenceLine y={0} stroke="hsl(var(--foreground))" />}
        {bars([3, 3, 0, 0], data.length > 20 ? undefined : 18)}
      </RBarChart>
    </ResponsiveContainer>
  )
}

const share = (part: number, whole: number) => {
  const p = whole > 0 ? (part / whole) * 100 : 0
  return p > 0 && p < 1 ? "<1%" : `${Math.round(p)}%`
}

export function PieChart({
  data,
  height = 200,
  colours = DEFAULT_CHART_COLOURS,
  valueFormatter,
  maxSlices = 6,
  centreLabel = "Total",
  showTotal = true,
  sort = true,
  emptyTitle,
  emptyDescription,
}: {
  data: { name: string; value: number; colour?: string }[]
  height?: number
  colours?: string[]
  valueFormatter?: (value: number) => string
  maxSlices?: number
  centreLabel?: string
  showTotal?: boolean
  sort?: boolean
} & EmptyProps) {
  const [active, setActive] = React.useState<number | null>(null)
  const positive = data.filter((d) => d.value > 0)
  const sorted = sort ? [...positive].sort((a, b) => b.value - a.value) : positive
  if (!sorted.length) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const parts = sorted.length > maxSlices
    ? [...sorted.slice(0, maxSlices - 1), { name: "Other", value: cleanSum(sorted.slice(maxSlices - 1).map((d) => d.value)), colour: CHART_NEUTRAL }]
    : sorted
  const total = cleanSum(parts.map((d) => d.value))
  const fmt = (v: number) => (valueFormatter ? valueFormatter(v) : plain(v))
  const colourOf = (d: { colour?: string }, i: number) => d.colour ?? colours[i % colours.length]
  const size = Math.min(Math.max(height, 160), 220)
  const shares = fmt(total).endsWith("%")
  const whole = shares ? sorted.reduce((a, d) => (d.value > a.value ? d : a)) : { name: centreLabel, value: total }
  const centre = active !== null && parts[active] ? parts[active] : showTotal ? whole : null
  return (
    <div className="@container">
      <div className="flex flex-col items-center gap-4 @md:flex-row @md:gap-6">
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <ResponsiveContainer width="100%" height="100%">
            <RPieChart>
              <Pie
                data={parts}
                dataKey="value"
                nameKey="name"
                innerRadius="64%"
                outerRadius="98%"
                paddingAngle={1}
                stroke="hsl(var(--card))"
                strokeWidth={2}
                isAnimationActive={CHART_ANIMATION}
                onMouseEnter={(_: unknown, i: number) => setActive(i)}
                onMouseLeave={() => setActive(null)}
              >
                {parts.map((d, i) => (
                  <Cell key={d.name} fill={colourOf(d, i)} opacity={active === null || active === i ? 1 : 0.35} />
                ))}
              </Pie>
            </RPieChart>
          </ResponsiveContainer>
          <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            {centre && (
              <>
                <span className={cn("font-semibold leading-tight tabular-nums", fmt(centre.value).length > 9 ? "text-base" : "text-xl")}>{fmt(centre.value)}</span>
                <span className="max-w-full truncate text-[13px] text-muted-foreground">{centre.name}</span>
              </>
            )}
          </div>
        </div>
        <ul className="w-full min-w-0 space-y-0.5 text-sm">
          {parts.map((d, i) => (
            <li
              key={d.name}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={cn(
                "grid items-center gap-x-2 rounded-sm px-1.5 py-1 max-xs:px-0",
                shares ? "grid-cols-[auto_minmax(0,1fr)_auto]" : "grid-cols-[auto_minmax(0,1fr)_auto_3rem] max-xs:grid-cols-[auto_minmax(0,1fr)_auto_2.25rem]",
                active === i && "bg-muted",
              )}
            >
              <span aria-hidden className="h-3 w-3 rounded-sm" style={{ background: colourOf(d, i) }} />
              <span className="min-w-0 break-words">{d.name}</span>
              <span className="font-medium tabular-nums">{fmt(d.value)}</span>
              {!shares && <span className="text-right tabular-nums text-muted-foreground">{share(d.value, total)}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function boxName(name: string, width: number, height: number, measure: (text: string) => number): { lines: string[]; figure: boolean } | null {
  const room = width - 12
  const lines: string[] = []
  for (const word of name.split(/\s+/).filter(Boolean)) {
    if (measure(word) > room) return null
    const longer = lines.length ? `${lines[lines.length - 1]} ${word}` : word
    if (lines.length && measure(longer) <= room) lines[lines.length - 1] = longer
    else lines.push(word)
  }
  if (!lines.length || lines.length * LINE_PX + 8 > height) return null
  return { lines, figure: (lines.length + 1) * LINE_PX + 10 <= height }
}

const boldWidth = (text: string) => textWidth(text, { weight: 600 })

function TreemapCell(props: { depth?: number; x?: number; y?: number; width?: number; height?: number; name?: string; real?: number; index?: number; colours: string[]; valueFormatter: (v: number) => string }) {
  const { depth, x = 0, y = 0, width = 0, height = 0, name = "", real = 0, index = 0, colours, valueFormatter } = props
  if (!depth) return null
  const label = boxName(name, width, height, boldWidth)
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={colours[index % colours.length]} stroke="hsl(var(--card))" strokeWidth={2} rx={3} />
      {label?.lines.map((line, i) => <text key={i} x={x + 6} y={y + 17 + i * LINE_PX} fontSize={13} fontWeight={600} fill="hsl(var(--card))">{line}</text>)}
      {label?.figure && <text x={x + 6} y={y + 17 + label.lines.length * LINE_PX} fontSize={13} fill="hsl(var(--card))">{valueFormatter(real)}</text>}
    </g>
  )
}

const PHONE_BARS = 10

export function Treemap({
  data,
  height = 240,
  colours = DEFAULT_CHART_COLOURS,
  valueFormatter = plain,
  emptyTitle,
  emptyDescription,
}: {
  data: { name: string; value: number }[]
  height?: number
  colours?: string[]
  valueFormatter?: (value: number) => string
} & EmptyProps) {
  const filled = data.filter((d) => d.value > 0)
  if (!filled.length) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const boxes = filled.map((d) => ({ ...d, real: d.value, size: Math.sqrt(d.value) }))
  const ranked = [...filled].sort((a, b) => b.value - a.value)
  const bars = ranked.length > PHONE_BARS + 2 ? PHONE_BARS : ranked.length
  return (
    <>
      <div className="max-sm:hidden">
        <ResponsiveContainer width="100%" height={height}>
          <RTreemap
            data={boxes}
            dataKey="size"
            nameKey="name"
            aspectRatio={4 / 3}
            isAnimationActive={CHART_ANIMATION}
            content={(props) => <TreemapCell {...(props as object)} colours={colours} valueFormatter={valueFormatter} />}
          >
            <Tooltip
              content={({ active, payload }) => (
                <ThemedTooltip
                  active={active}
                  payload={payload?.map((p) => ({ name: String(p.payload?.name ?? ""), value: Number(p.payload?.real ?? 0), color: colours[0] }))}
                  valueFormatter={valueFormatter}
                />
              )}
            />
          </RTreemap>
        </ResponsiveContainer>
      </div>
      <div className="sm:hidden">
        <BarList data={ranked} limit={bars} valueFormatter={valueFormatter} />
        {ranked.length > bars && (
          <p className="mt-3 text-sm text-muted-foreground">The rest: {ranked.slice(bars).map((d) => `${d.name} (${valueFormatter(d.value)})`).join(", ")}.</p>
        )}
      </div>
    </>
  )
}

export interface SankeyChartData {
  nodes: { name: string }[]
  links: { source: number; target: number; value: number }[]
}

const FLOW_LETTERS = 20

export function flowLayout(data: SankeyChartData, height: number): { left: number; right: number; padding: number; height: number } {
  const live = data.links.filter((l) => l.value > 0)
  const sources = new Set(live.map((l) => l.source))
  const targets = new Set(live.map((l) => l.target))
  const used = data.nodes.map((n, i) => ({ lines: wrapLabel(n.name, FLOW_LETTERS), first: !targets.has(i), last: !sources.has(i), on: sources.has(i) || targets.has(i) })).filter((n) => n.on)
  const room = (side: typeof used) => Math.ceil(Math.max(0, ...side.flatMap((n) => n.lines).map((l) => textWidth(l)))) + 12
  const first = used.filter((n) => n.first)
  const last = used.filter((n) => n.last)
  const padding = Math.max(1, ...used.map((n) => n.lines.length)) * LINE_PX + 2
  const tallest = Math.max(first.length, last.length, used.length - first.length - last.length)
  return { left: room(first), right: room(last), padding, height: Math.max(height, tallest * (padding + 8)) }
}

function FlowList({ data, format }: { data: SankeyChartData; format: (value: number) => string }) {
  const from = data.nodes
    .map((n, i) => ({ name: n.name, to: data.links.filter((l) => l.source === i && l.value > 0).sort((a, b) => b.value - a.value) }))
    .filter((n) => n.to.length > 0)
  return (
    <ul className="divide-y divide-border text-sm">
      {from.map((n, i) => (
        <li key={i} className="py-2 first:pt-0">
          <p className="flex items-baseline justify-between gap-3 font-medium">
            <span className="min-w-0 break-words">{n.name}</span>
            <span className="shrink-0 tabular-nums">{format(cleanSum(n.to.map((l) => l.value)))}</span>
          </p>
          <p className="mt-0.5 text-muted-foreground">to {n.to.map((l) => `${data.nodes[l.target]?.name} (${format(l.value)})`).join(", ")}</p>
        </li>
      ))}
    </ul>
  )
}

export function Sankey({
  data,
  height = 280,
  nodeColours = DEFAULT_CHART_COLOURS,
  valueFormatter,
  emptyTitle,
  emptyDescription,
}: {
  data: SankeyChartData
  height?: number
  nodeColours?: string[]
  valueFormatter?: (value: number) => string
} & EmptyProps) {
  if (!data.links.some((l) => l.value > 0)) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const room = flowLayout(data, height)
  return (
    <div className="@container">
    <div className="@lg:hidden"><FlowList data={data} format={valueFormatter ?? plain} /></div>
    <div className="hidden @lg:block">
    <ResponsiveContainer key={`${room.height} ${room.padding}`} width="100%" height={room.height}>
      <RSankey
        data={data}
        nodePadding={room.padding}
        nodeWidth={10}
        margin={{ top: LINE_PX, right: room.right, bottom: LINE_PX, left: room.left }}
        link={{ stroke: "hsl(var(--muted-foreground))", strokeOpacity: 0.3 }}
        node={(props) => {
          const p = props as unknown as { x: number; y: number; width: number; height: number; index: number; payload?: { name?: string; sourceLinks?: unknown[] } }
          const first = (p.payload?.sourceLinks?.length ?? 0) === 0
          const lines = wrapLabel(p.payload?.name ?? "", FLOW_LETTERS)
          const x = first ? p.x - 6 : p.x + p.width + 6
          return (
            <g>
              <rect x={p.x} y={p.y} width={p.width} height={p.height} fill={nodeColours[p.index % nodeColours.length]} rx={2} />
              <text x={x} y={p.y + p.height / 2} textAnchor={first ? "end" : "start"} fontSize={13} fill="hsl(var(--foreground))">
                {lines.map((l, i) => <tspan key={i} x={x} dy={i === 0 ? 4 - ((lines.length - 1) * LINE_PX) / 2 : LINE_PX}>{l}</tspan>)}
              </text>
            </g>
          )
        }}
      >
        <Tooltip
          content={({ active, payload }) => {
            const entry = payload?.[0]?.payload as { name?: string; value: number; source?: { name: string }; target?: { name: string } } | undefined
            if (!active || !entry) return null
            const label = entry.source && entry.target ? `${entry.source.name} to ${entry.target.name}` : (entry.name ?? "")
            return (
              <div className="rounded-md border border-border bg-background px-3 py-2 text-sm shadow-md">
                <p className="font-medium text-foreground">{label}</p>
                <p className="tabular-nums text-muted-foreground">{valueFormatter ? valueFormatter(entry.value) : plain(entry.value)}</p>
              </div>
            )
          }}
        />
      </RSankey>
    </ResponsiveContainer>
    </div>
    </div>
  )
}

const RADAR_LETTERS = 12

export function Radar({
  data,
  dataKey,
  nameKey = "name",
  height = 240,
  colour = ACCENT,
  valueFormatter,
  max,
  emptyTitle,
  emptyDescription,
}: {
  data: ChartDatum[]
  dataKey: string
  nameKey?: string
  height?: number
  colour?: string
  valueFormatter?: (value: number) => string
  max?: number
} & EmptyProps) {
  const [width, setWidth] = React.useState(0)
  if (allZero(data, [dataKey])) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const lines = (name: string) => wrapLabel(name, RADAR_LETTERS)
  const widest = Math.max(...data.flatMap((d) => lines(String(d[nameKey] ?? ""))).map((l) => textWidth(l)))
  const side = Math.min(Math.ceil(widest) + 8, width ? width / 4 : 96)
  return (
    <ResponsiveContainer width="100%" height={height} onResize={setWidth}>
      <RRadarChart data={data} margin={{ top: LINE_PX, right: side, bottom: LINE_PX, left: side }} outerRadius="88%">
        <PolarGrid stroke={GRID} />
        <PolarAngleAxis
          dataKey={nameKey}
          tick={(props: { x?: number | string; y?: number | string; textAnchor?: string; payload?: { value?: unknown; coordinate?: number } }) => {
            const x = Number(props.x ?? 0)
            const y = Number(props.y ?? 0)
            const name = lines(String(props.payload?.value ?? ""))
            const up = Math.sin(((props.payload?.coordinate ?? 0) * Math.PI) / 180)
            const lift = up > 0.4 ? name.length - 1 : up < -0.4 ? 0 : (name.length - 1) / 2
            return (
              <text x={x} y={y} textAnchor={(props.textAnchor ?? "middle") as "start" | "middle" | "end"} fontSize={13} fill="hsl(var(--muted-foreground))">
                {name.map((l, i) => <tspan key={i} x={x} dy={i === 0 ? 4 - lift * LINE_PX : LINE_PX}>{l}</tspan>)}
              </text>
            )
          }}
        />
        <PolarRadiusAxis domain={max != null ? [0, max] : undefined} tick={false} axisLine={false} />
        <RRadar dataKey={dataKey} stroke={colour} fill={colour} fillOpacity={0.5} isAnimationActive={CHART_ANIMATION} />
        <Tooltip
          content={({ active, payload, label }) => (
            <ThemedTooltip
              active={active}
              payload={payload?.map((p) => ({ name: String(p.payload?.[nameKey] ?? label ?? dataKey), value: Number(p.value ?? 0), color: colour }))}
              label={String(label ?? "")}
              valueFormatter={valueFormatter}
            />
          )}
        />
      </RRadarChart>
    </ResponsiveContainer>
  )
}

export function Composed({
  data,
  xKey = "name",
  barKey,
  lineKey,
  height = 200,
  barColour = ACCENT,
  lineColour = ACCENT,
  valueFormatter,
  barValueFormatter,
  lineValueFormatter,
  barTickFormatter,
  barTickUnit,
  barName,
  lineName,
  barInterval,
  emptyTitle,
  emptyDescription,
}: {
  data: ChartDatum[]
  xKey?: string
  barInterval?: number
  barKey: string
  lineKey: string
  height?: number
  barColour?: string
  lineColour?: string
  valueFormatter?: (value: number) => string
  barValueFormatter?: (value: number) => string
  lineValueFormatter?: (value: number) => string
  barTickFormatter?: (value: number) => string
  barTickUnit?: number
  barName?: string
  lineName?: string
} & EmptyProps) {
  if (allZero(data, [barKey, lineKey])) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const panel = Math.max(130, Math.round(height * 0.7))
  const heading = (text: string) => <p className="mb-1 text-sm font-medium text-foreground">{text}</p>
  return (
    <div className="space-y-4">
      <div>
        {heading(barName ?? barKey)}
        <BarChart data={data} dataKey={barKey} xKey={xKey} height={panel} colour={barColour} valueFormatter={barValueFormatter ?? valueFormatter} tickFormatter={barTickFormatter} tickUnit={barTickUnit} name={barName} layout="vertical" interval={barInterval} />
      </div>
      {lineKey !== barKey && (
        <div>
          {heading(lineName ?? lineKey)}
          <LineChart data={data} dataKey={lineKey} xKey={xKey} height={panel} colour={lineColour} valueFormatter={lineValueFormatter ?? valueFormatter} name={lineName} />
        </div>
      )}
    </div>
  )
}

export function Bubble({
  data,
  xKey,
  yKey,
  zKey,
  height = 220,
  colour = ACCENT,
  xFormatter,
  yFormatter,
  zFormatter,
  yTickFormatter = yFormatter,
  yTickUnit,
  xLabel,
  yLabel,
  zLabel,
  emptyTitle,
  emptyDescription,
}: {
  data: ChartDatum[]
  xKey: string
  yKey: string
  zKey?: string
  height?: number
  colour?: string
  xFormatter?: (value: number) => string
  yFormatter?: (value: number) => string
  zFormatter?: (value: number) => string
  yTickFormatter?: (value: number) => string
  yTickUnit?: number
  xLabel?: string
  yLabel?: string
  zLabel?: string
} & EmptyProps) {
  if (!data.length) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RScatterChart margin={{ top: 8, right: 16, bottom: xLabel ? 8 : 0, left: 4 }}>
        <CartesianGrid stroke={GRID} />
        <XAxis type="number" dataKey={xKey} tick={TICK} tickLine={false} axisLine={AXIS_LINE} {...valueAxis(data.map((d) => Number(d[xKey])))} name={xLabel} tickFormatter={(v) => (xFormatter ?? formatTick)(Number(v))} height={xLabel ? 46 : 30} label={xTitle(xLabel)} />
        <YAxis type="number" dataKey={yKey} width={yLabel ? Y_AXIS_WIDTH + 18 : Y_AXIS_WIDTH} tick={TICK} tickLine={false} axisLine={false} {...valueAxis(data.map((d) => Number(d[yKey])), yTickUnit)} name={yLabel} tickFormatter={(v) => (yTickFormatter ?? formatTick)(Number(v))} label={yTitle(yLabel)} />
        {zKey && <ZAxis type="number" dataKey={zKey} range={[40, 400]} name={zLabel ?? zKey} />}
        <Tooltip
          content={({ active, payload }) => {
            const p = payload?.[0]?.payload as ChartDatum | undefined
            if (!active || !p) return null
            const row = (label: string, v: string | number, f?: (n: number) => string) => (
              <p className="text-muted-foreground">{label}: <span className="font-medium tabular-nums text-foreground">{f ? f(Number(v)) : v}</span></p>
            )
            return (
              <div className="space-y-0.5 rounded-md border border-border bg-background px-3 py-2 text-sm shadow-md">
                {p.name !== undefined && <p className="font-medium text-foreground">{String(p.name)}</p>}
                {row(xLabel ?? xKey, p[xKey], xFormatter)}
                {row(yLabel ?? yKey, p[yKey], yFormatter)}
                {zKey && row(zLabel ?? zKey, p[zKey], zFormatter)}
              </div>
            )
          }}
          cursor={{ stroke: GRID }}
        />
        <Scatter data={data} fill={colour} fillOpacity={0.65} isAnimationActive={CHART_ANIMATION} />
      </RScatterChart>
    </ResponsiveContainer>
  )
}

export function StackedArea({
  data,
  xKey = "name",
  series,
  height = 220,
  colours = DEFAULT_CHART_COLOURS,
  valueFormatter,
  tickFormatter = formatTick,
  tickUnit,
  yLabel,
  legend = true,
  emptyTitle,
  emptyDescription,
}: {
  data: ChartDatum[]
  xKey?: string
  series: { key: string; name: string }[]
  legend?: boolean
  height?: number
  colours?: string[]
  valueFormatter?: (value: number) => string
  tickFormatter?: (value: number) => string
  tickUnit?: number
  yLabel?: string
} & EmptyProps) {
  if (allZero(data, series.map((s) => s.key))) return <ChartEmpty title={emptyTitle} description={emptyDescription} />
  const colourOf = (i: number) => colours[i % colours.length]
  const totals = data.map((d) => cleanSum(series.map((s) => Number(d[s.key] ?? 0))))
  return (
    <div>
      <ResponsiveContainer width="100%" height={height}>
        <RAreaChart data={data} margin={MARGIN}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey={xKey} tick={TICK} tickLine={false} axisLine={AXIS_LINE} interval="preserveStartEnd" minTickGap={24} />
          <YAxis width={yLabel ? Y_AXIS_WIDTH + 18 : Y_AXIS_WIDTH} {...valueAxis(totals, tickUnit)} tick={TICK} tickLine={false} axisLine={false} tickFormatter={(v) => tickFormatter(Number(v))} label={yTitle(yLabel)} />
          <Tooltip
            content={({ active, payload, label }) => (
              <ThemedTooltip
                active={active}
                payload={payload
                  ?.map((p) => {
                    const i = series.findIndex((s) => s.key === p.dataKey)
                    return { name: series[i]?.name ?? String(p.dataKey), value: Number(p.value ?? 0), color: colourOf(i) }
                  })
                  .reverse()}
                label={String(label ?? "")}
                valueFormatter={valueFormatter}
              />
            )}
          />
          {series.map((s, i) => (
            <Area key={s.key} type="linear" dataKey={s.key} name={s.name} stackId="1" stroke={colourOf(i)} fill={colourOf(i)} fillOpacity={0.3} isAnimationActive={CHART_ANIMATION} />
          ))}
        </RAreaChart>
      </ResponsiveContainer>
      {legend && series.length > 1 && <SeriesLegend items={stackLegend(series, colours)} />}
    </div>
  )
}

export function stackLegend(series: { name: string }[], colours: string[] = DEFAULT_CHART_COLOURS) {
  return series.map((s, i) => ({ name: s.name, colour: colours[i % colours.length] })).reverse()
}

export function riverToStack(rows: [string, number, string][], label: (date: string) => string = (d) => d): { data: ChartDatum[]; series: { key: string; name: string }[] } {
  const names = [...new Set(rows.map((r) => r[2]))]
  const byDate = new Map<string, ChartDatum>()
  for (const [date, value, name] of rows) {
    const row = byDate.get(date) ?? { name: label(date), ...Object.fromEntries(names.map((_, i) => [`s${i}`, 0])) }
    row[`s${names.indexOf(name)}`] = Number(row[`s${names.indexOf(name)}`] ?? 0) + value
    byDate.set(date, row)
  }
  return {
    data: [...byDate.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, r]) => r),
    series: names.map((name, i) => ({ key: `s${i}`, name })),
  }
}

const ukDay = (v: string) => ukShortDate(v.slice(0, 10), false)
const ukMonth = (v: string) => ukShortDate(v.slice(0, 10)).split(" ").slice(1).join(" ")

export function ThemeRiver({ data, height = 240, valueFormatter }: { data: [string, number, string][]; height?: number; valueFormatter?: (value: number) => string }) {
  const monthly = data.length > 0 && data.every(([date]) => date.slice(8, 10) === "01")
  const { data: rows, series } = riverToStack(data, monthly ? ukMonth : ukDay)
  if (allZero(rows, series.map((s) => s.key))) return <ChartEmpty />
  const colourOf = (i: number) => DEFAULT_CHART_COLOURS[i % DEFAULT_CHART_COLOURS.length]
  return (
    <div>
      <ResponsiveContainer width="100%" height={height}>
        <RAreaChart data={rows} stackOffset="silhouette" margin={{ top: 8, right: 24, bottom: 0, left: 24 }}>
          <XAxis dataKey="name" tick={TICK} tickLine={false} axisLine={AXIS_LINE} interval="preserveStartEnd" minTickGap={24} />
          <YAxis hide domain={["dataMin", "dataMax"]} />
          <Tooltip
            content={({ active, payload, label }) => (
              <ThemedTooltip
                active={active}
                payload={payload?.map((p) => {
                  const i = series.findIndex((s) => s.key === p.dataKey)
                  return { name: series[i]?.name ?? "", value: Number((p.payload as ChartDatum | undefined)?.[String(p.dataKey)] ?? 0), color: colourOf(i) }
                })}
                label={String(label ?? "")}
                valueFormatter={valueFormatter}
              />
            )}
          />
          {series.map((s, i) => (
            <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stackId="1" stroke="hsl(var(--card))" strokeWidth={1} fill={colourOf(i)} fillOpacity={0.85} isAnimationActive={CHART_ANIMATION} />
          ))}
        </RAreaChart>
      </ResponsiveContainer>
      <SeriesLegend items={series.map((s, i) => ({ name: s.name, colour: colourOf(i) }))} />
    </div>
  )
}
