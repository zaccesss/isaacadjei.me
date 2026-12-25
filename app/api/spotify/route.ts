import { NextResponse } from "next/server"
import { getSpotify } from "@/lib/integrations/live-status"
import { cdnCache } from "@/lib/core/cdn-cache"
import { sampleSpotify } from "@/lib/integrations/live-status-sample"

export async function GET() {
  if (process.env.LIVE_STATUS_SAMPLE === "1") return NextResponse.json(sampleSpotify())
  return NextResponse.json(await getSpotify(), { headers: cdnCache(15) })
}
