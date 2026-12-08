import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import ArticlesContent from "./ArticlesContent"
import { articles, consumedTotals } from "@/data/consumed"
import { consumedItemsForPage } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Articles",
  description: "Articles I found worth keeping, on software, hardware, career, culture, faith and general ideas.",
  alternates: { canonical: "https://isaacadjei.me/consumed/articles" },
}, { image: pageCard("/consumed/articles") })

export default function ArticlesPage() {
  return (
    <Suspense>
      <ArticlesContent articles={consumedItemsForPage(articles)} totals={consumedTotals()} />
    </Suspense>
  )
}
