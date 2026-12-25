import Link from "@/components/shared/IntentLink"
import PageHeader from "@/components/layout/PageHeader"
import { releaseOwners, releaseSkip, releaseSources } from "@/data/release-sources"
import {
  allReleases,
  releaseDate,
  releaseMonthKey,
  releaseMonthName,
  releaseStep,
  repoSlug,
  type ListedRelease,
} from "@/lib/integrations/github-releases"
import ReleasesList, { type ReleaseRow } from "./ReleasesList"

export const loadReleases = () => allReleases(releaseOwners, releaseSkip, releaseSources)

function toRows(all: ListedRelease[]): ReleaseRow[] {
  const newer = new Map<string, ListedRelease>()
  const before = new Map<string, string>()
  for (const r of all) {
    const key = r.repo ?? r.name
    const next = newer.get(key)
    if (next) before.set(`${key}@${next.tag}`, r.tag)
    newer.set(key, r)
  }
  return all.flatMap((r) => {
    if (!r.repo) return []
    const step = releaseStep(r.tag, before.get(`${r.repo}@${r.tag}`))
    const month = releaseMonthKey(r.date)
    return [{
      id: `${r.repo}@${r.tag}`,
      name: r.name,
      owner: r.repo.split("/")[0],
      href: r.project ?? `https://github.com/${r.repo}`,
      external: !r.project,
      tag: r.tag,
      from: step ? step.from : r.tag.length,
      kind: step?.kind ?? "",
      url: r.url,
      date: r.date,
      dateText: releaseDate(r.date),
      month,
      monthName: releaseMonthName(month),
      year: Number(month.slice(0, 4)),
      summary: r.summary,
    }]
  })
}

export default async function ReleasesView({ slug }: { slug?: string }) {
  const all = await loadReleases()
  const one = slug ? all.find((r) => r.repo && repoSlug(r.repo) === slug) : undefined
  const rows = toRows(all).filter((r) => !one || r.id.startsWith(`${one.repo}@`))

  return (
    <div className="container max-w-3xl space-y-10 py-24">
      <PageHeader
        title={one ? `Releases of ${one.name}` : "Recent releases"}
        description={
          one ? (
            <>Every release of {one.name}, newest first. Each version links to its release notes on GitHub.</>
          ) : (
            <>
              What I have released lately across my tools and projects, newest first. Each version links to its
              release notes on GitHub.
            </>
          )
        }
      >
        <p className="text-muted-foreground">
          {one ? (
            <><Link href="/releases" className="body-link inline-flex min-h-11 items-center">All releases</Link>.</>
          ) : (
            <>
              This site releases most days, so its versions have their own page:{" "}
              <Link href="/changelog" className="body-link">the changelog</Link>. To install any of these tools, see{" "}
              <Link href="/install" className="body-link">the install page</Link>.
            </>
          )}
        </p>
      </PageHeader>

      {rows.length === 0 ? (
        <p className="text-sm text-muted-foreground">The releases are not loading at the moment. Please try again in a little while.</p>
      ) : (
        <ReleasesList rows={rows} showProjects={!one} />
      )}
    </div>
  )
}
