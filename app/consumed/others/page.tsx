import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import OthersContent from "./OthersContent"
import { others, consumedTotals } from "@/data/consumed"
import { consumedItemsForPage } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Others",
  description: "Tools, repos, extensions and miscellaneous finds that do not fit neatly into any other category.",
  alternates: { canonical: "https://isaacadjei.me/consumed/others" },
}, { image: pageCard("/consumed/others") })

export default function OthersPage() {
  return (
    <Suspense>
      <OthersContent others={consumedItemsForPage(others)} totals={consumedTotals()} />
    </Suspense>
  )
}
