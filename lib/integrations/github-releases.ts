export type LatestRelease = { tag: string; date: string; url: string }

export async function latestRelease(repo: string): Promise<LatestRelease | null> {
  const token = process.env.GITHUB_PUBLIC_PAT
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      next: { revalidate: 86400 },
    })
    if (!res.ok) return null
    const r = (await res.json()) as { tag_name: string; published_at: string; html_url: string }
    return { tag: r.tag_name, date: r.published_at, url: r.html_url }
  } catch {
    return null
  }
}

export const releaseDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" })

export type RepoRelease = { tag: string; date: string; url: string; summary?: string }

export async function recentReleases(repo: string, limit = 10): Promise<RepoRelease[]> {
  const token = process.env.GITHUB_PUBLIC_PAT
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=${limit}`, {
      headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      next: { revalidate: 86400 },
    })
    if (!res.ok) return []
    const list = (await res.json()) as { tag_name: string; published_at: string | null; html_url: string; draft: boolean; body?: string | null }[]
    return list
      .filter((r) => !r.draft && r.published_at)
      .map((r) => ({ tag: r.tag_name, date: r.published_at as string, url: r.html_url, summary: releaseSummary((r.body ?? "").slice(0, 600)) }))
  } catch {
    return []
  }
}

export type ListedRelease = RepoRelease & { name: string; project?: string; repo?: string }

export const releaseMonthKey = (iso: string) =>
  new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "2-digit", timeZone: "Europe/London" }).slice(0, 7)

export const releaseMonthName = (key: string) =>
  new Date(`${key}-15T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "Europe/London" })

export function sortReleases<T extends { date: string }>(all: T[]): T[] {
  return all
    .map((r, i) => ({ r, i }))
    .sort((a, b) => b.r.date.localeCompare(a.r.date) || a.i - b.i)
    .map((x) => x.r)
}

export function groupByMonth<T extends { date: string }>(sorted: T[]): { month: string; releases: T[] }[] {
  const groups: { month: string; releases: T[] }[] = []
  for (const r of sorted) {
    const month = releaseMonthKey(r.date)
    const last = groups[groups.length - 1]
    if (last && last.month === month) last.releases.push(r)
    else groups.push({ month, releases: [r] })
  }
  return groups
}

export function groupReleases(all: ListedRelease[], limit: number): { month: string; releases: ListedRelease[] }[] {
  return groupByMonth(sortReleases(all).slice(0, limit))
}

export const pageCount = (total: number, size: number) => Math.max(1, Math.ceil(total / size))

export function pageOf<T>(sorted: T[], page: number, size: number): T[] {
  return sorted.slice((page - 1) * size, page * size)
}

export function yearPages(sorted: { date: string }[], size: number): { year: string; page: number }[] {
  const seen = new Map<string, number>()
  sorted.forEach((r, i) => {
    const year = releaseMonthKey(r.date).slice(0, 4)
    if (!seen.has(year)) seen.set(year, Math.floor(i / size) + 1)
  })
  return [...seen].map(([year, page]) => ({ year, page }))
}

export const repoSlug = (repo: string) => repo.toLowerCase().replace(/[^a-z0-9]+/g, "-")

type Known = { name: string; repo: string; project: string }

export async function allReleases(owners: string[], skip: string[], known: Known[]): Promise<ListedRelease[]> {
  const token = process.env.GITHUB_PUBLIC_PAT
  const byRepo = new Map(known.map((k) => [k.repo.toLowerCase(), k]))
  const label = (repo: string) => {
    const k = byRepo.get(repo.toLowerCase())
    return { name: k?.name ?? repo.split("/")[1], project: k?.project, repo }
  }
  if (!token) {
    const lists = await Promise.all(known.map((k) => recentReleases(k.repo, 100)))
    return sortReleases(lists.flatMap((list, i) => list.map((r) => ({ ...r, ...label(known[i].repo) }))))
  }
  const skipped = new Set(skip.map((r) => r.toLowerCase()))
  const perOwner = await Promise.all(owners.map(async (owner) => {
    try {
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `query($owner: String!) {
            repositoryOwner(login: $owner) {
              repositories(first: 100, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
                nodes {
                  nameWithOwner
                  releases(first: 100, orderBy: { field: CREATED_AT, direction: DESC }) {
                    nodes { tagName publishedAt url isDraft shortDescriptionHTML(limit: 300) }
                  }
                }
              }
            }
          }`,
          variables: { owner },
        }),
        next: { revalidate: 86400 },
      })
      if (!res.ok) return []
      const json = (await res.json()) as {
        data?: { repositoryOwner?: { repositories: { nodes: { nameWithOwner: string; releases: { nodes: { tagName: string; publishedAt: string | null; url: string; isDraft: boolean; shortDescriptionHTML?: string | null }[] } }[] } } | null }
      }
      const repos = json.data?.repositoryOwner?.repositories.nodes ?? []
      return repos
        .filter((repo) => !skipped.has(repo.nameWithOwner.toLowerCase()))
        .flatMap((repo) =>
          repo.releases.nodes
            .filter((r) => !r.isDraft && r.publishedAt)
            .map((r) => ({ tag: r.tagName, date: r.publishedAt as string, url: r.url, summary: releaseSummary(r.shortDescriptionHTML ?? ""), ...label(repo.nameWithOwner) })),
        )
    } catch {
      return []
    }
  }))
  return sortReleases(perOwner.flat())
}

export type ReleaseStep = { kind: "First release" | "Major" | "Minor" | "Patch"; from: number }
export function releaseStep(tag: string, previous?: string): ReleaseStep | null {
  const parts = (t: string) => /^v?(\d+)\.(\d+)\.(\d+)/.exec(t)
  const now = parts(tag)
  if (!now) return null
  if (!previous) return { kind: "First release", from: tag.length }
  const before = parts(previous)
  if (!before) return null
  const lead = tag.startsWith("v") ? 1 : 0
  if (now[1] !== before[1]) return { kind: "Major", from: lead }
  if (now[2] !== before[2]) return { kind: "Minor", from: lead + now[1].length + 1 }
  return { kind: "Patch", from: lead + now[1].length + 1 + now[2].length + 1 }
}

export function releaseSummary(notes: string): string | undefined {
  const text = notes
    .replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/g, " ")
    .replace(/^\s*#{1,6} .*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s*[-*] /gm, " ")
    // a Markdown link keeps its words. Notes can arrive cut short, so a link missing its address or its closing
    // bracket loses the brackets too rather than showing "[Zacess Themes 1.2.0]" on the page
    .replace(/!\[[^\]]*\]\([^)]*\)?/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)?/g, "$1")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/[`*_]/g, "")
    .replace(/\s+/g, " ")
    .trim()
  if (!text) return undefined
  const end = text.search(/[.!?](\s|$)/)
  const sentence = end > 0 ? text.slice(0, end + 1) : text.replace(/…$/, "").trim()
  if (sentence.length <= 160) return end > 0 ? sentence : `${sentence}…`
  return `${sentence.slice(0, 157).replace(/\s+\S*$/, "")}…`
}
