"use client"
import Link from "@/components/shared/IntentLink"
import { ArrowRight } from "lucide-react"
import Tag from "@/components/shared/lists/Tag"
import { relevanceScore } from "@/lib/content/search"
import { Pagination, LIST_PAGE_SIZES } from "@/components/shared/lists/Pagination"
import { useDatedQuery, useWritingSize } from "@/components/shared/lists/useDatedQuery"
import { monthOf, yearOf } from "@/lib/content/archive-dates"
import ListControls, { type FilterGroup } from "@/components/shared/lists/ListControls"
import { countedOptions, sortItems, yearOptions } from "@/components/shared/lists/useListQuery"

export interface NotePostCard {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
}

const LIST_ID = "note-post-list"

function formatNoteDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

export default function NotePostsBrowser({ notes }: { notes: NotePostCard[] }) {
  const { query, year, month, choices } = useDatedQuery(notes.map((n) => n.date))
  const [perPage, setPerPage] = useWritingSize("notes", query)

  const tags = query.getAll("tag")
  const q = query.search.toLowerCase().trim()

  const matches = notes
    .filter((n) => tags.length === 0 || tags.every((t) => n.tags.includes(t)))
    .filter((n) => !year || yearOf(n.date) === year)
    .filter((n) => !month || monthOf(n.date) === month)
    .filter((n) => !q || n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q) || n.tags.some((t) => t.toLowerCase().includes(q)))
  const filtered =
    q && !query.get("sort")
      ? [...matches].sort((a, b) => relevanceScore(b.title, b.description, q) - relevanceScore(a.title, a.description, q))
      : sortItems(matches, query.sort, (n) => Date.parse(n.date), (n) => n.title)

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const page = Math.min(query.page, totalPages)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  const groups: FilterGroup[] = [
    { key: "tag", label: "Tags", kind: "multi", options: countedOptions(notes.flatMap((n) => n.tags)) },
    { key: "year", label: "Year", kind: "single", options: yearOptions(notes.map((n) => Number(yearOf(n.date)))) },
    { key: "month", label: "Month", kind: "single", options: choices },
  ]

  return (
    <div className="space-y-6">
      <ListControls
        query={query}
        groups={groups}
        searchLabel="Search notes"
        searchPlaceholder="Search notes…"
        resultCount={filtered.length}
        itemLabel={{ one: "note", many: "notes" }}
      />

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted-foreground">No notes match these filters.</p>
      ) : (
        <ul id={LIST_ID} className="space-y-4 scroll-mt-24">
          {paginated.map((note) => (
            <li key={note.slug}>
              <Link
                href={`/notes/${note.slug}`}
                className="group block rounded-lg border border-border/60 bg-muted/20 px-6 py-5 hover:border-primary/40 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <time dateTime={note.date} className="block text-xs text-muted-foreground tabular-nums">
                      {formatNoteDate(note.date)}
                    </time>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">{note.title}</h3>
                    <p className="max-w-[80ch] text-sm text-muted-foreground">{note.description}</p>
                    {note.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {note.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                      </div>
                    )}
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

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
        itemLabel="notes"
        label="Note pages"
      />
    </div>
  )
}
