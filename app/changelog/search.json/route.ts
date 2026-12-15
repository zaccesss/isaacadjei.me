import { releases } from "@/data/changelog/releases"
import { liveReleases, releaseGroups } from "@/lib/content/archive"
import { writtenDate } from "@/lib/content/archive-dates"

export const dynamic = "force-static"

export type ReleaseIndexRow = { version: string; title: string; date: string; lines: string[] }

export function GET() {
  const rows: ReleaseIndexRow[] = liveReleases(releases).map(row => ({
    version: row.version,
    title: [row.version, row.label && row.label !== "Behind the scenes" ? row.label : ""].filter(Boolean).join(" · "),
    date: writtenDate(row.date),
    lines: releaseGroups(row, true).flatMap(group => group.lines),
  }))
  return Response.json(rows)
}
