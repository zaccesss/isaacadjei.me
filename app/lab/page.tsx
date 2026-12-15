import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import LabContent, { type LabData } from "./LabContent"
import { getPublishedPosts } from "@/data/blog"
import { getPublishedTILEntries } from "@/data/til"

export const metadata: Metadata = sharePage({
  title: "Lab",
  description: "An interactive terminal explorer. Run commands to browse posts, TIL entries, publications and live stats. Try typing help.",
  alternates: { canonical: "https://isaacadjei.me/lab" },
}, { image: pageCard("/lab") })

function labData(): LabData {
  const live = getPublishedPosts()
  const tils = getPublishedTILEntries().sort((a, b) => b.date.localeCompare(a.date))
  return {
    posts: live.map((p) => ({ slug: p.slug, tags: p.tags })),
    latestTils: tils.slice(0, 5).map((e) => ({ title: e.title, category: e.category, date: e.date })),
    tilCount: tils.length,
  }
}

export const revalidate = 604800

export default function LabPage() {
  return (
    <Suspense>
      <h1 className="sr-only">Lab terminal</h1>
      <LabContent data={labData()} />
    </Suspense>
  )
}
