import { beforeEach, describe, expect, it, vi } from "vitest"

const state = vi.hoisted(() => ({ note: null as unknown, stored: null as unknown, noteFails: false, storeFails: false }))
vi.mock("@/lib/core/redis", () => ({ redis: { get: async () => { if (state.noteFails) throw new Error("down"); return state.note }, set: async () => "OK" } }))
vi.mock("@/lib/core/supabase", () => {
  const q: Record<string, unknown> = {}
  for (const step of ["select", "order", "limit"]) q[step] = () => q
  q.maybeSingle = async () => { if (state.storeFails) throw new Error("down"); return { data: state.stored } }
  return { supabase: { from: () => q } }
})
vi.mock("@/lib/integrations/spotify", () => ({ spotifyToken: async () => null }))

const song = (name: string, at: string) => ({ track_name: name, artist_name: "Someone", album_art: null, played_at: at })
const note = (name: string, at?: string, type = "track") => ({ track: name, artist: "Someone", albumArt: null, type, ...(at ? { at } : {}) })
async function lastPlayed() {
  vi.resetModules()
  const { getSpotify } = await import("@/lib/integrations/live-status")
  return (await getSpotify()).lastPlayed
}

beforeEach(() => { state.note = null; state.stored = null; state.noteFails = false; state.storeFails = false })

describe("the last played song", () => {
  it("comes from the stored history when that is newer than the card's own note", async () => {
    state.note = note("Old", "2026-11-08T10:00:00Z")
    state.stored = song("New", "2026-12-22T21:05:00Z")
    expect((await lastPlayed())?.track).toBe("New")
  })

  it("comes from the note when the card saw something later, such as a podcast", async () => {
    state.note = note("Episode", "2026-12-23T08:00:00Z", "episode")
    state.stored = song("Song", "2026-12-22T21:05:00Z")
    expect(await lastPlayed()).toMatchObject({ track: "Episode", type: "episode" })
  })

  it("takes a note from before the time was written into it as the older of the two", async () => {
    state.note = note("Stuck since November")
    state.stored = song("New", "2026-12-22T21:05:00Z")
    expect((await lastPlayed())?.track).toBe("New")
  })

  it("still answers when either store is down and says nothing when both are empty", async () => {
    state.noteFails = true
    state.stored = song("New", "2026-12-22T21:05:00Z")
    expect((await lastPlayed())?.track).toBe("New")
    state.noteFails = false
    state.storeFails = true
    state.note = note("Kept")
    expect((await lastPlayed())?.track).toBe("Kept")
    state.storeFails = false
    state.stored = null
    state.note = null
    expect(await lastPlayed()).toBeNull()
  })
})
