import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import VideosContent from "./VideosContent"
import { videos, consumedTotals } from "@/data/consumed"
import { consumedItemsForPage } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Videos",
  description: "YouTube videos and playlists watched throughout the year. Lectures, tutorials, conference talks and more.",
  alternates: { canonical: "https://isaacadjei.me/consumed/videos" },
}, { image: pageCard("/consumed/videos") })

export default function VideosPage() {
  return (
    <Suspense>
      <VideosContent videos={consumedItemsForPage(videos)} totals={consumedTotals()} />
    </Suspense>
  )
}
