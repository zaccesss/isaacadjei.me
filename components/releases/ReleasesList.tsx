"use client"
import Link from "@/components/shared/IntentLink"
import ListControls, { type FilterGroup } from "@/components/shared/lists/ListControls"
import { Pagination } from "@/components/shared/lists/Pagination"
import { useDatedQuery } from "@/components/shared/lists/useDatedQuery"
import { monthOf } from "@/lib/content/archive-dates"
import { countedOptions, yearOptions } from "@/components/shared/lists/useListQuery"

export type ReleaseRow = {
  id: string
  name: string
  owner: string
  href: string
  external: boolean
  tag: string
  from: number
  kind: string
  url: string
  date: string
  dateText: string
  month: string
  monthName: string
  year: number
  summary?: string
}

export const PAGE_SIZE = 30
const LIST_ID = "release-list"
const KIND_ORDER = ["Major", "Minor", "Patch", "First release"]
const link = "inline-flex min-h-11 items-center underline-offset-2 hover:underline"
const slug = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export default function ReleasesList({ rows, showProjects = true }: { rows: ReleaseRow[]; showProjects?: boolean }) {
  const { query, year, month, choices } = useDatedQuery(rows.map(r => r.month))
  const projects = query.getAll("project")
  const kind = query.get("kind")
  const terms = query.search.toLowerCase().trim().split(/\s+/).filter(Boolean)

  const matches = rows
    .filter((r) => projects.length === 0 || projects.includes(r.name))
    .filter((r) => !year || String(r.year) === year)
    .filter((r) => !month || monthOf(r.month) === month)
    .filter((r) => !kind || slug(r.kind) === kind)
    .filter((r) => {
      if (terms.length === 0) return true
      const words = `${r.name} ${r.owner} ${r.tag} ${r.kind} ${r.summary ?? ""} ${r.monthName}`.toLowerCase()
      return terms.every((t) => words.includes(t))
    })
  const sorted = query.sort === "oldest" ? [...matches].reverse() : matches

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const page = Math.min(query.page, totalPages)
  const shown = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const months: { month: string; name: string; rows: ReleaseRow[] }[] = []
  for (const r of shown) {
    const last = months[months.length - 1]
    if (last?.month === r.month) last.rows.push(r)
    else months.push({ month: r.month, name: r.monthName, rows: [r] })
  }

  const kinds = KIND_ORDER.filter((k) => rows.some((r) => r.kind === k))
  const groups: FilterGroup[] = [
    ...(showProjects ? [{ key: "project", label: "Projects", kind: "multi" as const, options: countedOptions(rows.map((r) => r.name)) }] : []),
    { key: "kind", label: "Kind", kind: "single", options: kinds.map((k) => ({ value: slug(k), label: k, count: rows.filter((r) => r.kind === k).length })) },
    { key: "year", label: "Year", kind: "single", options: yearOptions(rows.map((r) => r.year)) },
    { key: "month", label: "Month", kind: "single", options: choices },
  ]

  return (
    <div className="space-y-8">
      <ListControls
        query={query}
        groups={groups}
        sortOptions={["newest", "oldest"]}
        searchLabel="Search releases"
        searchPlaceholder="Search releases…"
        resultCount={sorted.length}
        itemLabel={{ one: "release", many: "releases" }}
      />

      <div id={LIST_ID} className="scroll-mt-24 space-y-10">
        {shown.length === 0 && <p className="py-16 text-center text-muted-foreground">No releases match. Try a shorter search or clear a filter.</p>}
        {months.map((g) => (
          <section key={g.month} aria-labelledby={`month-${g.month}`} className="space-y-2">
            <h2 id={`month-${g.month}`} className="scroll-mt-24 text-sm font-semibold text-muted-foreground">{g.name}</h2>
            <ul>
              {g.rows.map((r) => (
                <li key={r.id} className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-x-4 py-4 [overflow-wrap:anywhere] sm:grid-cols-[3rem_minmax(0,1fr)_auto]">
                  <img src={`https://github.com/${r.owner}.png?size=96`} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-lg border border-border bg-muted" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-none text-muted-foreground">{r.owner}/</p>
                    {r.external ? (
                      <a href={r.href} target="_blank" rel="noopener noreferrer" className={`${link} text-lg font-medium text-foreground`}>
                        {r.name}
                        <span className="sr-only"> on GitHub (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={r.href} className={`${link} text-lg font-medium text-foreground`}>{r.name}</Link>
                    )}
                    {r.summary && <p className="line-clamp-2 max-w-[60ch] text-sm leading-snug text-muted-foreground">{r.summary}</p>}
                  </div>
                  <div className="col-start-2 min-w-0 sm:col-start-3 sm:text-right">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className={`${link} font-mono text-base font-semibold text-foreground`}>
                      {r.tag.slice(0, r.from)}
                      {r.from < r.tag.length && <span className="rounded bg-primary/10 px-0.5 text-primary">{r.tag.slice(r.from)}</span>}
                      <span className="sr-only"> release notes for {r.name} (opens in a new tab)</span>
                    </a>
                    <p className="text-sm leading-none text-muted-foreground">
                      {r.kind && <>{r.kind} · </>}
                      <time dateTime={r.date}>{r.dateText}</time>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Pagination
        publicList
        page={page}
        totalPages={totalPages}
        onChange={query.setPage}
        totalItems={sorted.length}
        pageSize={PAGE_SIZE}
        scrollTargetId={LIST_ID}
        itemLabel="releases"
        label="Pages of releases"
        className="pt-4"
      />
    </div>
  )
}
