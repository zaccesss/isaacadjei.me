"use client"

import { useState } from "react"
import ListControls, { type FilterGroup } from "@/components/shared/lists/ListControls"
import { yearOptions } from "@/components/shared/lists/useListQuery"
import { useDatedQuery } from "@/components/shared/lists/useDatedQuery"
import { useSearchParams } from "next/navigation"
import {
  BookOpen, Headphones, Tv2,
  Newspaper, BookMarked, Globe,
} from "lucide-react"
import {
  MONTH_NUMBER,
  isMonthAvailable, sortByRecency,
  type Month, type VideoEntry, type PodcastEntry, type BookEntry, type ResourceEntry, type LinkEntry,
} from "@/data/consumed/types"
import { ConsumedCategoryTabs } from "@/components/consumed/ConsumedCategoryTabs"
import { VideoCard } from "@/components/consumed/VideoCard"
import { ResourceCard } from "@/components/consumed/ResourceCard"
import { LinkCard } from "@/components/consumed/LinkCard"
import { BookCard } from "@/components/consumed/BookCard"
import { PodcastCard } from "@/components/consumed/PodcastCard"
import { HubOverview, type HubOverviewProps } from "@/components/consumed/HubOverview"
import { Pagination, usePageSize } from "@/components/shared/lists/Pagination"
import { CONSUMED_PAGE_SIZES } from "@/components/consumed/useConsumedList"
import { NoMatches } from "@/components/shared/lists/NoMatches"
import PageHeader from "@/components/layout/PageHeader"

function matchesSearch(item: Record<string, unknown>, query: string): boolean {
  if (!query) return true
  const q = query.toLowerCase()
  const fields = [item.title, item.author, item.channel, item.show, item.genre, item.source]
  if (fields.some((f) => typeof f === "string" && f.toLowerCase().includes(q))) return true
  const tags = item.tags
  return Array.isArray(tags) && tags.some((t) => typeof t === "string" && t.toLowerCase().includes(q))
}

type Entry =
  | { kind: "videos"; item: VideoEntry }
  | { kind: "podcasts"; item: PodcastEntry }
  | { kind: "books"; item: BookEntry }
  | { kind: "resources"; item: ResourceEntry }
  | { kind: "articles"; item: LinkEntry }
  | { kind: "others"; item: LinkEntry }

