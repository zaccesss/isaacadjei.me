import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

vi.stubEnv("LASTFM_API_KEY", "test-key")
const held = vi.hoisted(() => new Map<string, unknown>())
const redis = vi.hoisted(() => ({
  mget: vi.fn(async (...keys: string[]) => keys.map((k) => held.get(k) ?? null)),
  set: vi.fn(async (k: string, v: unknown) => { held.set(k, v); return "OK" }),
}))
vi.mock("@/lib/core/redis", () => ({ redis }))
const { genreKey, genresByPlays, getListenersForArtists, getTagsForArtists, mergeGenreTags } = await import("@/lib/integrations/lastfm")

const tag = (name: string, count: number) => ({ name, count })

beforeEach(() => {
  held.clear()
  redis.mget.mockClear()
  redis.set.mockClear()
  vi.stubGlobal("fetch", vi.fn(async (url: string) => {
    const q = new URL(url).searchParams
    const artist = q.get("artist") ?? ""
    if (artist === "Down") return { ok: false, status: 500, json: async () => ({}) }
    if (q.get("method") === "artist.getinfo") return { ok: true, json: async () => ({ artist: { stats: { listeners: "120500" } } }) }
    return { ok: true, json: async () => ({ toptags: { tag: [tag("Hip-Hop", 100), tag("hip hop", 80), tag("seen live", 60), tag("British", 50), tag("grime", 40)] } }) }
  }))
})
afterEach(() => vi.unstubAllGlobals())

describe("genresByPlays", () => {
  it("shares each artist's plays over its genres by strength so the parts add up to real plays", () => {
    const out = genresByPlays([{ plays: 100, tags: [tag("rap", 75), tag("grime", 25)] }, { plays: 60, tags: [tag("grime", 50)] }])
    expect(out).toEqual([{ genre: "grime", plays: 85 }, { genre: "rap", plays: 75 }])
    expect(out.reduce((n, g) => n + g.plays, 0)).toBe(160)
  })

  it("folds spellings of one genre together under the most used one", () => {
    expect(genresByPlays([{ plays: 10, tags: [tag("hip-hop", 20)] }, { plays: 30, tags: [tag("Hip Hop", 90)] }])).toEqual([{ genre: "Hip Hop", plays: 40 }])
    expect(genreKey("afrobeats")).toBe(genreKey("afrobeat"))
    expect(genreKey("rnb")).toBe("rnb")
  })

  it("leaves out an artist with no genres and never divides by nothing", () => {
    expect(genresByPlays([{ plays: 50, tags: [] }, { plays: 50, tags: [tag("rap", 0)] }])).toEqual([])
  })
})

describe("mergeGenreTags", () => {
  it("joins two sources and keeps the stronger of one genre", () => {
    expect(mergeGenreTags([tag("hip hop", 3)], [tag("Hip-Hop", 100), tag("grime", 40)])).toEqual([tag("Hip-Hop", 100), tag("grime", 40)])
  })
})

describe("asking about many artists", () => {
  it("reads the store once for all of them and asks Last.fm only for the rest", async () => {
    held.set("lastfm:tags:dave", [tag("rap", 100)])
    const out = await getTagsForArtists(["Dave", "Giggs", "Down", "Dave"])
    expect(redis.mget).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledTimes(2)
    expect(out.Dave).toEqual([tag("rap", 100)])
    expect(out.Giggs).toEqual([tag("hip-hop", 100), tag("grime", 40)])
    expect(out.Down).toEqual([])
  })

  it("keeps an answer for a week and never keeps a failure", async () => {
    await getListenersForArtists(["Giggs", "Down"])
    expect(redis.set).toHaveBeenCalledTimes(1)
    expect(redis.set).toHaveBeenCalledWith("lastfm:listeners:giggs", 120500, { ex: 7 * 86_400 })
  })

  it("asks nothing for an empty list", async () => {
    expect(await getListenersForArtists([])).toEqual({})
    expect(redis.mget).not.toHaveBeenCalled()
  })
})
