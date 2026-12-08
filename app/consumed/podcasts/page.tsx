import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import PodcastsContent from "./PodcastsContent"
import { podcasts, consumedTotals } from "@/data/consumed"
import { consumedItemsForPage } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Audio",
  description: "Podcast episodes and shows listened to this year. Play them directly here where possible.",
  alternates: { canonical: "https://isaacadjei.me/consumed/podcasts" },
}, { image: pageCard("/consumed/podcasts") })

export default function PodcastsPage() {
  return (
    <Suspense>
      <PodcastsContent podcasts={consumedItemsForPage(podcasts)} totals={consumedTotals()} />
    </Suspense>
  )
}
