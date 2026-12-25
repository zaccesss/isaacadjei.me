"use client"

import { useState } from "react"
import { ResponsiveContainer, BarChart as RBarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, LabelList } from "recharts"
import EmptyState from "@/components/shared/EmptyState"
import { chartVar } from "@/lib/ui/chart-palette"
import { formatLabel } from "@/lib/ui/labels"
import { ukShortDate } from "@/lib/time/short-date"
import { CHART_ANIMATION, wrapLabel } from "./charts"

export interface GanttTask {
  id: string
  name: string
  start_date: string
  end_date: string
  status: string
}

export interface GanttProps {
  tasks: GanttTask[]
  height?: number
  axis?: "days" | "dates"
  today?: string
  colours?: Record<string, string>
  statusLabels?: Record<string, string>
  legend?: string[]
  emptyText?: string
}

const DONE = chartVar("chart-2")
const ACTIVE = chartVar("chart-1")
const STATUS_COLOURS: Record<string, string> = {
  done: DONE,
  complete: DONE,
  completed: DONE,
  "in progress": ACTIVE,
  in_progress: ACTIVE,
  active: ACTIVE,
  blocked: chartVar("chart-4"),
  planned: chartVar("chart-neutral"),
  planning: chartVar("chart-neutral"),
}

function statusColour(status: string, overrides?: Record<string, string>): string {
  return overrides?.[status] ?? overrides?.[status.toLowerCase()] ?? STATUS_COLOURS[status.toLowerCase()] ?? chartVar("chart-5")
}

const dayMs = 24 * 60 * 60 * 1000

const LABEL_WIDTH = 180
const LABEL_CHARS = 23
const LINE_PX = 16
const TICK = { fontSize: 13, fill: "hsl(var(--muted-foreground))" }

function TaskLabel({ x = 0, y = 0, payload }: { x?: number | string; y?: number | string; payload?: { value?: unknown } }) {
  const lines = wrapLabel(String(payload?.value ?? ""), LABEL_CHARS)
  const nx = Number(x)
  return (
    <text x={nx} y={Number(y)} textAnchor="end" fontSize={13} fill="hsl(var(--muted-foreground))">
      {lines.map((l, i) => <tspan key={i} x={nx} dy={i === 0 ? 4 - ((lines.length - 1) * LINE_PX) / 2 : LINE_PX}>{l}</tspan>)}
    </text>
  )
}

const dayNum = (iso: string) => Math.floor(Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) / dayMs)
const fromDayNum = (n: number) => new Date(n * dayMs)
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

type Tick = { offset: number; label: string }

const DATE_PX = 72

export function dateAxis(firstDay: number, lastDay: number, fit = 12): { start: number; end: number; ticks: Tick[] } {
  const every = (units: number, steps: number[]) => steps.find((s) => Math.floor(units / s) + 1 <= fit) ?? steps[steps.length - 1]
  if (lastDay - firstDay <= 120) {
    const start = firstDay - ((firstDay + 3) % 7)
    const weeks = Math.max(1, Math.ceil((lastDay - start) / 7))
    const step = every(weeks, [1, 2, 4, 8])
    const ticks: Tick[] = []
    for (let w = 0; w <= weeks; w += step) {
      const dt = fromDayNum(start + w * 7)
      ticks.push({ offset: w * 7, label: `${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]}` })
    }
    return { start, end: start + weeks * 7, ticks }
  }
  const monthOf = (n: number) => { const d = fromDayNum(n); return d.getUTCFullYear() * 12 + d.getUTCMonth() }
  const firstOf = (month: number) => Math.floor(Date.UTC(Math.floor(month / 12), month % 12, 1) / dayMs)
  const last = monthOf(lastDay) + (firstOf(monthOf(lastDay)) === lastDay ? 0 : 1)
  const step = every(last - monthOf(firstDay), [1, 2, 3, 6, 12, 24, 60])
  const first = monthOf(firstDay) - (monthOf(firstDay) % step)
  const start = firstOf(first)
  const ticks: Tick[] = []
  for (let m = first; m <= last; m += step) {
    const newYear = m === first || Math.floor(m / 12) !== Math.floor((m - step) / 12)
    ticks.push({ offset: firstOf(m) - start, label: newYear ? `${MONTHS[m % 12]} ${Math.floor(m / 12)}` : MONTHS[m % 12] })
  }
  return { start, end: firstOf(last), ticks }
}

