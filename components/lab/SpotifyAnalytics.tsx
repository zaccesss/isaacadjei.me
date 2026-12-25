"use client"

import { useState } from "react"
import { SiSpotify } from "react-icons/si"
import { PieChart, useAnalyticsPeriod } from "@/components/analytics"
import { useMusic } from "@/components/stats/useMusic"
import type { PublicArtist } from "@/lib/stats/music"
import { dayName } from "@/lib/stats/stats-helpers"
import { chartVar } from "@/lib/ui/chart-palette"
import { dotList } from "@/lib/ui/labels"
import { cn } from "@/lib/utils"

const TABS = ["tracks", "artists", "albums", "genres"] as const
type Tab = (typeof TABS)[number]

const BAR = chartVar("chart-1")

const plays = (n: number) => `${n.toLocaleString("en-GB")} ${n === 1 ? "play" : "plays"}`
const people = (n: number) => (n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1000 ? `${Math.round(n / 1000)}K` : `${n}`)

function length(ms: number): string {
  const s = Math.round(ms / 1000)
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`
}

function windowWords(days: number | null, from: string | null): string {
  const start = from ? `, since ${dayName(from)}` : ""
  if (days === null) return `Every play${start}`
  const short = from !== null && Date.now() - Date.parse(`${from}T12:00:00Z`) < (days - 2) * 86_400_000
  return `${days === 365 ? "Last year" : `Last ${days} days`}${short ? start : ""}`
}

function Row({ rank, name, detail, image, round, url, count, max }: { rank: number; name: string; detail: string; image: string | null; round?: boolean; url: string | null; count: number; max: number }) {
  const shape = round ? "rounded-full" : "rounded"
  const inner = (
    <>
      <span className="w-5 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{rank}</span>
      {image ? <img src={image} alt="" loading="lazy" className={cn("h-9 w-9 shrink-0 object-cover", shape)} /> : <span aria-hidden className={cn("h-9 w-9 shrink-0 bg-muted", shape)} />}
      <span className="min-w-0 flex-1">
        <span className="block break-words text-sm font-medium leading-tight transition-colors group-hover:text-foreground">{name}</span>
        {detail && <span className="block break-words text-[13px] text-muted-foreground">{detail}</span>}
      </span>
      <span aria-hidden className="hidden h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-muted sm:block">
        <span className="block h-full rounded-full" style={{ width: `${Math.max(3, (count / max) * 100)}%`, backgroundColor: BAR }} />
      </span>
      <span className="w-12 shrink-0 text-right text-sm tabular-nums text-muted-foreground">{count.toLocaleString("en-GB")}<span className="sr-only"> {count === 1 ? "play" : "plays"}</span></span>
    </>
  )
  const cls = "group flex min-h-11 items-center gap-2.5 rounded-lg px-1.5 py-1"
  return (
    <li>
      {url ? <a href={url} target="_blank" rel="noopener noreferrer" className={cn(cls, "transition-colors hover:bg-muted/40")}>{inner}</a> : <div className={cls}>{inner}</div>}
    </li>
  )
}

function Reach({ artists }: { artists: PublicArtist[] }) {
  const known = artists.flatMap((a, i) => (a.listeners ? [{ name: a.name, rank: i + 1, listeners: a.listeners }] : []))
  if (known.length < 3) return null
  const log = (n: number) => Math.log10(Math.max(10, n))
  const least = Math.min(...known.map((a) => log(a.listeners)))
  const span = Math.max(...known.map((a) => log(a.listeners))) - least || 1
  const most = Math.max(...known.map((a) => a.listeners))
  return (
    <>
      <div className="space-y-1.5 border-t border-border/40 pt-3">
        <p className="text-sm font-semibold text-muted-foreground">How mainstream are my artists</p>
        <div className="relative mx-1.5 h-20" aria-hidden>
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
          {known.map((a, i) => (
            <div key={a.name} title={`${a.name}, ${people(a.listeners)} listeners`} className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-card" style={{ left: `${((log(a.listeners) - least) / span) * 100}%`, top: `calc(50% + ${((i % 3) - 1) * 13}px)`, backgroundColor: BAR }} />
          ))}
          <span className="absolute bottom-0 left-0 text-[13px] text-muted-foreground">Underground</span>
          <span className="absolute bottom-0 right-0 text-[13px] text-muted-foreground">Mainstream</span>
        </div>
      </div>
      <div className="space-y-1.5 border-t border-border/40 pt-3">
        <p className="text-sm font-semibold text-muted-foreground">Listeners on Last.fm, my top 10</p>
        <ul className="space-y-1">
          {known.slice(0, 10).map((a) => (
            <li key={a.name} className="grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)_3.25rem] items-center gap-2 text-[13px] text-muted-foreground">
              <span className="truncate" title={a.name}>{a.name}</span>
              <span aria-hidden className="h-2 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full" style={{ width: `${Math.max(1, (a.listeners / most) * 100)}%`, backgroundColor: BAR }} /></span>
              <span className="text-right tabular-nums">{people(a.listeners)}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default function SpotifyAnalytics() {
  const { period } = useAnalyticsPeriod()
  const { loading, music } = useMusic(period)
  const [tab, setTab] = useState<Tab>("tracks")
  const none = <p className="text-sm text-muted-foreground">No plays in this period.</p>

  return (
    <div className="space-y-4 rounded-2xl border border-border/60 bg-card p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <SiSpotify className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            My top picks
          </h2>
          <p className="text-sm text-muted-foreground">{music ? `${windowWords(music.listDays, music.listFrom)}, by number of plays` : "By number of plays"}</p>
        </div>
        <div className="flex flex-wrap gap-1">
          {TABS.map((t) => (
            <button type="button" key={t} aria-pressed={tab === t} onClick={() => setTab(t)} className={cn("relative rounded px-2 py-0.5 text-sm transition-colors after:absolute after:inset-x-0 after:-inset-y-3 after:content-['']", tab === t ? "bg-primary font-medium text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-2" aria-busy="true">{[...Array(5)].map((_, i) => <div key={i} className="h-9 rounded bg-muted/60 motion-safe:animate-pulse" />)}</div>
      ) : !music ? (
        <p role="status" className="text-sm text-muted-foreground">My top picks could not be loaded just now.</p>
      ) : tab === "tracks" ? (
        music.tracks.length === 0 ? none : (
          <ol className="space-y-1">
            {music.tracks.map((t, i) => <Row key={`${t.name}${t.artist}`} rank={i + 1} name={t.name} detail={dotList([t.artist, length(t.ms)])} image={t.art} url={t.url} count={t.plays} max={music.tracks[0].plays} />)}
          </ol>
        )
      ) : tab === "artists" ? (
        music.artists.length === 0 ? none : (
          <div className="space-y-4">
            <ol className="space-y-1">
              {music.artists.map((a, i) => <Row key={a.name} rank={i + 1} name={a.name} detail={a.genres.length > 0 ? dotList(a.genres.slice(0, 3)) : `${a.songs} ${a.songs === 1 ? "song" : "songs"}`} image={a.image} round url={a.url} count={a.plays} max={music.artists[0].plays} />)}
            </ol>
            <Reach artists={music.artists} />
          </div>
        )
      ) : tab === "albums" ? (
        music.albums.length === 0 ? none : (
          <ol className="grid grid-cols-2 gap-x-3 gap-y-4 min-[420px]:grid-cols-3 sm:grid-cols-4">
            {music.albums.slice(0, 12).map((a, i) => (
              <li key={`${a.name}${a.artist}`}>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="group block">
                  {a.art ? <img src={a.art} alt="" loading="lazy" className="aspect-square w-full rounded-lg object-cover" /> : <span aria-hidden className="block aspect-square w-full rounded-lg bg-muted" />}
                  <span className="mt-1.5 block break-words text-sm font-medium leading-tight group-hover:underline"><span className="tabular-nums text-muted-foreground">{i + 1}. </span>{a.name}</span>
                  <span className="block break-words text-[13px] text-muted-foreground">{a.artist}</span>
                  <span className="block text-[13px] tabular-nums text-muted-foreground">{plays(a.plays)}</span>
                </a>
              </li>
            ))}
          </ol>
        )
      ) : music.genres.length === 0 ? (
        <p className="text-sm text-muted-foreground">No genres yet. They come from Last.fm and MusicBrainz, by artist.</p>
      ) : (
        <div className="space-y-3">
          <PieChart data={music.genres.map((g) => ({ name: g.genre, value: g.plays }))} maxSlices={8} valueFormatter={(v) => Math.round(v).toLocaleString("en-GB")} centreLabel="Plays" />
          <p className="text-sm text-muted-foreground">The plays of my top 20 artists, shared over each one&apos;s genres.</p>
        </div>
      )}
    </div>
  )
}
