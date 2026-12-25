"use client"

import { useEffect, useState } from "react"
import { CalendarHeatmap, BarChart, ChartFrame, RadialClock, Treemap, WordCloud, tableOf, useAnalyticsPeriod } from "@/components/analytics"
import { calendarSummary } from "@/components/stats/chart-data"
import { useMusic } from "@/components/stats/useMusic"
import { Music2 } from "lucide-react"

type EraDatum = { decade: string; count: number }

export default function MusicHistory() {
  const { period } = useAnalyticsPeriod()
  const { loading, music: data } = useMusic(period)
  const [eras, setEras] = useState<EraDatum[]>([])

  useEffect(() => {
    let live = true
    fetch("/api/spotify-top")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { eras?: EraDatum[] } | null) => { if (live) setEras(d?.eras ?? []) })
      .catch(() => {})
    return () => { live = false }
  }, [])

  const daily = data?.daily.map((d) => ({ date: d.date, value: d.count })) ?? []
  const genreRows = (data?.genres ?? []).map((g) => ({ name: g.genre, value: g.plays }))
  const artistWords = (data?.artists ?? []).map((a) => ({ text: a.name, value: a.plays }))
  const eraRows = eras.map((e) => ({ name: e.decade, value: e.count }))

  return (
    <div className="space-y-6 rounded-2xl border border-border/60 bg-card p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music2 aria-hidden className="h-4 w-4 text-muted-foreground" />
          <h2 className="text-base font-semibold">Listening history</h2>
        </div>
        {data && <span className="text-sm tabular-nums text-muted-foreground">{data.totalPlays.toLocaleString("en-GB")} plays</span>}
      </div>

      {loading && (
        <div className="space-y-3" aria-busy="true">
          {[1, 2].map((i) => <div key={i} className="h-32 rounded-xl bg-muted/60" />)}
        </div>
      )}

      {!loading && !data && <p className="text-sm text-muted-foreground">Could not load listening history right now.</p>}

      {!loading && data && (
        <div className="grid gap-6 md:grid-cols-2">
          <ChartFrame className="md:col-span-2" title="Daily plays" unit="plays per day" summary={<span className="sr-only">{calendarSummary(daily, "plays")}</span>}>
            <CalendarHeatmap data={daily} valueLabel="plays" />
          </ChartFrame>
          <ChartFrame title="Listening clock" unit="plays by hour, London time" empty={!data.hourly.some((v) => v > 0)} emptyTitle="No plays in this period">
            <RadialClock hours={data.hourly} valueLabel="plays" height={240} />
          </ChartFrame>
          {genreRows.length > 0 && (
            <ChartFrame title="Genres" unit="plays of my top 20 artists, shared over their genres" table={tableOf(genreRows, ["Genre", "Plays"])}>
              <Treemap data={genreRows} height={240} />
            </ChartFrame>
          )}
          {artistWords.length > 0 && (
            <ChartFrame title="Top artists" unit="bigger means more plays">
              <WordCloud words={artistWords} height={240} valueLabel="plays" />
            </ChartFrame>
          )}
          {eraRows.length > 0 && (
            <ChartFrame title="Top tracks by release decade" unit="my 50 most played of all time, by Spotify's count" table={tableOf(eraRows, ["Decade", "Tracks"])}>
              <BarChart data={eraRows} dataKey="value" xKey="name" height={200} name="Tracks" valueFormatter={(v) => `${v} track${v === 1 ? "" : "s"}`} />
            </ChartFrame>
          )}
        </div>
      )}
    </div>
  )
}
