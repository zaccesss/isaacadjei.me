import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import ResourcesContent from "./ResourcesContent"
import { resources, consumedTotals } from "@/data/consumed"
import { consumedItemsForPage } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Resources",
  description: "Websites, tools, documentation and learning platforms worth returning to when studying, building or debugging.",
  alternates: { canonical: "https://isaacadjei.me/consumed/resources" },
}, { image: pageCard("/consumed/resources") })

export default function ResourcesPage() {
  return (
    <Suspense>
      <ResourcesContent resources={consumedItemsForPage(resources)} totals={consumedTotals()} />
    </Suspense>
  )
}
