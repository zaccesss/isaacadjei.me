"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Laptop, Wifi, WifiOff, GitBranch, Monitor, ExternalLink, Zap } from "lucide-react"
import { FaGithub as Github } from "react-icons/fa6"
import SpotifyBars from "@/components/shared/live/SpotifyBars"
import { SiPlaystation, SiDiscord, SiSpotify } from "react-icons/si"
import { cn } from "@/lib/utils"
import { SPOTIFY_PROFILE_URL } from "@/lib/constants"
import { DISCORD_PROFILE_ID, DISCORD_USER_ID } from "@/lib/site-config"
import { schedule, useLiveMode } from "@/hooks/use-live-polling"

interface LastPlayed {
  track: string
  artist: string
  albumArt: string | null
  type: "track" | "episode"
}

interface SpotifyData {
  playing: boolean
  paused: boolean
  type?: "track" | "episode"
  track?: string
  artist?: string
  albumArt?: string
  url?: string
  progressMs?: number
  durationMs?: number
  device?: string | null
  tempo?: { bpm: number; energy: number | null } | null
  lastPlayed?: LastPlayed | null
}

interface MacbookData {
  battery: number | null
  charging: boolean | null
  lastSeen: string | null
  device: string | null
  countryCode: string | null
  timezone: string
  weatherCondition: string | null
  weatherEmoji: string | null
  tempC: number | null
}

interface LenovoData {
  battery: number | null
  charging: boolean | null
  lastSeen: string | null
  device: string | null
}

interface GamingPCData {
  online: boolean
  lastSeen: string | null
  gpu: number | null
  cpu: number | null
  currentGame: string | null
  gameImage: string | null
  lastGame: string | null
  lastGameImage: string | null
  device: string | null
}

interface GithubData {
  repo: string | null
  relativeTime: string | null
}

interface PS5Data {
  online: boolean
  busy: boolean
  lastSeen: string | null
  status: string
  game: string | null
  gameImage: string | null
  lastGame: string | null
  lastGameImage: string | null
}

interface LanyardActivity {
  type: number
  name: string
  details?: string
  state?: string
  timestamps?: { start?: number; end?: number }
  assets?: { large_image?: string; large_text?: string; small_image?: string; small_text?: string }
  application_id?: string
  verb?: string
}

interface LanyardData {
  discord_status: "online" | "idle" | "dnd" | "offline"
  activities: LanyardActivity[]
  active_on_discord_desktop: boolean
}

const GPC_SPARK_SAMPLES = 16

