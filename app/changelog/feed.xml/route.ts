import { releases } from "@/data/changelog/releases"
import { changelogChannel, changelogItems } from "@/lib/content/feeds"
import { rssResponse } from "@/lib/content/rss"
import { cacheUntilMidnight } from "@/lib/time/schedule"

export const dynamic = "force-dynamic"

export function GET(request: Request) {
  return rssResponse(request, changelogChannel, changelogItems(releases), cacheUntilMidnight())
}
