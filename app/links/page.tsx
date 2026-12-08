import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import LinksContent from "./LinksContent"

export const metadata: Metadata = sharePage({
  title: "Links",
  description: "All my social profiles, coding platforms, creative channels and professional links in one place.",
  alternates: { canonical: "https://isaacadjei.me/links" },
}, { image: pageCard("/links") })

export default function LinksPage() {
  return (
    <Suspense>
      <LinksContent />
    </Suspense>
  )
}
