"use client"

import { LineChart as RLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ThemedTooltip } from "@/components/analytics/ThemedTooltip"
import { CHART_COLOURS } from "@/lib/ui/chart-palette"

export type LabMeasurementPoint = {
  measurement_set: string
  frequency_hz: number
  magnitude_db: number | null
  phase_deg: number | null
}

const TICK = { fontSize: 13, fill: "hsl(var(--muted-foreground))" }

const PATTERNS = [undefined, "9 4", "2 4", "12 4 2 4", "5 3"]

const hertz = (v: number, gap = "") => (v >= 1e6 ? `${v / 1e6}${gap}M` : v >= 1e3 ? `${v / 1e3}${gap}k` : `${v}${gap}`)

type Row = Record<string, number>
type Curve = { name: string; stroke: string; strokeDasharray?: string }

function Plot({ title, unit, data, curves }: { title: string; unit: string; data: Row[]; curves: Curve[] }) {
  return (
    <figure className="space-y-3">
      <figcaption className="text-sm font-semibold">{title}</figcaption>
      <ResponsiveContainer width="100%" height={240}>
        <RLineChart data={data} margin={{ top: 6, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis dataKey="frequency_hz" scale="log" domain={["auto", "auto"]} type="number" tick={TICK} tickFormatter={(v) => hertz(Number(v))} tickLine={false} axisLine={false} />
          <YAxis width={44} tick={TICK} tickLine={false} axisLine={false} />
          <Tooltip
            content={({ active, payload, label }) => (
              <ThemedTooltip
                active={active}
                payload={payload?.map((p) => ({ name: String(p.name), value: Number(p.value), color: p.color }))}
                label={`${hertz(Number(label), " ")}Hz`}
                valueFormatter={(v) => `${v.toFixed(1)} ${unit}`}
              />
            )}
          />
          {curves.map((c) => (
            <Line key={c.name} type="monotone" dataKey={c.name} stroke={c.stroke} strokeDasharray={c.strokeDasharray} strokeWidth={2} dot={{ r: 2, strokeDasharray: "none" }} connectNulls isAnimationActive={false} />
          ))}
        </RLineChart>
      </ResponsiveContainer>
      <ul aria-label="Legend" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {curves.map((c) => (
          <li key={c.name} className="flex items-center gap-2">
            <svg aria-hidden="true" width="28" height="4" className="shrink-0">
              <line x1="0" y1="2" x2="28" y2="2" stroke={c.stroke} strokeDasharray={c.strokeDasharray} strokeWidth="3" />
            </svg>
            {c.name}
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default function FrequencyResponse({ measurements }: { measurements: LabMeasurementPoint[] }) {
  const curves: Curve[] = [...new Set(measurements.map((m) => m.measurement_set))].map((name, i) => ({
    name,
    stroke: CHART_COLOURS[i % CHART_COLOURS.length],
    strokeDasharray: PATTERNS[i % PATTERNS.length],
  }))
  const frequencies = [...new Set(measurements.map((m) => m.frequency_hz))].sort((a, b) => a - b)
  const rowsOf = (value: (m: LabMeasurementPoint) => number | null) =>
    frequencies.map((f) => {
      const row: Row = { frequency_hz: f }
      for (const m of measurements) {
        const v = m.frequency_hz === f ? value(m) : null
        if (v != null) row[m.measurement_set] = v
      }
      return row
    })
  const measured = (rows: Row[]) => curves.filter((c) => rows.some((row) => c.name in row))
  const magnitude = rowsOf((m) => m.magnitude_db)
  const phase = rowsOf((m) => m.phase_deg)
  const phaseCurves = measured(phase)

  return (
    <div className="space-y-8">
      <Plot title="Magnitude (dB) against frequency (Hz)" unit="dB" data={magnitude} curves={measured(magnitude)} />
      {phaseCurves.length > 0 && <Plot title="Phase (degrees) against frequency (Hz)" unit="degrees" data={phase} curves={phaseCurves} />}
    </div>
  )
}
