import { beforeEach, describe, expect, it, vi } from "vitest"

const rpc = vi.hoisted(() => vi.fn())
vi.mock("@/lib/core/supabase", () => ({ supabase: { rpc } }))
vi.mock("@/lib/core/redis", () => ({ redis: null }))
vi.mock("@/lib/integrations/spotify", () => ({ spotifyGet: vi.fn(async (path: string) => (path.includes("long_term") ? { items: [{ id: "1", name: "Dave", images: [{ url: "big" }, { url: "mid" }, { url: "small" }], external_urls: { spotify: "https://open.spotify.com/artist/1" } }] } : null)) }))
vi.mock("@/lib/integrations/musicbrainz", () => ({ storedMusicBrainzGenres: async () => ({ genres: {}, missing: [{ id: "1", name: "Dave" }] }), getMusicBrainzGenresForArtists: vi.fn(async () => ({})) }))
vi.mock("@/lib/integrations/lastfm", async (original) => ({
  ...(await original<typeof import("@/lib/integrations/lastfm")>()),
  getTagsForArtists: async (names: string[]) => Object.fromEntries(names.map((n) => [n, n === "Dave" ? [{ name: "rap", count: 100 }] : []])),
  getListenersForArtists: async () => ({ Dave: 900 }),
}))
const { getMusicSummary, getPublicMusic, hoursOf, musicDays, weekdaysOf } = await import("@/lib/stats/music")

const DAY = 86_400_000
const grid = Array.from({ length: 168 }, (_, i) => (i === 0 ? 5 : i === 25 ? 3 : 0))
const summary = (plays: number) => ({
  totals: { plays, last30: 1, minutes: 1, days: 1, tracks: 1, artists: 2, albums: 1, first: "2026-12-17T09:00:00Z", last: null },
  tracks: [{ name: "Song", artist: "Dave", plays: 4, art: "cover", url: null, ms: 1 }],
  artists: [{ name: "Dave", plays: 4, songs: 1, art: "cover" }, { name: "New Name", plays: 2, songs: 1, art: "other" }],
  albums: [{ name: "Album & More", artist: "Dave", plays: 4, songs: 3, art: "cover" }],
  daily: [{ date: "2026-12-24", count: plays }],
  grid,
  parts: [],
})
const daysAsked = () => rpc.mock.calls.map(([, args]) => Math.round((Date.now() - Date.parse((args as { since: string }).since)) / DAY))

beforeEach(() => {
  rpc.mockReset()
  rpc.mockImplementation(async (_: string, args: { since: string }) => ({ data: summary(Math.round((Date.now() - Date.parse(args.since)) / DAY)), error: null }))
})

describe("the periods", () => {
  it("reads the same ones as every other analytics page and anything else as all time", () => {
    expect(["24h", "7d", "30d", "90d", "1y"].map(musicDays)).toEqual([1, 7, 30, 90, 365])
    expect([null, "all", "nonsense"].map(musicDays)).toEqual([null, null, null])
    expect(["constructor", "__proto__", "toString"].map(musicDays)).toEqual([null, null, null])
  })
})

describe("the hour grid", () => {
  it("adds up to the hours of a day and the days of a week from Monday", () => {
    expect(hoursOf(grid).slice(0, 3)).toEqual([5, 3, 0])
    expect(weekdaysOf(grid)).toEqual([5, 3, 0, 0, 0, 0, 0])
  })
})

describe("getMusicSummary", () => {
  it("throws on a fault so it is never read as nothing played", async () => {
    rpc.mockResolvedValue({ data: null, error: { message: "timeout" } })
    await expect(getMusicSummary(7)).rejects.toThrow("timeout")
    rpc.mockResolvedValue({ data: null, error: null })
    await expect(getMusicSummary(7)).rejects.toThrow("no answer")
  })
})

describe("getPublicMusic", () => {
  it("counts one day but lists a week so the page is never a diary of a single day", async () => {
    const out = await getPublicMusic("24h")
    expect(daysAsked()).toEqual([1, 7])
    expect(out.totalPlays).toBe(1)
    expect(out.listDays).toBe(7)
    expect(out.listFrom).toBe("2026-12-17")
  })

  it("reads once for any longer period", async () => {
    await getPublicMusic("30d")
    expect(daysAsked()).toEqual([30])
    rpc.mockClear()
    expect((await getPublicMusic("all")).listDays).toBeNull()
    expect(rpc).toHaveBeenCalledTimes(1)
  })

  it("adds Spotify's picture where it has one and the song's cover and a search link where it does not", async () => {
    const { artists, albums, genres } = await getPublicMusic("30d")
    expect(artists[0]).toEqual({ name: "Dave", plays: 4, songs: 1, image: "small", url: "https://open.spotify.com/artist/1", genres: ["rap"], listeners: 900 })
    expect(artists[1]).toEqual({ name: "New Name", plays: 2, songs: 1, image: "other", url: "https://open.spotify.com/search/New%20Name/artists", genres: [], listeners: null })
    expect(albums[0].url).toBe("https://open.spotify.com/search/Album%20%26%20More%20Dave/albums")
    expect(genres).toEqual([{ genre: "rap", plays: 4 }])
  })

  it("leaves the slow look-ups for after the reply", async () => {
    const later: (() => Promise<unknown>)[] = []
    await getPublicMusic("30d", (work) => later.push(work))
    expect(later).toHaveLength(1)
  })
})
