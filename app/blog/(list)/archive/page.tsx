import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { feedAlternates } from "@/lib/content/feeds"
import { Suspense } from "react"
import BlogContent from "../BlogContent"
import { getArchivedPosts, toCard } from "@/data/blog"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Blog archive",
  description: "Older posts from the blog, kept at their original addresses.",
  alternates: { canonical: "https://isaacadjei.me/blog/archive", types: feedAlternates("blog", "all") },
}, { image: pageCard("/blog/archive") })

export default function BlogArchivePage() {
  const archived = getArchivedPosts().map(toCard)
  return (
    <Suspense>
      <BlogContent posts={archived} view="archive" archiveCount={archived.length} />
    </Suspense>
  )
}
