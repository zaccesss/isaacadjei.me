import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { feedAlternates } from "@/lib/content/feeds"
import { Suspense } from "react"
import BlogContent from "./BlogContent"
import { getArchivedPosts, getMainListPosts, toCard } from "@/data/blog"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Blog",
  description: "Writing on embedded systems, software engineering, electronics, computer science and life. Tutorials, journals, explainers and personal essays.",
  alternates: { canonical: "https://isaacadjei.me/blog", types: feedAlternates("blog", "all") },
}, { image: pageCard("/blog") })

export default function BlogPage() {
  return (
    <Suspense>
      <BlogContent posts={getMainListPosts().map(toCard)} archiveCount={getArchivedPosts().length} />
    </Suspense>
  )
}