function activityIconUrl(activity: LanyardActivity): string | null {
  const img = activity.assets?.large_image
  if (!img) return null
  if (img.startsWith("mp:external/")) {
    return `https://media.discordapp.net/external/${img.slice("mp:external/".length)}`
  }
  if (img.startsWith("spotify:")) {
    return `https://i.scdn.co/image/${img.slice("spotify:".length)}`
  }
  if (activity.application_id) {
    return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${img}.png`
  }
  return null
}

function activitySmallIconUrl(activity: LanyardActivity): string | null {
  const img = activity.assets?.small_image
  if (!img) return null
  if (img.startsWith("mp:external/")) {
    return `https://media.discordapp.net/external/${img.slice("mp:external/".length)}`
  }
  if (activity.application_id) {
    return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${img}.png`
  }
  return null
}

const STATUS_COLOR: Record<string, string> = {
  online: "bg-green-500",
  idle:   "bg-yellow-500",
  dnd:    "bg-red-500",
}

function formatMs(ms: number): string {
  const s = Math.floor(ms / 1000)
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
  return `${m}:${String(sec).padStart(2, "0")}`
}

function relativeLastSeen(ts: string | null, onlineThresholdMins = 1): { text: string; online: boolean } {
  if (!ts) return { text: "offline", online: false }
  const mins = Math.floor((Date.now() - new Date(ts).getTime()) / 60000)
  if (mins < onlineThresholdMins) return { text: "online", online: true }
  const days = Math.floor(mins / 1440)
  if (days < 1) return { text: "last seen today", online: false }
  return { text: `last seen ${days}d ago`, online: false }
}

function isStale(ts: string | null): boolean {
  if (!ts) return true
  return Date.now() - new Date(ts).getTime() > 5 * 60 * 1000
}

function laptopName(device: string | null, online: boolean): string {
  if (!device || !online) return "ThinkPad"
  if (device.endsWith("-WIN")) return "ThinkPad - Windows"
  if (device.endsWith("-FED")) return "ThinkPad - Fedora"
  return "ThinkPad"
}

function currentTime(tz: string): string {
  return new Date().toLocaleTimeString("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })
}

function currentTzLabel(tz: string): string {
  return (
    new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      timeZoneName: "short",
    })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT"
  )
}

function countryName(code: string | null): string {
  if (!code) return "United Kingdom"
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? "United Kingdom"
  } catch {
    return "United Kingdom"
  }
}

function BatteryGauge({ level, charging }: { level: number; charging: boolean }) {
  const pct = Math.max(0, Math.min(100, level))
  const fill = pct <= 20 ? "bg-red-500" : pct < 30 ? "bg-amber-500" : "bg-primary"
  const levelWords = pct <= 20 ? "Battery low" : pct < 60 ? "Battery about half" : "Battery high"
  const words = charging ? `${levelWords}, charging` : levelWords
  return (
    <span className="ml-auto inline-flex items-center shrink-0" role="img" aria-label={words} title={words}>
      <span className="relative h-3 w-[22px] rounded-[3px] border border-muted-foreground/50 p-[1.5px]">
        <span className={cn("block h-full rounded-[1px] transition-[width] duration-700", fill)} style={{ width: `${Math.max(pct, 8)}%` }} />
        {charging && (
          <Zap className="absolute inset-0 m-auto h-2.5 w-2.5 fill-white text-black/70" strokeWidth={2.25} aria-hidden="true" />
        )}
      </span>
      <span className="h-1.5 w-[2px] rounded-r-[1px] bg-muted-foreground/50" />
    </span>
  )
}

function Sparkline({ data }: { data: number[] }) {
  const VW = 100
  const VH = 14
  const pts = data.length === 0 ? [0, 0] : data.length === 1 ? [data[0], data[0]] : data
  const step = VW / (pts.length - 1)
  const coords = pts.map((v, i) => {
    const clamped = Math.max(0, Math.min(100, v))
    return [i * step, VH - (clamped / 100) * VH] as const
  })
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(2)}`).join(" ")
  const area = `0,${VH} ${line} ${VW},${VH}`
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" className="block h-3.5 w-full overflow-visible" aria-hidden>
      <polygon points={area} fill="currentColor" fillOpacity={0.15} />
      <polyline
        points={line}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export default function LiveStatusCards({ alwaysShowDiscord = false }: { alwaysShowDiscord?: boolean }) {
  const [time, setTime] = useState("")
  const [tz, setTz] = useState("")
  const [spotify, setSpotify] = useState<SpotifyData>({ playing: false, paused: false })
  const [mac, setMac] = useState<MacbookData>({
    battery: null, charging: null, lastSeen: null, device: null,
    countryCode: null, timezone: "Europe/London",
    weatherCondition: null, weatherEmoji: null, tempC: null,
  })
  const [lenovo, setLenovo] = useState<LenovoData>({ battery: null, charging: null, lastSeen: null, device: null })
  const [gamingPC, setGamingPC] = useState<GamingPCData>({ online: false, lastSeen: null, gpu: null, cpu: null, currentGame: null, gameImage: null, lastGame: null, lastGameImage: null, device: null })
  const [gpcHistory, setGpcHistory] = useState<{ cpu: number; gpu: number }[]>([])
  const lastGpcSampleRef = useRef<string | null>(null)
  const [github, setGithub] = useState<GithubData>({ repo: null, relativeTime: null })
  const [ps5Data, setPs5Data] = useState<PS5Data>({ online: false, busy: false, lastSeen: null, status: "Offline", game: null, gameImage: null, lastGame: null, lastGameImage: null })
  const [lanyard, setLanyard] = useState<LanyardData | null>(null)
  const [liveProgressMs, setLiveProgressMs] = useState(0)

  useEffect(() => {
    const tick = () => {
      setTime(currentTime(mac.timezone))
      setTz(currentTzLabel(mac.timezone))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [mac.timezone])

  const rootRef = useRef<HTMLDivElement>(null)
  const mode = useLiveMode(rootRef)
  const [socketUp, setSocketUp] = useState(false)
  const lastSpotifyPoll = useRef(0)
  const lastSnapshotPoll = useRef(0)

  const pollSpotify = useCallback(async (fresh = false) => {
    try {
      const r = await fetch(fresh ? `/api/spotify?t=${Math.floor(Date.now() / 3000)}` : "/api/spotify")
      if (r.ok) setSpotify(await r.json())
    } catch {}
  }, [])

  const pollSnapshot = useCallback(async () => {
    try {
      const r = await fetch("/api/live-status")
      if (!r.ok) return
      const { macbook, lenovo, gpc, ps5, github, lanyard: l } = await r.json()
      if (macbook) setMac(macbook)
      if (lenovo) setLenovo(lenovo)
      if (gpc) {
        setGamingPC({
          online:        gpc.online,
          lastSeen:      gpc.lastSeen,
          device:        gpc.device,
          cpu:           gpc.cpu,
          gpu:           gpc.gpu,
          currentGame:   gpc.game,
          gameImage:     gpc.gameImage ?? null,
          lastGame:      gpc.lastGame ?? null,
          lastGameImage: gpc.lastGameImage ?? null,
        })
        if (gpc.online && gpc.lastSeen && gpc.lastSeen !== lastGpcSampleRef.current) {
          lastGpcSampleRef.current = gpc.lastSeen
          setGpcHistory((h) => [...h, { cpu: gpc.cpu ?? 0, gpu: gpc.gpu ?? 0 }].slice(-GPC_SPARK_SAMPLES))
        } else if (!gpc.online) {
          lastGpcSampleRef.current = null
          setGpcHistory((h) => (h.length ? [] : h))
        }
      }
      if (ps5) setPs5Data(ps5)
      if (github) setGithub(github)
      if (l?.data) {
        setLanyard(l.data)
      }
    } catch {}
  }, [])

  const watched = mode !== "off"
  useEffect(() => {
    if (!watched) return
    let stopped = false
    let socket: WebSocket | undefined
    let socketBeat: ReturnType<typeof setInterval> | undefined
    let socketRetry: ReturnType<typeof setTimeout> | undefined
    let lastTrackKey: string | null = null
    const closeSocket = () => {
      if (socketBeat) { clearInterval(socketBeat); socketBeat = undefined }
      if (socketRetry) { clearTimeout(socketRetry); socketRetry = undefined }
      const s = socket
      socket = undefined
      if (s) { s.onclose = null; s.close() }
    }
    const openSocket = () => {
      if (socket || stopped) return
      try {
        const ws = new WebSocket("wss://api.lanyard.rest/socket")
        socket = ws
        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(String(ev.data)) as { op: number; d?: { spotify?: { track_id?: string; timestamps?: { start?: number } } | null } }
            if (msg.op === 1) {
              socketBeat = setInterval(() => ws.send(JSON.stringify({ op: 3 })), 30000)
              ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_USER_ID } }))
            } else if (msg.op === 0) {
              const sp = msg.d?.spotify
              const key = sp ? `${sp.track_id}|${sp.timestamps?.start}` : "none"
              if (lastTrackKey !== null && key !== lastTrackKey) void pollSpotify(true)
              lastTrackKey = key
              setSocketUp(true)
            }
          } catch {}
        }
        ws.onclose = () => {
          closeSocket()
          setSocketUp(false)
          if (!stopped && document.visibilityState === "visible") socketRetry = setTimeout(openSocket, 15000)
        }
        ws.onerror = () => ws.close()
      } catch {}
    }
    openSocket()
    return () => {
      stopped = true
      closeSocket()
      setSocketUp(false)
    }
  }, [watched, pollSpotify])

  useEffect(() => {
    if (mode === "off") return
    const spotifyEvery = mode === "live" && !socketUp ? 15_000 : 60_000
    const snapshotEvery = mode === "live" ? 60_000 : 240_000
    const stopSpotify = schedule(() => void pollSpotify(), spotifyEvery, lastSpotifyPoll)
    const stopSnapshot = schedule(() => void pollSnapshot(), snapshotEvery, lastSnapshotPoll)
    return () => {
      stopSpotify()
      stopSnapshot()
    }
  }, [mode, socketUp, pollSpotify, pollSnapshot])

  useEffect(() => {
    const reset = setTimeout(() => {
      setLiveProgressMs(spotify.progressMs ?? 0)
    }, 0)
    if (!spotify.playing) return () => clearTimeout(reset)
    const tick = setInterval(() => {
      setLiveProgressMs((p) => Math.min(p + 250, spotify.durationMs ?? p))
    }, 250)
    return () => {
      clearTimeout(reset)
      clearInterval(tick)
    }
  }, [spotify.playing, spotify.durationMs, spotify.progressMs, spotify.track])

  const { text: seenText, online } = relativeLastSeen(mac.lastSeen, 5)
  const hasTrack = spotify.playing || spotify.paused
  const progress = hasTrack && spotify.durationMs ? liveProgressMs / spotify.durationMs : 0
  const spotifyLabel = spotify.playing
    ? "Currently listening..."
    : "Paused"

  return (
    <div ref={rootRef} className="w-full max-w-md mx-auto space-y-3 text-left">

      <div className="rounded-2xl border border-border/60 bg-card shadow-xs p-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 flex-1 basis-34">
          <p className="text-xs font-medium text-muted-foreground">
            Currently in {countryName(mac.countryCode)}
          </p>
          <p className="text-2xl font-semibold font-mono tabular-nums leading-tight whitespace-nowrap mt-1.5 max-sm:text-xl">
            {time || " "}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">{tz || "local time"}</p>
        </div>
        {(mac.weatherEmoji || mac.weatherCondition || mac.tempC !== null) && (
          <div className="grid max-w-full shrink-0 grid-cols-[auto_auto] items-center gap-x-1.5 gap-y-1">
            <span className="text-2xl leading-none">{mac.weatherEmoji}</span>
            <span className="text-sm font-medium text-foreground/80">{mac.weatherCondition}</span>
            {mac.tempC !== null && (
              <p className="col-start-2 text-xs text-muted-foreground sm:text-right">{mac.tempC}°C</p>
            )}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-border/60 bg-card shadow-xs overflow-hidden">
        {hasTrack ? (
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <SiSpotify className="h-3.5 w-3.5 text-primary shrink-0" />
              <p className="text-xs font-medium text-primary flex-1 truncate">
                {spotifyLabel}
              </p>
              <a
                href={SPOTIFY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify profile"
                className="tap text-muted-foreground hover:text-foreground transition-colors shrink-0"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex items-center gap-3">
              <div className={`relative w-14 h-14 rounded-full shrink-0 ${spotify.playing ? "motion-safe:animate-spin motion-safe:[animation-duration:6s]" : ""}`}>
                <div className="absolute inset-0 rounded-full border-2 border-border/40" />
                {spotify.albumArt ? (
                  <img src={spotify.albumArt} alt="" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-muted-foreground text-lg">♫</div>
                )}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-2.5 h-2.5 rounded-full bg-card/80 border border-border/60" />
                </div>
              </div>
              <div className="flex-1 min-w-0 relative">
                {spotify.url ? (
                  <a
                    href={spotify.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={spotify.track ?? undefined}
                    className="font-semibold text-sm leading-tight hover:underline block truncate max-sm:line-clamp-3 max-sm:whitespace-normal"
                  >
                    {spotify.track}
                  </a>
                ) : (
                  <p title={spotify.track ?? undefined} className="font-semibold text-sm leading-tight truncate max-sm:line-clamp-3 max-sm:whitespace-normal">
                    {spotify.track}
                  </p>
                )}
                <p className="text-xs text-muted-foreground truncate mt-0.5 max-sm:line-clamp-2 max-sm:whitespace-normal">{spotify.artist}</p>
              </div>
              {spotify.paused && (
                <span className="text-xs text-muted-foreground font-mono shrink-0">
                  &#9646;&#9646; paused
                </span>
              )}
            </div>
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className={cn(
                    "h-full w-full origin-left rounded-full transition-transform",
                    spotify.playing ? "bg-primary" : "bg-muted-foreground/40"
                  )}
                  style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>{formatMs(liveProgressMs)}</span>
                {spotify.tempo && <span title="The bars below move at this speed">{spotify.tempo.bpm} BPM</span>}
                <span>{formatMs(spotify.durationMs ?? 0)}</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-lg">
              {spotify.albumArt && (
                <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                  <img src={spotify.albumArt} alt="" className="w-full h-full object-cover blur-2xl scale-110" style={{ opacity: spotify.tempo?.energy != null ? 0.08 + 0.16 * spotify.tempo.energy : 0.13 }} />
                </div>
              )}
              <div className="relative">
                <SpotifyBars
                  playing={spotify.playing}
                  albumArt={spotify.albumArt}
                  bpm={spotify.tempo?.bpm ?? null}
                  energy={spotify.tempo?.energy ?? null}
                />
              </div>
            </div>
          </div>
        ) : spotify.lastPlayed ? (
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <SiSpotify className="h-3.5 w-3.5 text-primary shrink-0" />
              <p className="text-xs font-medium text-muted-foreground flex-1">
                Last played
              </p>
              <a
                href={SPOTIFY_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify profile"
                className="tap text-muted-foreground hover:text-foreground transition-colors shrink-0"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex items-center gap-3">
              {spotify.lastPlayed.albumArt ? (
                <Image
                  src={spotify.lastPlayed.albumArt}
                  alt={spotify.lastPlayed.track}
                  width={56}
                  height={56}
                  sizes="56px"
                  className="rounded-lg shrink-0 shadow-xs grayscale"
                  unoptimized
                />
              ) : (
                <div className="w-14 h-14 rounded-lg bg-muted shrink-0 flex items-center justify-center">
                  <span className="text-2xl">♫</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm leading-tight truncate max-sm:line-clamp-3 max-sm:whitespace-normal">{spotify.lastPlayed.track}</p>
                <p className="text-xs text-muted-foreground truncate mt-0.5 max-sm:line-clamp-2 max-sm:whitespace-normal">{spotify.lastPlayed.artist}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
              <span className="text-muted-foreground text-lg">♫</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <SiSpotify className="h-3 w-3 text-primary shrink-0" />
                <p className="text-xs font-medium text-muted-foreground">
                  Spotify
                </p>
                <a
                  href={SPOTIFY_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Spotify profile"
                  className="ml-auto tap text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <p className="text-sm text-muted-foreground">I&apos;m not playing anything right now</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 items-start max-xs:grid-cols-1">

        <div className="rounded-2xl border border-border/60 bg-card shadow-xs p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Laptop className={cn("h-4 w-4 shrink-0", online ? "text-foreground" : "text-muted-foreground")} />
            <p className={cn("text-xs font-semibold truncate", online ? "" : "text-muted-foreground")}>MacBook Air</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              {online ? (
                <Wifi className="h-3 w-3 text-primary shrink-0" />
              ) : (
                <WifiOff className="h-3 w-3 text-muted-foreground shrink-0" />
              )}
              <span className={cn("text-xs", online ? "text-primary" : "text-muted-foreground")}>
                {seenText}
              </span>
              {mac.battery !== null && <BatteryGauge level={mac.battery} charging={mac.charging === true && !isStale(mac.lastSeen)} />}
            </div>
          </div>
        </div>

        {(() => {
          const { text: lSeenText, online: lOnline } = relativeLastSeen(lenovo.lastSeen, 5)
          return (
            <div className="rounded-2xl border border-border/60 bg-card shadow-xs p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Laptop className={cn("h-4 w-4 shrink-0", lOnline ? "text-foreground" : "text-muted-foreground")} />
                <p className={cn("text-xs font-semibold truncate", lOnline ? "" : "text-muted-foreground")}>{laptopName(lenovo.device, lOnline)}</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  {lOnline ? (
                    <Wifi className="h-3 w-3 text-primary shrink-0" />
                  ) : (
                    <WifiOff className="h-3 w-3 text-muted-foreground shrink-0" />
                  )}
                  <span className={cn("text-xs", lOnline ? "text-primary" : "text-muted-foreground")}>
                    {lSeenText}
                  </span>
                  {lenovo.battery !== null && <BatteryGauge level={lenovo.battery} charging={lenovo.charging === true && !isStale(lenovo.lastSeen)} />}
                </div>
              </div>
            </div>
          )
        })()}

        {(() => {
          const { text: gSeenText, online: gOnline } = relativeLastSeen(gamingPC.lastSeen, 4)
          return (
            <div className="rounded-2xl border border-border/60 bg-card shadow-xs p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Monitor className={cn("h-4 w-4 shrink-0", gOnline ? "text-foreground" : "text-muted-foreground")} />
                <p className={cn("text-xs font-semibold truncate", gOnline ? "" : "text-muted-foreground")}>Gaming PC</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  {gOnline ? (
                    <Wifi className="h-3 w-3 text-primary shrink-0" />
                  ) : (
                    <WifiOff className="h-3 w-3 text-muted-foreground shrink-0" />
                  )}
                  <span className={cn("text-xs", gOnline ? "text-primary" : "text-muted-foreground")}>
                    {gamingPC.lastSeen ? gSeenText : "offline"}
                  </span>
                </div>
                {gOnline && (
                  <div className="space-y-1 pt-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-9 shrink-0">CPU</span>
                      <span className="text-primary flex-1 min-w-0">
                        <Sparkline data={gpcHistory.map((s) => s.cpu)} />
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground w-10 text-right shrink-0">
                        {gamingPC.cpu !== null ? `${gamingPC.cpu}%` : "n/a"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground w-9 shrink-0">GPU</span>
                      <span className="text-emerald-500 flex-1 min-w-0">
                        <Sparkline data={gpcHistory.map((s) => s.gpu)} />
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground w-10 text-right shrink-0">
                        {gamingPC.gpu !== null ? `${gamingPC.gpu}%` : "n/a"}
                      </span>
                    </div>
                  </div>
                )}
                {gOnline && gamingPC.currentGame && (
                  <div className="flex items-start justify-between gap-2 pt-0.5">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Playing</p>
                      <p className="text-xs font-medium line-clamp-3 wrap-break-word">{gamingPC.currentGame}</p>
                    </div>
                    {gamingPC.gameImage && (
                      <img src={gamingPC.gameImage} alt={gamingPC.currentGame} className="h-10 w-10 rounded shrink-0 object-cover" />
                    )}
                  </div>
                )}
                {!gOnline && gamingPC.lastGame && (
                  <div className="flex items-start justify-between gap-2 pt-0.5">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Last played</p>
                      <p className="text-xs text-muted-foreground line-clamp-3 wrap-break-word">{gamingPC.lastGame}</p>
                    </div>
                    {gamingPC.lastGameImage && (
                      <img src={gamingPC.lastGameImage} alt={gamingPC.lastGame} className="h-10 w-10 rounded shrink-0 object-cover" />
                    )}
                  </div>
                )}
                {!gOnline && !gamingPC.lastSeen && (
                  <p className="text-xs text-muted-foreground">daemon not set up</p>
                )}
              </div>
            </div>
          )
        })()}

        {(() => {
          const { text: pSeenText, online: pOnline } = relativeLastSeen(ps5Data.lastSeen, 5)
          return (
            <div className="rounded-2xl border border-border/60 bg-card shadow-xs p-4 space-y-3">
              <div className="flex items-center gap-2">
                <SiPlaystation className={cn("h-4 w-4 shrink-0", pOnline ? "text-foreground" : "text-muted-foreground")} />
                <p className={cn("text-xs font-semibold truncate", pOnline ? "" : "text-muted-foreground")}>PlayStation 5</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  {pOnline ? (
                    <Wifi className="h-3 w-3 text-primary shrink-0" />
                  ) : (
                    <WifiOff className="h-3 w-3 text-muted-foreground shrink-0" />
                  )}
                  <span className={cn("text-xs", pOnline ? "text-primary" : "text-muted-foreground")}>
                    {ps5Data.lastSeen ? pSeenText : "offline"}
                  </span>
                  {ps5Data.busy && (
                    <>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-amber-500/80 font-medium">Busy</span>
                    </>
                  )}
                </div>
                {ps5Data.online && ps5Data.game ? (
                  <div className="flex items-start justify-between gap-2 pt-0.5">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{ps5Data.status}</p>
                      <p className="text-xs font-medium line-clamp-3 wrap-break-word">{ps5Data.game}</p>
                    </div>
                    {ps5Data.gameImage && (
                      <img
                        src={ps5Data.gameImage}
                        alt={ps5Data.game}
                        className="h-10 w-10 rounded shrink-0 object-cover"
                      />
                    )}
                  </div>
                ) : ps5Data.online && ps5Data.status !== "Online" && ps5Data.status !== "Offline" && ps5Data.status !== "Busy" ? (
                  <p className="text-xs text-muted-foreground">{ps5Data.status}</p>
                ) : null}
                {!ps5Data.online && ps5Data.lastGame && (
                  <div className="flex items-start justify-between gap-2 pt-0.5">
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Last played</p>
                      <p className="text-xs text-muted-foreground line-clamp-3 wrap-break-word">{ps5Data.lastGame}</p>
                    </div>
                    {ps5Data.lastGameImage && (
                      <img
                        src={ps5Data.lastGameImage}
                        alt={ps5Data.lastGame}
                        className="h-10 w-10 rounded shrink-0 object-cover"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })()}

      </div>

      <div className="rounded-2xl border border-border/60 bg-card shadow-xs py-3 px-4 flex items-center gap-2 max-sm:flex-wrap text-sm">
        <Github className="h-4 w-4 text-muted-foreground dark:text-muted-foreground shrink-0" />
        <span className="text-foreground/30 dark:text-foreground/25 select-none">|</span>
        <GitBranch className="h-3.5 w-3.5 text-muted-foreground dark:text-foreground/40 shrink-0" />
        {github.repo ? (
          <>
            <span className="text-xs text-muted-foreground">pushed</span>
            <span className="text-xs font-medium text-foreground/80 truncate max-sm:order-last max-sm:basis-full max-sm:wrap-break-word max-sm:whitespace-normal">
              {github.repo.split("/").map((part, i) => <span key={i}>{i > 0 && <>/<wbr /></>}{part}</span>)}
            </span>
            <div className="flex items-center gap-1.5 shrink-0 ml-auto">
              <span className="text-xs text-muted-foreground">{github.relativeTime}</span>
              <span className="text-foreground/20 dark:text-foreground/15 select-none">|</span>
              <a
                href="https://github.com/zaccesss"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="tap text-muted-foreground hover:text-foreground transition-colors"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </>
        ) : (
          <>
            <span className="text-xs text-muted-foreground">no recent activity</span>
            <a
              href="https://github.com/zaccesss"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="ml-auto tap text-muted-foreground hover:text-foreground transition-colors shrink-0"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
          </>
        )}
      </div>

      {(alwaysShowDiscord || (lanyard && lanyard.discord_status !== "offline")) && (() => {
        const offline = !lanyard || lanyard.discord_status === "offline"
        const richActivities = !offline
          ? lanyard!.activities.filter((a) => a.type !== 4).sort((a, b) => a.type - b.type)
          : []
        const customStatus = !offline ? lanyard!.activities.find((a) => a.type === 4) : null

        const statusLabel = offline
          ? "offline"
          : lanyard!.discord_status === "dnd" ? "do not disturb" : lanyard!.discord_status

        return (
          <div className="rounded-2xl border border-border/60 bg-card shadow-xs p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <SiDiscord className="h-3.5 w-3.5 text-[#5865f2] shrink-0" />
              <span className="text-xs font-semibold">zac</span>
              <div className={cn("h-2 w-2 rounded-full shrink-0 ml-0.5", offline ? "bg-muted-foreground/40" : STATUS_COLOR[lanyard!.discord_status])} />
              <span className="text-xs text-muted-foreground capitalize">{statusLabel}</span>
              <a
                href={`https://discord.com/users/${DISCORD_PROFILE_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord profile"
                className="ml-auto tap text-muted-foreground hover:text-foreground transition-colors shrink-0"
              >
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            {!offline && richActivities.length > 0 && (
              <div className="space-y-2">
                {richActivities.map((activity, i) => {
                  const iconUrl = activityIconUrl(activity)
                  const smallIconUrl = activitySmallIconUrl(activity)
                  return (
                    <div key={i} className={cn("flex gap-2.5", i > 0 && "pt-2 border-t border-border/40")}>
                      {iconUrl && (
                        <div className="relative shrink-0 h-10 w-10">
                          <img
                            src={iconUrl}
                            alt={activity.assets?.large_text ?? activity.name}
                            className="h-10 w-10 rounded object-cover"
                          />
                          {smallIconUrl && (
                            <img
                              src={smallIconUrl}
                              alt={activity.assets?.small_text ?? ""}
                              title={activity.assets?.small_text ?? ""}
                              className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-card object-cover bg-card"
                            />
                          )}
                        </div>
                      )}
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-muted-foreground shrink-0">
                            {activity.verb ?? (activity.type === 2 ? "Listening" : activity.type === 3 ? "Watching" : "Playing")}
                          </span>
                        </div>
                        <p className="text-xs font-medium truncate max-sm:line-clamp-3 max-sm:whitespace-normal">{activity.name}</p>
                        {activity.details && (
                          <p className="text-xs text-muted-foreground truncate max-sm:line-clamp-2 max-sm:whitespace-normal">{activity.details}</p>
                        )}
                        {activity.state && (
                          <p className="text-xs text-muted-foreground truncate max-sm:line-clamp-2 max-sm:whitespace-normal">{activity.state}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
            {!offline && richActivities.length === 0 && customStatus?.state && (
              <p className="text-xs text-muted-foreground truncate max-sm:line-clamp-3 max-sm:whitespace-normal">{customStatus.state}</p>
            )}
            {offline && alwaysShowDiscord && (
              <p className="text-xs text-muted-foreground">
                nothing to show right now
              </p>
            )}
          </div>
        )
      })()}

    </div>
  )
}