const HUB_PAGE_SIZE = CONSUMED_PAGE_SIZES[1]
const KIND_ORDER = ["videos", "podcasts", "books", "resources", "articles", "others"] as const
const KIND_META: Record<Entry["kind"], { label: string; Icon: typeof Tv2; grid: string }> = {
  videos: { label: "Videos", Icon: Tv2, grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" },
  podcasts: { label: "Audio", Icon: Headphones, grid: "grid grid-cols-1 md:grid-cols-2 gap-4" },
  books: { label: "Books", Icon: BookOpen, grid: "grid grid-cols-1 sm:grid-cols-2 gap-3" },
  resources: { label: "Resources", Icon: BookMarked, grid: "grid grid-cols-1 sm:grid-cols-2 gap-3" },
  articles: { label: "Articles", Icon: Newspaper, grid: "grid grid-cols-1 sm:grid-cols-2 gap-3" },
  others: { label: "Others", Icon: Globe, grid: "grid grid-cols-1 sm:grid-cols-2 gap-3" },
}

export type ConsumedHubData = {
  videos: VideoEntry[]
  podcasts: PodcastEntry[]
  books: BookEntry[]
  resources: ResourceEntry[]
  articles: LinkEntry[]
  others: LinkEntry[]
  overview: HubOverviewProps
}

export default function ConsumedContent({ videos, podcasts, books, resources, articles, others, overview }: ConsumedHubData) {
  const searchParams = useSearchParams()
  const preview = searchParams.get("preview") === "1"

  const [activeVideos, setActiveVideos] = useState<Set<string>>(new Set())

  const liveAll = [...videos, ...podcasts, ...books, ...resources, ...articles, ...others].filter((i) =>
    isMonthAvailable(i.month, i.year, preview, i.day),
  )
  const { query, year: activeYear, month: activeMonth, choices } = useDatedQuery(
    liveAll.map((i) => `${i.year}-${String(MONTH_NUMBER[i.month] + 1).padStart(2, "0")}`),
  )
  const search = query.search
  const oldestFirst = query.sort === "oldest"
  const groups: FilterGroup[] = [
    { key: "year", label: "Year", kind: "single", options: yearOptions(liveAll.map((i) => i.year)) },
    { key: "month", label: "Month", kind: "single", options: choices },
  ]

  const filterItems = <T extends { month: Month; year: number; day?: number }>(items: T[]) => {
    const visible = sortByRecency(
      items
        .filter((i) => isMonthAvailable(i.month, i.year, preview, i.day))
        .filter((i) => !activeYear || String(i.year) === activeYear)
        .filter((i) => !activeMonth || String(MONTH_NUMBER[i.month] + 1) === activeMonth)
        .filter((i) => matchesSearch(i as unknown as Record<string, unknown>, search))
    )
    return oldestFirst ? [...visible].reverse() : visible
  }

  const filteredVideos    = filterItems(videos)
  const filteredPodcasts  = filterItems(podcasts)
  const filteredBooks     = filterItems(books)
  const filteredResources = filterItems(resources)
  const filteredArticles  = filterItems(articles)
  const filteredOthers    = filterItems(others)

  const time = (i: { year: number; month: Month; day?: number }) => Date.UTC(i.year, MONTH_NUMBER[i.month], i.day ?? 1)
  const everything: Entry[] = [
    ...filteredVideos.map((item) => ({ kind: "videos" as const, item })),
    ...filteredPodcasts.map((item) => ({ kind: "podcasts" as const, item })),
    ...filteredBooks.map((item) => ({ kind: "books" as const, item })),
    ...filteredResources.map((item) => ({ kind: "resources" as const, item })),
    ...filteredArticles.map((item) => ({ kind: "articles" as const, item })),
    ...filteredOthers.map((item) => ({ kind: "others" as const, item })),
  ].sort((a, b) => (oldestFirst ? 1 : -1) * (time(a.item) - time(b.item)))
  const totalFiltered = everything.length

  const [perPage, setPerPage] = usePageSize("consumed-all", CONSUMED_PAGE_SIZES, HUB_PAGE_SIZE)
  const totalPages = Math.max(1, Math.ceil(totalFiltered / perPage))
  const page = Math.min(query.page, totalPages)
  const pageItems = everything.slice((page - 1) * perPage, page * perPage)

  const periodKey = (i: { year: number; month: Month }) => `${i.year}-${i.month}`
  const monthTotals = new Map<string, number>()
  for (const e of everything) monthTotals.set(periodKey(e.item), (monthTotals.get(periodKey(e.item)) ?? 0) + 1)
  const periods: { key: string; year: number; month: Month; entries: Entry[] }[] = []
  for (const e of pageItems) {
    const key = periodKey(e.item)
    const last = periods[periods.length - 1]
    if (last?.key === key) last.entries.push(e)
    else periods.push({ key, year: e.item.year, month: e.item.month, entries: [e] })
  }

  const activateVideo = (id: string) =>
    setActiveVideos((prev) => new Set([...prev, id]))

  return (
    <div className="container py-24 space-y-10">
      <PageHeader title="Consumed" description="Everything I have watched, listened to and read, newest first. Videos, podcasts, books, music, resources and more." className="max-w-2xl" />

      <HubOverview {...overview} />

      <h2 className="text-2xl font-semibold tracking-tight">Everything, by month</h2>

      <ListControls
        query={query}
        groups={groups}
        sortOptions={["newest", "oldest"]}
        searchLabel="Search everything consumed"
        searchPlaceholder="Search everything by title, author, genre or tag..."
        resultCount={totalFiltered}
        itemLabel={{ one: "item", many: "items" }}
      />

      <ConsumedCategoryTabs
        active="all"
        counts={{
          all: totalFiltered,
          videos: filteredVideos.length,
          audio: filteredPodcasts.length,
          books: filteredBooks.length,
          articles: filteredArticles.length,
          resources: filteredResources.length,
          others: filteredOthers.length,
        }}
      />

      {totalFiltered === 0 ? (
        <NoMatches title="Nothing matches these filters." hint="Try another year or month. Clearing the search also helps." />
      ) : (
        <div id="consumed-list" className="scroll-mt-24 space-y-16">
          {periods.map(({ key, year, month, entries }) => {
            const total = monthTotals.get(key) ?? entries.length
            return (
              <section key={key} className="space-y-8">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground font-semibold">Month</span>
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                      {month} {year}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">{total} {total === 1 ? "item" : "items"}</span>
                    <div className="flex-1 h-px bg-border/60" />
                  </div>
                </div>

                {KIND_ORDER.map((kind) => {
                  const shown = entries.filter((e) => e.kind === kind)
                  if (shown.length === 0) return null
                  const { label, Icon, grid } = KIND_META[kind]
                  return (
                    <div key={kind} className="space-y-3">
                      <p className="flex items-center gap-2 text-xs text-muted-foreground font-semibold">
                        <Icon className="h-3.5 w-3.5" />
                        {label} ({shown.length})
                      </p>
                      <div className={grid}>
                        {shown.map((e) => {
                          switch (e.kind) {
                            case "videos":
                              return <VideoCard key={e.item.id} video={e.item} active={activeVideos.has(e.item.id)} onActivate={() => activateVideo(e.item.id)} compact />
                            case "podcasts":
                              return <PodcastCard key={e.item.spotifyId} podcast={e.item} />
                            case "books":
                              return <BookCard key={e.item.title} book={e.item} />
                            case "resources":
                              return <ResourceCard key={e.item.title} resource={e.item} />
                            case "articles":
                              return <LinkCard key={e.item.title} item={e.item} category="articles" />
                            case "others":
                              return <LinkCard key={e.item.title} item={e.item} category="others" />
                          }
                        })}
                      </div>
                    </div>
                  )
                })}
              </section>
            )
          })}
        </div>
      )}

      <Pagination publicList
        page={page}
        totalPages={totalPages}
        onChange={query.setPage}
        totalItems={totalFiltered}
        pageSize={perPage}
        pageSizeOptions={CONSUMED_PAGE_SIZES}
        onPageSizeChange={(n) => {
          setPerPage(n)
          query.setPage(1)
        }}
        scrollTargetId="consumed-list"
        itemLabel="items"
        label="Consumed pages"
      />
    </div>
  )
}
