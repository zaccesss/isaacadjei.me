import { describe, expect, it, vi } from "vitest"

const spotify = vi.hoisted(() => ({ answers: false }))
vi.mock("next/server", async (real) => ({ ...(await real<typeof import("next/server")>()), after: () => {} }))
vi.mock("@/lib/core/ratelimit", () => ({ publicApiLimiter: null, checkRateLimit: async () => true, getIp: () => "" }))
vi.mock("@/lib/integrations/spotify", () => ({ spotifyGet: async () => (spotify.answers ? { items: [] } : null) }))
vi.mock("@/lib/stats/music", () => ({ getArtistExtras: async () => ({}) }))
const { GET } = await import("@/app/api/spotify-top/route")
const ask = async () => {
  const res = await GET(new Request("https://example.com/api/spotify-top"))
  return { connected: (await res.json()).connected, vercel: res.headers.get("Vercel-CDN-Cache-Control") }
}

describe("/api/spotify-top at the edge", () => {
  it("holds a signed-out answer for five minutes with nothing older after it", async () => {
    expect(await ask()).toEqual({ connected: false, vercel: "public, s-maxage=300, stale-while-revalidate=0" })
  })
  it("holds a real answer for half an hour", async () => {
    spotify.answers = true
    expect(await ask()).toMatchObject({ connected: true, vercel: expect.stringContaining("s-maxage=1800") })
  })
})
