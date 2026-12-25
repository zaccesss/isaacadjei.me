"use client"

import { useRef, useEffect } from "react"
import { useElementWidth } from "@/hooks/useElementWidth"
import ReactECharts from "./EChart"
import { CALENDAR_SIDE, CALENDAR_TOP, daySize, weekColumns } from "./calendar-weeks"
import { useEChartsColours, intensityScale, relativeLevel } from "./echarts-theme"
import { ukShortDate } from "@/lib/time/short-date"

export interface CalendarHeatmapDatum {
  date: string
  value: number
}

const CELL = 12

interface CalendarHeatmapProps {
  data: CalendarHeatmapDatum[]
  range?: [string, string]
  valueLabel?: string
  valueFormatter?: (value: number) => string
  colourScale?: string[]
}

function defaultRange(data: CalendarHeatmapDatum[]): [string, string] {
  const latest = data.length ? data.reduce((a, b) => (a.date > b.date ? a : b)).date : new Date().toISOString().slice(0, 10)
  const end = new Date(latest)
  const start = new Date(end)
  start.setDate(start.getDate() - 364)
  return [start.toISOString().slice(0, 10), end.toISOString().slice(0, 10)]
}

export function CalendarHeatmap({
  data,
  range,
  valueLabel = "",
  valueFormatter,
  colourScale,
}: CalendarHeatmapProps) {
  const colours = useEChartsColours()
  const scale = colourScale ?? intensityScale(colours)
  const [start, end] = range ?? defaultRange(data)
  const safe = data.map((d) => ({ ...d, value: Number.isFinite(d.value) ? d.value : 0 }))
  const max = Math.max(...safe.map((d) => d.value), 1)

  const [room, width] = useElementWidth<HTMLDivElement>()
  const weeks = weekColumns(start, end)
  const cell = daySize(width, weeks, CELL)
  const chartWidth = Math.ceil(weeks * cell + 2 * CALENDAR_SIDE)
  const scrolls = width > 0 && chartWidth > width + 1

  const scrollRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [chartWidth, width])

  const option = {
    tooltip: {
      formatter: (p: { data: { value: [string, number]; raw: number } }) => {
        const [date] = p.data.value
        const formatted = valueFormatter ? valueFormatter(p.data.raw) : p.data.raw.toLocaleString("en-GB")
        return `${ukShortDate(date)}<br/>${formatted}${valueLabel ? ` ${valueLabel}` : ""}`
      },
      backgroundColor: colours.card,
      borderColor: colours.border,
      textStyle: { color: colours.foreground, fontSize: 13 },
    },
    visualMap: {
      show: false,
      min: 0,
      max: 4,
      calculable: false,
      inRange: { color: scale },
    },
    calendar: {
      range: [start, end],
      left: CALENDAR_SIDE,
      top: CALENDAR_TOP,
      cellSize: [cell, cell],
      splitLine: { show: false },
      itemStyle: { borderWidth: 2, borderColor: colours.card, color: colours.border },
      yearLabel: { show: false },
      monthLabel: { color: colours.mutedForeground, fontSize: 13 },
      dayLabel: { show: false, firstDay: 1 },
    },
    series: [
      {
        type: "heatmap",
        coordinateSystem: "calendar",
        data: safe.map((d) => ({ value: [d.date, relativeLevel(d.value, max)], raw: d.value })),
      },
    ],
  }

  return (
    <div>
      <div className="flex">
        <div aria-hidden className="relative w-8 shrink-0 text-xs text-muted-foreground">
          {["Mon", "Wed", "Fri"].map((day, i) => (
            <span key={day} className="absolute left-0 -translate-y-1/2" style={{ top: CALENDAR_TOP + cell * (2 * i + 0.5) }}>{day}</span>
          ))}
        </div>
        <div ref={room} className="min-w-0 flex-1">
          <div
            ref={scrollRef}
            {...(scrolls ? { tabIndex: 0, role: "region", "aria-label": "Calendar heatmap, scrolls sideways" } : {})}
            className="overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
          >
            <ReactECharts
              option={option}
              style={{ height: Math.ceil(CALENDAR_TOP + 7 * cell + 4), width: chartWidth }}
              opts={{ renderer: "svg" }}
              notMerge
            />
          </div>
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-end gap-1 text-xs text-muted-foreground" aria-hidden>
        <span>Less</span>
        {scale.map((c, i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}
