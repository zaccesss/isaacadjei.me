import { after, NextResponse } from "next/server"
import { cdnCache } from "@/lib/core/cdn-cache"
import { publicApiLimiter, checkRateLimit, getIp } from "@/lib/core/ratelimit"
import { spotifyGet } from "@/lib/integrations/spotify"
import { getArtistExtras } from "@/lib/stats/music"
import { stripHtmlTags } from "@/lib/content/strip-html-tags"

export const revalidate = 0

const RANGES = ["short_term", "medium_term", "long_term"]

type Images = { url: string }[] | undefined
type Track = { id: string; name: string; duration_ms?: number; artists?: { name: string }[]; album?: { images?: Images; release_date?: string }; external_urls?: { spotify?: string } }
type Artist = { id: string; name: string; images?: Images; external_urls?: { spotify?: string } }
type Show = { id: string; name: string; publisher?: string; description?: string; images?: Images; total_episodes?: number; explicit?: boolean; external_urls?: { spotify?: string } }

const small = (images: Images) => images?.[2]?.url ?? images?.[0]?.url ?? null

export async function GET(req: Request) {
  if (!await checkRateLimit(publicApiLimiter, getIp(req))) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }
  const asked = new URL(req.url).searchParams.get("range") ?? "short_term"
  const range = RANGES.includes(asked) ? asked : "short_term"
  const [topTracks, topArtists, savedShows, allTime] = await Promise.all([
    spotifyGet<{ items: Track[] }>(`/me/top/tracks?time_range=${range}&limit=20`),
    spotifyGet<{ items: Artist[] }>(`/me/top/artists?time_range=${range}&limit=20`),
    spotifyGet<{ items: { added_at: string; show: Show }[] }>("/me/shows?limit=50"),
    spotifyGet<{ items: Track[] }>("/me/top/tracks?time_range=long_term&limit=50"),
  ])
  if (!topTracks && !topArtists && !savedShows && !allTime) {
    return NextResponse.json({ connected: false, tracks: [], artists: [], shows: [], eras: [] }, { headers: cdnCache(300, 0) })
  }

  const extras = await getArtistExtras((topArtists?.items ?? []).map((a) => a.name), after).catch(() => null)
  const tracks = (topTracks?.items ?? []).map((t, i) => ({
    rank: i + 1,
    id: t.id,
    name: t.name,
    artist: t.artists?.map((a) => a.name).join(", ") ?? "",
    albumArt: small(t.album?.images),
    url: t.external_urls?.spotify ?? null,
    duration_ms: t.duration_ms ?? 0,
    releaseDate: t.album?.release_date ?? null,
  }))
  const artists = (topArtists?.items ?? []).map((a, i) => ({
    rank: i + 1,
    name: a.name,
    genres: extras?.[a.name]?.tags.map((t) => t.name) ?? [],
    image: small(a.images),
    url: a.external_urls?.spotify ?? null,
  }))

  const decades = new Map<string, number>()
  for (const t of allTime?.items ?? []) {
    const year = parseInt(t.album?.release_date?.slice(0, 4) ?? "", 10)
    if (Number.isNaN(year)) continue
    const decade = `${Math.floor(year / 10) * 10}s`
    decades.set(decade, (decades.get(decade) ?? 0) + 1)
  }
  const eras = [...decades].map(([decade, count]) => ({ decade, count })).sort((a, b) => a.decade.localeCompare(b.decade))

  const shows = (savedShows?.items ?? []).map(({ added_at, show: s }) => ({
    id: s.id,
    name: s.name,
    publisher: s.publisher ?? null,
    description: s.description ? stripHtmlTags(s.description).slice(0, 120) : null,
    image: s.images?.[0]?.url ?? null,
    totalEpisodes: s.total_episodes ?? 0,
    explicit: s.explicit ?? false,
    url: s.external_urls?.spotify ?? null,
    addedAt: added_at,
  }))

  return NextResponse.json({ connected: true, tracks, artists, shows, eras }, { headers: cdnCache(1800) })
}
