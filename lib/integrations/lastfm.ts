import { redis } from "@/lib/core/redis"

const LASTFM_API_KEY = process.env.LASTFM_API_KEY
const BASE = "https://ws.audioscrobbler.com/2.0/"

const JUNK_TAGS = new Set([
  "seen live", "favorites", "favourites", "favorite", "favourite", "spotify",
  "my music", "love", "beautiful", "amazing", "best", "awesome", "music",
  "under 2000 listeners", "albums i own", "want to see live",
])

const PLACE_TAGS = new Set([
  "uk", "united kingdom", "england", "english", "britain", "british", "scotland", "scottish",
  "wales", "welsh", "ireland", "irish", "france", "french", "germany", "german", "italy", "italian",
  "spain", "spanish", "usa", "america", "american", "canada", "canadian", "australia", "australian",
  "nigeria", "nigerian", "ghana", "ghanaian", "jamaica", "jamaican", "africa", "african", "europe",
  "european", "asia", "asian", "korea", "korean", "japan", "japanese", "china", "chinese", "brazil",
  "brazilian", "mexico", "mexican", "russia", "russian", "india", "indian", "sweden", "swedish",
  "norway", "norwegian", "denmark", "danish", "netherlands", "dutch", "poland", "polish", "portugal",
  "portuguese", "south africa", "south african",
])

export function isJunkTag(name: string): boolean {
  const normalised = name.toLowerCase().trim().replace(/-/g, " ")
  return JUNK_TAGS.has(normalised) || PLACE_TAGS.has(normalised) || normalised.includes("_")
}

export interface LastfmTag { name: string; count: number }

export function genreKey(name: string): string {
  const key = name.toLowerCase().replace(/[\s\-_/&]+/g, "")
  return key.length > 3 ? key.replace(/s$/, "") : key
}

export function mergeGenreTags(...sources: LastfmTag[][]): LastfmTag[] {
  const merged = new Map<string, LastfmTag>()
  for (const tag of sources.flat()) {
    const key = genreKey(tag.name)
    const existing = merged.get(key)
    if (!existing || tag.count > existing.count) merged.set(key, tag)
  }
  return [...merged.values()].sort((a, b) => b.count - a.count)
}

async function askLastfm<T>(method: string, artist: string): Promise<T | null> {
  if (!LASTFM_API_KEY) return null
  try {
    const url = `${BASE}?method=${method}&artist=${encodeURIComponent(artist)}&api_key=${LASTFM_API_KEY}&format=json&autocorrect=1`
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

async function fetchArtistTags(artist: string): Promise<LastfmTag[] | null> {
  const data = await askLastfm<{ toptags?: { tag?: { name: string; count: number }[] } }>("artist.gettoptags", artist)
  if (!data) return null
  const raw = (data.toptags?.tag ?? [])
    .map((t) => ({ name: t.name.toLowerCase().trim(), count: t.count }))
    .filter((t) => t.count > 0 && !isJunkTag(t.name))
  const seen = new Set<string>()
  const tags: LastfmTag[] = []
  for (const t of raw) {
    const k = genreKey(t.name)
    if (seen.has(k)) continue
    seen.add(k)
    tags.push(t)
    if (tags.length >= 5) break
  }
  return tags
}

async function fetchArtistListeners(artist: string): Promise<number | null> {
  const data = await askLastfm<{ artist?: { stats?: { listeners?: string } } }>("artist.getinfo", artist)
  const listeners = Number(data?.artist?.stats?.listeners)
  return Number.isFinite(listeners) && listeners > 0 ? listeners : null
}

async function forArtists<T>(prefix: string, names: string[], ask: (artist: string) => Promise<T | null>): Promise<Record<string, T>> {
  const unique = [...new Set(names.filter(Boolean))]
  if (unique.length === 0) return {}
  const keys = unique.map((name) => `${prefix}:${name.toLowerCase()}`)
  const held = redis ? await redis.mget<(T | null)[]>(...keys).catch(() => []) : []
  const out: Record<string, T> = {}
  await Promise.all(
    unique.map(async (name, i) => {
      const stored = held[i]
      if (stored !== null && stored !== undefined) {
        out[name] = stored
        return
      }
      const answer = await ask(name)
      if (answer === null) return
      out[name] = answer
      if (redis) await redis.set(keys[i], answer, { ex: 60 * 60 * 24 * 7 }).catch(() => null)
    }),
  )
  return out
}

export async function getTagsForArtists(names: string[]): Promise<Record<string, LastfmTag[]>> {
  const tags = await forArtists("lastfm:tags", names, fetchArtistTags)
  return Object.fromEntries(names.map((name) => [name, tags[name] ?? []]))
}

export async function getListenersForArtists(names: string[]): Promise<Record<string, number>> {
  return forArtists("lastfm:listeners", names, fetchArtistListeners)
}

export function genresByPlays(artists: { plays: number; tags: LastfmTag[] }[]): { genre: string; plays: number }[] {
  const totals = new Map<string, { plays: number; display: string; count: number }>()
  for (const { plays, tags } of artists) {
    const strength = tags.reduce((sum, t) => sum + t.count, 0)
    if (strength <= 0) continue
    for (const t of tags) {
      const part = (plays * t.count) / strength
      const key = genreKey(t.name)
      const held = totals.get(key)
      if (!held) totals.set(key, { plays: part, display: t.name, count: t.count })
      else {
        held.plays += part
        if (t.count > held.count) { held.display = t.name; held.count = t.count }
      }
    }
  }
  return [...totals.values()]
    .map(({ display, plays }) => ({ genre: display, plays: Math.round(plays) }))
    .filter((g) => g.plays > 0)
    .sort((a, b) => b.plays - a.plays)
}
