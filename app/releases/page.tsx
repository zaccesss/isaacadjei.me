import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import ReleasesView from "@/components/releases/ReleasesView"

export const revalidate = 86400

export const metadata: Metadata = sharePage({
  title: "Recent releases",
  description: "Every release across the tools and projects I publish, in one list: the project, the version and the day it came out.",
  alternates: { canonical: "https://isaacadjei.me/releases" },
}, { image: pageCard("/releases") })

export default function ReleasesPage() {
  return <ReleasesView />
}
