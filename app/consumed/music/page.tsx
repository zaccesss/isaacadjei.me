import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import MusicContent from "./MusicContent"

export const metadata: Metadata = sharePage({
  title: "Music",
  description: "Artists and genres on heavy rotation this year.",
  alternates: { canonical: "https://isaacadjei.me/consumed/music" },
}, { image: pageCard("/consumed/music") })

export default function MusicPage() {
  return (
    <Suspense>
      <MusicContent />
    </Suspense>
  )
}
