"use client"

import { useEffect } from "react"
import { fragmentId } from "@/lib/ui/address"
import type { ChangeEntry } from "@/data/changelog/releases"
import TimelineMarker from "./TimelineMarker"
import { QuietRelease, Release } from "./Release"
import { isRoutine, kinds, labels, matchesRelease, publishedGroups } from "@/lib/content/archive"
import { monthName, monthOf, yearOf } from "@/lib/content/archive-dates"
import ListControls, { type FilterGroup } from "@/components/shared/lists/ListControls"
import { Pagination, LIST_PAGE_SIZES } from "@/components/shared/lists/Pagination"
import { useDatedQuery, useWritingSize } from "@/components/shared/lists/useDatedQuery"
import { yearOptions } from "@/components/shared/lists/useListQuery"

const LIST_ID = "changelog-list"

export default function ChangelogList({ rows }: { rows: ChangeEntry[] }) {
  const { query, year, month, choices } = useDatedQuery(rows.map((r) => r.date))
  const [perPage, setPerPage] = useWritingSize("changelog", query)
  const type = query.get("type")
  const q = query.search.trim()

  const { update } = query
  useEffect(() => {
    function visit() {
      const id = fragmentId(location.hash)
      if (!id || document.getElementById(id)) return
      if (rows.some((r) => r.version === id)) location.replace(`/changelog/${id}`)
      else if (/^\d{4}-(0[1-9]|1[0-2])$/.test(id)) update({ year: id.slice(0, 4), month: String(Number(id.slice(5))) }, { replace: true })
    }
    visit()
    window.addEventListener("hashchange", visit)
    return () => window.removeEventListener("hashchange", visit)
  }, [rows, update])

  const matches = rows
    .filter((r) => !year || yearOf(r.date) === year)
    .filter((r) => !month || monthOf(r.date) === month)
    .filter((r) => !type || publishedGroups(r).some((g) => g.kind === type))
    .filter((r) => matchesRelease(r, q))
  const filtered = query.sort === "oldest" ? [...matches].reverse() : matches

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const page = Math.min(query.page, totalPages)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const months: { key: string; rows: ChangeEntry[]; total: number }[] = []
  for (const row of paginated) {
    const key = row.date.slice(0, 7)
    const last = months.at(-1)
    if (last && last.key === key) last.rows.push(row)
    else months.push({ key, rows: [row], total: filtered.filter((r) => r.date.startsWith(key)).length })
  }

  const groups: FilterGroup[] = [
    {
      key: "type",
      label: "Change",
      kind: "single",
      options: kinds.map((k) => ({ value: k, label: labels[k], count: rows.filter((r) => publishedGroups(r).some((g) => g.kind === k)).length })),
    },
    { key: "year", label: "Year", kind: "single", options: yearOptions(rows.map((r) => Number(yearOf(r.date)))) },
    { key: "month", label: "Month", kind: "single", options: choices },
  ]

  return (
    <div className="space-y-12">
      <ListControls
        query={query}
        groups={groups}
        sortOptions={["newest", "oldest"]}
        searchLabel="Search releases"
        searchPlaceholder="Search versions and changes…"
        resultCount={filtered.length}
        itemLabel={{ one: "release", many: "releases" }}
      />

      {filtered.length > 0 ? (
        <div id={LIST_ID} className="space-y-16 scroll-mt-24">
          {months.map((m) => (
            <section key={m.key} id={m.key} aria-labelledby={`${m.key}-title`} className="scroll-mt-24 space-y-8">
              <h2 id={`${m.key}-title`} className="text-2xl font-bold tracking-tight">
                {monthName(m.key)}
                <span className="ml-3 text-sm font-normal text-muted-foreground">
                  {m.total} {m.total === 1 ? "release" : "releases"}
                </span>
              </h2>
              <ol className="relative space-y-8 border-l-2 border-border pl-6 sm:pl-8">
                <li aria-hidden="true" role="presentation" className="!mt-0 list-none">
                  <TimelineMarker />
                </li>
                {m.rows.map((row) => {
                  const quiet = isRoutine(row) && !q
                  return (
                    <li key={row.version} id={row.version} className="relative scroll-mt-24">
                      <span
                        aria-hidden="true"
                        data-timeline-mark
                        className={`absolute -left-[31px] sm:-left-[39px] top-4 h-3 w-3 rounded-full border-2 transition-colors duration-300 data-[reached=true]:border-primary ${quiet ? "border-muted-foreground bg-background" : "border-muted-foreground bg-muted-foreground data-[reached=true]:bg-primary motion-reduce:border-primary motion-reduce:bg-primary"}`}
                      />
                      {quiet ? <QuietRelease row={row} /> : <Release row={row} latest={row === rows[0]} q={q} type={type} />}
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}

          <Pagination
            publicList
            page={page}
            totalPages={totalPages}
            onChange={query.setPage}
            totalItems={filtered.length}
            pageSize={perPage}
            pageSizeOptions={LIST_PAGE_SIZES}
            onPageSizeChange={setPerPage}
            scrollTargetId={LIST_ID}
            itemLabel="releases"
            label="Changelog pages"
            className="pt-4"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border/60 p-12 text-center space-y-2">
          <p className="text-sm font-medium">No releases match these filters.</p>
          <p className="text-xs text-muted-foreground">Try another kind of change or month. Clearing the search also helps.</p>
        </div>
      )}
    </div>
  )
}