export function Gantt({ tasks, height, axis = "days", today, colours, statusLabels, legend, emptyText }: GanttProps) {
  const [width, setWidth] = useState(0)
  if (!tasks.length) {
    return <EmptyState title="No tasks yet" description={emptyText ?? "Add a task with a start and end date to plot a timeline."} className="py-8" />
  }

  const sorted = [...tasks].sort((a, b) => a.start_date.localeCompare(b.start_date))
  const dates = axis === "dates"
  const labelOf = (s: string) => statusLabels?.[s] ?? formatLabel(s)

  let domainStart = 0
  let domainEnd: number | null = null
  let ticks: Tick[] | null = null
  if (dates) {
    const first = Math.min(...sorted.map((t) => dayNum(t.start_date)))
    const last = Math.max(...sorted.map((t) => dayNum(t.end_date) + 1))
    const plot = width - LABEL_WIDTH - (statusLabels ? 108 : 20)
    const a = dateAxis(first, last, width ? Math.max(2, Math.floor(plot / DATE_PX)) : undefined)
    domainStart = a.start
    domainEnd = a.end - a.start
    ticks = a.ticks
  }

  const projectStart = new Date(sorted[0].start_date).getTime()
  const rows = sorted.map((t) => {
    if (dates) {
      const s = dayNum(t.start_date)
      return { ...t, offsetDays: s - domainStart, durationDays: Math.max(1, dayNum(t.end_date) - s + 1), statusLabel: labelOf(t.status) }
    }
    const start = new Date(t.start_date).getTime()
    const end = new Date(t.end_date).getTime()
    const offsetDays = Math.round((start - projectStart) / dayMs)
    const durationDays = Math.max(1, Math.round((end - start) / dayMs))
    return { ...t, offsetDays, durationDays, statusLabel: labelOf(t.status) }
  })

  const todayOffset = today ? (dates ? dayNum(today) - domainStart : Math.round((new Date(today).getTime() - projectStart) / dayMs)) : null
  const showToday = todayOffset !== null && todayOffset >= 0 && (domainEnd === null || todayOffset <= domainEnd)
  const tickLabel = new Map(ticks?.map((t) => [t.offset, t.label]))

  const maxLines = Math.max(1, ...rows.map((r) => wrapLabel(r.name, LABEL_CHARS).length))
  const rowHeight = Math.max(34, maxLines * LINE_PX + 12)
  const total = domainEnd ?? Math.max(1, ...rows.map((r) => r.offsetDays + r.durationDays))
  const share = (days: number) => `${(days / total) * 100}%`
  const chart = (
    <div className="@container">
      <ol className="space-y-4 @lg:hidden">
        {rows.map((r) => (
          <li key={r.id}>
            <p className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 break-words font-medium">{r.name}</span>
              {statusLabels && <span className="shrink-0 text-muted-foreground">{r.statusLabel}</span>}
            </p>
            <p className="text-sm text-muted-foreground">{ukShortDate(r.start_date)} to {ukShortDate(r.end_date)}</p>
            <div aria-hidden="true" className="relative mt-1.5 h-3 rounded-sm bg-muted">
              <span className="absolute inset-y-0 min-w-1 rounded-sm" style={{ left: share(r.offsetDays), width: share(r.durationDays), backgroundColor: statusColour(r.status, colours) }} />
              {showToday && <span className="absolute -inset-y-1 border-l-2 border-dashed border-foreground" style={{ left: share(todayOffset) }} />}
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden @lg:block">
      <ResponsiveContainer width="100%" height={height ?? Math.max(160, rows.length * rowHeight + 36 + (showToday ? 16 : 0))} onResize={setWidth}>
        <RBarChart data={rows} layout="vertical" margin={{ top: showToday ? 20 : 6, right: statusLabels ? 100 : 12, bottom: 0, left: 8 }} barCategoryGap={10}>
          <CartesianGrid stroke="hsl(var(--border))" horizontal={false} />
          {dates && ticks ? (
            <XAxis
              type="number"
              domain={[0, domainEnd ?? "auto"]}
              ticks={ticks.map((t) => t.offset)}
              allowDataOverflow
              tick={TICK}
              tickLine={false}
              axisLine={false}
              interval={0}
              tickFormatter={(v: number) => tickLabel.get(v) ?? ""}
            />
          ) : (
            <XAxis
              type="number"
              tick={TICK}
              tickLine={false}
              axisLine={false}
              tickCount={5}
              tickFormatter={(v: number) => `Day ${v}`}
            />
          )}
          <YAxis
            type="category"
            dataKey="name"
            width={LABEL_WIDTH}
            interval={0}
            tick={<TaskLabel />}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            content={({ active, payload }) => {
              const row = payload?.[0]?.payload as (typeof rows)[number] | undefined
              if (!active || !row) return null
              return (
                <div className="rounded-md border border-border bg-background px-3 py-2 shadow-md text-xs">
                  <p className="font-medium text-foreground">{row.name}</p>
                  <p className="text-muted-foreground">{ukShortDate(row.start_date)} to {ukShortDate(row.end_date)}</p>
                  <p className="text-muted-foreground">{row.statusLabel}</p>
                </div>
              )
            }}
            cursor={{ fill: "hsl(var(--muted))", radius: 3 }}
          />
          <Bar dataKey="offsetDays" stackId="g" fill="transparent" isAnimationActive={CHART_ANIMATION} />
          <Bar dataKey="durationDays" stackId="g" radius={[3, 3, 3, 3]} isAnimationActive={CHART_ANIMATION}>
            {rows.map((row) => (
              <Cell key={row.id} fill={statusColour(row.status, colours)} />
            ))}
            {statusLabels && <LabelList dataKey="statusLabel" position="right" fontSize={13} fill="hsl(var(--muted-foreground))" />}
          </Bar>
          {showToday && (
            <ReferenceLine
              x={todayOffset}
              stroke="hsl(var(--foreground))"
              strokeDasharray="4 3"
              strokeWidth={1.5}
              ifOverflow="hidden"
              label={{ value: "Today", position: "top", fontSize: 13, fill: "hsl(var(--foreground))" }}
            />
          )}
        </RBarChart>
      </ResponsiveContainer>
      <ul className="sr-only">
        {rows.map((r) => <li key={r.id}>{r.name}: {ukShortDate(r.start_date)} to {ukShortDate(r.end_date)}, {r.statusLabel}</li>)}
      </ul>
      </div>
    </div>
  )

  if (!legend?.length) return chart

  return (
    <div className="flex flex-col gap-3">
      {chart}
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Legend">
        {legend.map((s) => (
          <li key={s} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: statusColour(s, colours) }} />
            {labelOf(s)}
          </li>
        ))}
        {showToday && (
          <li className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3 w-0 border-l-2 border-dashed border-foreground" />
            Today
          </li>
        )}
      </ul>
    </div>
  )
}
