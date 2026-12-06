import { loadReleases } from "@/components/releases/ReleasesView"
import { releaseMonthKey } from "@/lib/integrations/github-releases"

export const revalidate = 86400

export async function GET() {
  const all = await loadReleases()
  return Response.json(
    all.filter((r) => r.repo).map((r) => ({
      href: `/releases?q=${encodeURIComponent(`${r.name} ${r.tag}`)}`,
      project: r.name,
      title: `${r.name} ${r.tag}`,
      summary: r.summary ?? "",
      month: releaseMonthKey(r.date),
      words: `${r.name} ${r.repo} ${r.tag} release ${r.summary ?? ""}`.toLowerCase(),
    })),
  )
}
