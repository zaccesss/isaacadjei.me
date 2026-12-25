import { redis } from "@/lib/core/redis"
import { supabase } from "@/lib/core/supabase"
import { genresByPlays, getListenersForArtists, getTagsForArtists, mergeGenreTags, type LastfmTag } from "@/lib/integrations/lastfm"
import { getMusicBrainzGenresForArtists, storedMusicBrainzGenres } from "@/lib/integrations/musicbrainz"
import { spotifyGet } from "@/lib/integrations/spotify"

const DAY = 86_400_000

export type MusicTrack = { name: string; artist: string; plays: number; art: string | null; url: string | null; ms: number }
export type MusicArtist = { name: string; plays: number; songs: number; art: string | null }
export type MusicAlbum = { name: string; artist: string; plays: number; songs: number; art: string | null }
export type DayPart = "Morning" | "Afternoon" | "Evening" | "Night"

export type MusicSummary = {
  totals: { plays: number; last30: number; minutes: number; days: number; tracks: number; artists: number; albums: number; first: string | null; last: string | null }
  tracks: MusicTrack[]
  artists: MusicArtist[]
  albums: MusicAlbum[]
  daily: { date: string; count: number }[]
  grid: number[]
  parts: { part: DayPart; artist: string; plays: number }[]
}

const PERIOD_DAYS: Record<string, number> = { "24h": 1, "7d": 7, "30d": 30, "90d": 90, "1y": 365 }
export const musicDays = (period: string | null): number | null =>
  period && Object.hasOwn(PERIOD_DAYS, period) ? PERIOD_DAYS[period] : null

export async function getMusicSummary(days: number | null, howMany = 20): Promise<MusicSummary> {
  const since = new Date(Date.now() - (days ?? 3650) * DAY).toISOString()
  const { data, error } = await supabase.rpc("music_summary", { since, how_many: howMany })
  if (error || !data) throw new Error(`music_summary: ${error?.message ?? "no answer"}`)
  return data as MusicSummary
}

export const hoursOf = (grid: number[]): number[] => Array.from({ length: 24 }, (_, h) => grid.reduce((sum, n, i) => (i % 24 === h ? sum + n : sum), 0))
export const weekdaysOf = (grid: number[]): number[] => Array.from({ length: 7 }, (_, d) => grid.slice(d * 24, d * 24 + 24).reduce((sum, n) => sum + n, 0))

type ArtistCard = { id: string; image: string | null; url: string | null }
type ArtistCards = Record<string, ArtistCard>

const CARDS_KEY = "spotify:artist_cards"

export async function getArtistCards(): Promise<ArtistCards> {
  const held = redis ? await redis.get<{ at: number; cards: ArtistCards }>(CARDS_KEY).catch(() => null) : null
  if (held && Date.now() - held.at < DAY) return held.cards
  type Reply = { items: { id: string; name: string; images?: { url: string }[]; external_urls?: { spotify?: string } }[] }
  const replies = await Promise.all(
    ["long_term", "medium_term", "short_term"].map((range) => spotifyGet<Reply>(`/me/top/artists?time_range=${range}&limit=50`)),
  )
  if (replies.every((r) => r === null)) return held?.cards ?? {}
  const cards: ArtistCards = { ...held?.cards }
  for (const artist of replies.flatMap((r) => r?.items ?? [])) {
    cards[artist.name.toLowerCase()] = {
      id: artist.id,
      image: artist.images?.[2]?.url ?? artist.images?.[0]?.url ?? null,
      url: artist.external_urls?.spotify ?? null,
    }
  }
  if (redis) await redis.set(CARDS_KEY, { at: Date.now(), cards }, { ex: 60 * 60 * 24 * 30 }).catch(() => null)
  return cards
}

const onSpotify = (words: string, kind: "artists" | "albums") => `https://open.spotify.com/search/${encodeURIComponent(words)}/${kind}`

export type ArtistExtra = { image: string | null; url: string; tags: LastfmTag[] }

export async function getArtistExtras(names: string[], later?: (work: () => Promise<unknown>) => void): Promise<Record<string, ArtistExtra>> {
  const [cards, tags] = await Promise.all([getArtistCards(), getTagsForArtists(names)])
  const known = names.flatMap((name) => (cards[name.toLowerCase()] ? [{ id: cards[name.toLowerCase()].id, name }] : []))
  const { genres, missing } = await storedMusicBrainzGenres(known)
  if (missing.length > 0) later?.(() => getMusicBrainzGenresForArtists(missing))
  return Object.fromEntries(names.map((name) => {
    const card = cards[name.toLowerCase()]
    return [name, { image: card?.image ?? null, url: card?.url ?? onSpotify(name, "artists"), tags: mergeGenreTags(genres[name] ?? [], tags[name] ?? []) }]
  }))
}

export type PublicArtist = { name: string; plays: number; songs: number; image: string | null; url: string; genres: string[]; listeners: number | null }
export type PublicMusic = {
  totalPlays: number
  daily: { date: string; count: number }[]
  hourly: number[]
  listDays: number | null
  listFrom: string | null
  tracks: MusicTrack[]
  artists: PublicArtist[]
  albums: (MusicAlbum & { url: string })[]
  genres: { genre: string; plays: number }[]
}

const SHORTEST_LIST = 7

export async function getPublicMusic(period: string | null, later?: (work: () => Promise<unknown>) => void): Promise<PublicMusic> {
  const days = musicDays(period)
  const listDays = days === null ? null : Math.max(days, SHORTEST_LIST)
  const [times, lists] = await Promise.all([
    getMusicSummary(days),
    listDays === days ? null : getMusicSummary(listDays),
  ]).then(([a, b]) => [a, b ?? a])
  const names = lists.artists.map((a) => a.name)
  const [extras, listeners] = await Promise.all([getArtistExtras(names, later), getListenersForArtists(names)])
  return {
    totalPlays: times.totals.plays,
    daily: times.daily,
    hourly: hoursOf(times.grid),
    listDays,
    listFrom: lists.totals.first?.slice(0, 10) ?? null,
    tracks: lists.tracks,
    artists: lists.artists.map((a) => ({
      name: a.name, plays: a.plays, songs: a.songs, image: extras[a.name].image ?? a.art, url: extras[a.name].url,
      genres: extras[a.name].tags.slice(0, 5).map((t) => t.name), listeners: listeners[a.name] ?? null,
    })),
    albums: lists.albums.map((a) => ({ ...a, url: onSpotify(`${a.name} ${a.artist}`, "albums") })),
    genres: genresByPlays(lists.artists.map((a) => ({ plays: a.plays, tags: extras[a.name].tags }))).slice(0, 12),
  }
}
