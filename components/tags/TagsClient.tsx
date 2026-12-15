"use client"

import { useListQuery } from "@/components/shared/lists/useListQuery"
import Tag from "@/components/shared/lists/Tag"
import { Search } from "lucide-react"
import { fieldScore } from "@/lib/content/search"
import PageHeader from "@/components/layout/PageHeader"

interface TagItem {
  slug: string
  display: string
  count: number
}

export default function TagsClient({ tags }: { tags: TagItem[] }) {
  const { search, setSearch } = useListQuery()
  const filter = search.trim()

  const visible = filter.trim()
    ? tags
        .filter((t) => t.display.toLowerCase().includes(filter.toLowerCase()))
        .sort((a, b) => {
          const diff = fieldScore(b.display, filter) - fieldScore(a.display, filter)
          return diff !== 0 ? diff : b.count - a.count
        })
    : tags

  const groups = new Map<string, TagItem[]>()
  for (const tag of visible) {
    const letter = tag.display.charAt(0).toUpperCase()
    const key = filter ? "Matches" : /^[A-Z]$/.test(letter) ? letter : "0 to 9"
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(tag)
  }
  const initials = Array.from(groups.keys()).sort((a, b) => (a === "0 to 9" ? -1 : b === "0 to 9" ? 1 : a.localeCompare(b)))
  const anchor = (letter: string) => "tags-" + (letter === "0 to 9" ? "0-9" : letter)

  return (
    <div className="container max-w-2xl py-24 space-y-10">
      <PageHeader
        title="Tags"
        description={<>All topics across blog posts, TIL entries, notes, projects, publications and consumed items. {tags.length} tags in total.</>}
      />
      <div className="space-y-3">
        <div id="tag-index" className="relative scroll-mt-24">
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input type="search" aria-label="Filter tags" placeholder="Filter tags…" value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full rounded-md border border-border bg-background pl-9 pr-3 text-base placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-primary" />
        </div>
        <div className="flex flex-wrap items-center gap-x-4">
          <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite" aria-atomic="true">
            {filter ? `${visible.length} of ${tags.length} tags` : `${tags.length} tags`}
          </p>
          {filter && (
            <button type="button" onClick={() => setSearch("")} className="min-h-11 text-sm font-medium text-primary underline underline-offset-2">
              Clear search
            </button>
          )}
        </div>
      </div>
      {!filter && (
        <nav aria-label="Jump to a letter" className="flex flex-wrap gap-1">
          {initials.map((letter) => (
            <a key={letter} href={"#" + anchor(letter)} className="inline-flex h-11 min-w-11 items-center justify-center rounded-md bg-muted px-2 text-sm font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              {letter}
            </a>
          ))}
        </nav>
      )}
      {!visible.length && (
        <p className="text-sm text-muted-foreground">
          No tags match <span className="font-medium text-foreground">&ldquo;{filter}&rdquo;</span>. Try a shorter name.
        </p>
      )}
      {initials.map((letter) => (
        <section key={letter} id={anchor(letter)} aria-labelledby={anchor(letter) + "-title"} className="scroll-mt-24 space-y-3 border-t border-border pt-4">
          <div className="flex items-center justify-between">
            <h2 id={anchor(letter) + "-title"} className="text-xl font-semibold">{letter}</h2>
            {!filter && <a href="#tag-index" className="body-link inline-flex min-h-11 items-center text-sm">Back to index</a>}
          </div>
          <div className="flex flex-wrap gap-x-2 gap-y-3">
            {(filter ? visible : groups.get(letter)!.sort((a, b) => a.display.localeCompare(b.display, "en-GB"))).map(({ slug, display, count }) => (
              <Tag key={slug} href={`/tags/${slug}`}>
                {display}
                <span className="ml-1 text-muted-foreground">({count})</span>
              </Tag>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
