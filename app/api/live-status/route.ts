import { NextResponse } from "next/server"
import { getLiveSnapshot } from "@/lib/integrations/live-status"
import { cdnCache } from "@/lib/core/cdn-cache"
import { sampleLiveSnapshot } from "@/lib/integrations/live-status-sample"

export async function GET() {
  if (process.env.LIVE_STATUS_SAMPLE === "1") return NextResponse.json(sampleLiveSnapshot())
  const snapshot = await getLiveSnapshot()
  return NextResponse.json(snapshot, { headers: cdnCache(60) })
}
