import { after, NextResponse } from "next/server"
import { cdnCache } from "@/lib/core/cdn-cache"
import { publicApiLimiter, checkRateLimit, getIp } from "@/lib/core/ratelimit"
import { getPublicMusic } from "@/lib/stats/music"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  if (!await checkRateLimit(publicApiLimiter, getIp(req))) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }
  try {
    const music = await getPublicMusic(new URL(req.url).searchParams.get("period"), after)
    return NextResponse.json(music, { headers: cdnCache(1800, 3600) })
  } catch (e) {
    console.error("[music-history]", e instanceof Error ? e.message : "error")
    return NextResponse.json({ error: "Unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } })
  }
}
