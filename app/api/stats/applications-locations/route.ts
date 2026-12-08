import { NextResponse } from "next/server"
import { cdnCache } from "@/lib/core/cdn-cache"
import { supabase } from "@/lib/core/supabase"
import { readPaged } from "@/lib/core/supabase-read-all"
import { publicApiLimiter, checkRateLimit, getIp } from "@/lib/core/ratelimit"
import { cityLabel, mergeByLabel, isRemoteLocation } from "@/lib/applications/location-labels"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  if (!await checkRateLimit(publicApiLimiter, getIp(req))) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }

  const { count } = await supabase.from("applications").select("id", { count: "exact", head: true }).eq("archived", false)
  const total = count ?? 0
  const totalPages = Math.max(1, Math.ceil(total / 1000))
  const pages = await Promise.all(
    Array.from({ length: totalPages }, (_, i) =>
      supabase.from("applications").select("location").eq("archived", false).not("location", "is", null).range(i * 1000, i * 1000 + 999),
    ),
  )
  const locations = pages.flatMap((p) => (p.data as { location: string | null }[] | null) ?? [])

  const counts = new Map<string, number>()
  for (const { location } of locations) {
    if (!location) continue
    counts.set(location, (counts.get(location) ?? 0) + 1)
  }

  const geocodes = await readPaged<{ location: string; lat: number | null; lng: number | null; city: string | null; country_code: string | null }>((from, to) => supabase.from("location_geocodes").select("location, lat, lng, city, country_code").order("location").range(from, to))
  const geocodeByLocation = new Map((geocodes ?? []).map((g) => [g.location, g]))

  const rawPoints = Array.from(counts.entries())
    .map(([location, count]) => {
      const g = geocodeByLocation.get(location)
      if (!g || g.lat == null || g.lng == null) return null
      return { location: cityLabel(location, g), lat: g.lat, lng: g.lng, count }
    })
    .filter((p): p is { location: string; lat: number; lng: number; count: number } => p !== null)
  const points = mergeByLabel(rawPoints)

  let remoteCount = 0
  for (const [location, count] of counts) {
    if (isRemoteLocation(location)) remoteCount += count
  }

  return NextResponse.json(
    { total, points, remoteCount },
    { headers: cdnCache(1800, 3600) },
  )
}
