import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const kept = vi.hoisted(() => new Map<string, unknown>())
const redis = vi.hoisted(() => ({
  get: vi.fn(async (k: string) => kept.get(k) ?? null),
  set: vi.fn(async (k: string, v: unknown) => { kept.set(k, v); return "OK" }),
}))
vi.mock("@/lib/core/redis", () => ({ redis }))
const { getSongTempo, readTempo } = await import("@/lib/integrations/song-tempo")

let n = 0
const id = () => `track${String(++n).padStart(17, "0")}`
const answers = (body: unknown, ok = true) => vi.stubGlobal("fetch", vi.fn(async () => ({ ok, status: ok ? 200 : 500, json: async () => body })))

beforeEach(() => { kept.clear(); redis.get.mockClear(); redis.set.mockClear() })
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })

describe("readTempo", () => {
  it("rounds the speed and keeps the energy when it is a share", () => {
    expect(readTempo({ content: [{ tempo: 103.6, energy: 0.72 }] })).toEqual({ bpm: 104, energy: 0.72 })
    expect(readTempo({ content: [{ tempo: 103.6, energy: 7 }] })).toEqual({ bpm: 104, energy: null })
    expect(readTempo({ content: [{ tempo: 90 }] })).toEqual({ bpm: 90, energy: null })
  })
  it("reads no song, no speed and a speed no song has as not known", () => {
    for (const reply of [null, {}, { content: [] }, { content: [{}] }, { content: [{ tempo: 0 }] }, { content: [{ tempo: 900 }] }]) {
      expect(readTempo(reply)).toEqual({ bpm: 0 })
    }
  })
})

describe("getSongTempo", () => {
  it("asks once, then answers from memory", async () => {
    answers({ content: [{ tempo: 120, energy: 0.5 }] })
    const song = id()
    expect(await getSongTempo(song)).toEqual({ bpm: 120, energy: 0.5 })
    expect(await getSongTempo(song)).toEqual({ bpm: 120, energy: 0.5 })
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(redis.set).toHaveBeenCalledWith(`song:tempo:${song}`, { bpm: 120, energy: 0.5 }, { ex: 180 * 86_400 })
  })

  it("keeps a song nobody knows for two weeks only", async () => {
    answers({ content: [] })
    const song = id()
    expect(await getSongTempo(song)).toBeNull()
    expect(redis.set).toHaveBeenCalledWith(`song:tempo:${song}`, { bpm: 0 }, { ex: 14 * 86_400 })
  })

  it("stores nothing when the service is down and asks again after a minute", async () => {
    vi.useFakeTimers({ now: Date.parse("2026-12-24T12:00:00Z") })
    answers({}, false)
    const song = id()
    expect(await getSongTempo(song)).toBeNull()
    expect(await getSongTempo(song)).toBeNull()
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(redis.set).not.toHaveBeenCalled()
    vi.setSystemTime(Date.parse("2026-12-24T12:01:01Z"))
    answers({ content: [{ tempo: 88 }] })
    expect(await getSongTempo(song)).toEqual({ bpm: 88, energy: null })
  })

  it("sends nothing that is not a track id", async () => {
    answers({})
    for (const bad of [null, undefined, "", "short", "../../etc/passwd", "a".repeat(23)]) expect(await getSongTempo(bad)).toBeNull()
    expect(fetch).not.toHaveBeenCalled()
  })
})
