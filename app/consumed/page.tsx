import { Suspense } from "react"
import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import ConsumedContent from "./ConsumedContent"
import { consumedHubProps } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Consumed",
  description: "Videos, podcasts, books and music Isaac Adjei consumed in 2026.",
  alternates: {
    canonical: "https://isaacadjei.me/consumed",
  },
}, { image: pageCard("/consumed") })

export default function ConsumedPage() {
  return (
    <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg mx-4 mt-12" />}>
      <ConsumedContent {...consumedHubProps()} />
    </Suspense>
  )
}
