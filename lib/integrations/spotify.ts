import { supabase } from "@/lib/core/supabase"

const SIGN_IN_KEY = "spotify_tokens"
const TOKEN_URL = "https://accounts.spotify.com/api/token"
const API = "https://api.spotify.com/v1"
const QUIET_MS = 10 * 60_000
const SAY_AGAIN_MS = 6 * 3_600_000

export type SpotifySignIn = { refresh_token: string; authorised_at: string; scope?: string }
type TokenReply = { access_token: string; expires_in: number; refresh_token?: string; scope?: string }
type Refresh = { ok: true; reply: TokenReply } | { ok: false; ended: boolean; why: string }

let access: { token: string; until: number } | null = null
let quietUntil = 0
let ended = false
let lastSaid = 0
let refreshing: Promise<string | null> | null = null
let generation = 0

const keep = (reply: TokenReply) => ({ token: reply.access_token, until: Date.now() + ((reply.expires_in || 3600) - 60) * 1000 })
const kept = () => (access && access.until > Date.now() ? access.token : null)

export function spotifyConfigured(): boolean {
  return Boolean(process.env.SPOTIFY_CLIENT_ID && process.env.SPOTIFY_CLIENT_SECRET)
}

export function replaceSignIn(reply?: TokenReply): void {
  generation++
  refreshing = null
  access = reply ? keep(reply) : null
  quietUntil = 0
  ended = false
  lastSaid = 0
}

export async function readSignIn(): Promise<SpotifySignIn | null> {
  const { data, error } = await supabase.from("config").select("value").eq("key", SIGN_IN_KEY).maybeSingle()
  if (error) throw new Error(`the Spotify sign-in could not be read: ${error.message}`)
  const value = data?.value as Partial<SpotifySignIn> | null | undefined
  return value?.refresh_token && value.authorised_at ? (value as SpotifySignIn) : null
}

export async function writeSignIn(signIn: SpotifySignIn): Promise<boolean> {
  const { error } = await supabase
    .from("config")
    .upsert({ key: SIGN_IN_KEY, value: signIn, updated_at: new Date().toISOString() }, { onConflict: "key" })
  if (error) console.error("[spotify] the sign-in could not be saved:", error.message)
  return !error
}

async function renewSignIn(old: SpotifySignIn, refreshToken: string): Promise<void> {
  const { error } = await supabase
    .from("config")
    .update({ value: { ...old, refresh_token: refreshToken }, updated_at: new Date().toISOString() })
    .eq("key", SIGN_IN_KEY)
    .eq("value->>authorised_at", old.authorised_at)
  if (error) console.error("[spotify] the renewed sign-in could not be saved:", error.message)
}

export async function askForToken(body: Record<string, string>): Promise<Refresh> {
  try {
    const res = await fetch(TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`)}`,
      },
      body: new URLSearchParams(body),
      signal: AbortSignal.timeout(8000),
    })
    if (res.ok) {
      const reply = (await res.json()) as TokenReply | null
      return reply?.access_token ? { ok: true, reply } : { ok: false, ended: false, why: "an answer without a token" }
    }
    const reply = (await res.json().catch(() => ({}))) as { error?: string }
    return { ok: false, ended: reply.error === "invalid_grant", why: `${res.status} ${reply.error ?? "no reason given"}` }
  } catch (e) {
    return { ok: false, ended: false, why: e instanceof Error ? e.name : "no answer" }
  }
}

export async function spotifyToken(): Promise<string | null> {
  if (!spotifyConfigured()) return null
  const token = kept()
  if (token) return token
  if (quietUntil > Date.now()) return null
  if (!refreshing) {
    const mine = refresh().finally(() => {
      if (refreshing === mine) refreshing = null
    })
    refreshing = mine
  }
  return refreshing
}

async function refresh(): Promise<string | null> {
  const mine = generation
  let unread = false
  const stored = await readSignIn().catch((e: Error) => {
    unread = true
    console.warn(`[spotify] ${e.message}`)
    return null
  })
  const tries = [...new Set([stored?.refresh_token, process.env.SPOTIFY_REFRESH_TOKEN].filter((t): t is string => Boolean(t)))]
  if (tries.length === 0) return kept()

  let refused = false
  let storedRefused = false
  let why = ""
  for (const token of tries) {
    const isStored = token === stored?.refresh_token
    const result = await askForToken({ grant_type: "refresh_token", refresh_token: token })
    if (mine !== generation) return kept()
    if (result.ok) {
      access = keep(result.reply)
      ended = storedRefused
      const next = result.reply.refresh_token
      if (stored && isStored && next && next !== token) await renewSignIn(stored, next)
      return result.reply.access_token
    }
    refused ||= result.ended
    storedRefused ||= isStored && result.ended
    why = result.why
  }
  ended = stored ? storedRefused : refused && !unread
  quietUntil = Date.now() + QUIET_MS
  if (ended && Date.now() - lastSaid > SAY_AGAIN_MS) {
    lastSaid = Date.now()
    console.error(`[spotify] the sign-in has ended (${why}) so a new one is needed`)
  } else if (!ended) {
    console.warn(`[spotify] no token: ${why}`)
  }
  return null
}

export async function signInWorks(): Promise<"yes" | "ended" | "no answer"> {
  const before = access
  const mine = generation
  access = null
  quietUntil = 0
  const token = await spotifyToken()
  if (ended) return "ended"
  if (token) return "yes"
  if (mine === generation) access ??= before
  return "no answer"
}

export async function spotifyGet<T>(path: string): Promise<T | null> {
  const token = await spotifyToken()
  if (!token) return null
  try {
    const res = await fetch(`${API}${path}`, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(8000) })
    if (res.ok && res.status !== 204) return (await res.json()) as T
    if (res.status === 401) access = null
    if (res.status !== 204) console.warn(`[spotify] ${path.split("?")[0]} answered ${res.status}`)
  } catch (e) {
    console.warn(`[spotify] ${path.split("?")[0]} did not answer:`, e instanceof Error ? e.name : "error")
  }
  return null
}
