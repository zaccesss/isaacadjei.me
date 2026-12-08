import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { getPublishedPosts } from "@/data/blog"
import { getPublishedTILEntries } from "@/data/til"
import { getPublishedNotes } from "@/data/notes"
import { projects } from "@/data/projects"
import { getPublishedIssues } from "@/data/newsletter"
import { publications } from "@/data/respub"
import { videos, articles, others, books, resources, artists, liveConsumed } from "@/data/consumed"
import { normTag } from "@/lib/content/tags"
import TagsClient from "@/components/tags/TagsClient"

export const metadata: Metadata = sharePage({
  title: "Tags",
  description: "Browse all topics across blog posts, TIL entries, notes, projects, publications and consumed items.",
  alternates: { canonical: "https://isaacadjei.me/tags" },
}, { image: pageCard("/tags") })

export const revalidate = 604800

export default function TagsPage() {
  const counts = new Map<string, { display: string; count: number }>()

  const addTag = (tag: string) => {
    const slug = normTag(tag)
    const existing = counts.get(slug)
    if (existing) {
      existing.count++
    } else {
      counts.set(slug, { display: tag, count: 1 })
    }
  }

  for (const post of getPublishedPosts()) post.tags.forEach(addTag)
  for (const til of getPublishedTILEntries()) til.tags?.forEach(addTag)
  for (const post of getPublishedNotes()) post.tags.forEach(addTag)
  for (const issue of getPublishedIssues()) issue.tags.forEach(addTag)
  for (const project of projects) project.technologies.forEach(addTag)
  for (const pub of publications) pub.keywords?.forEach(addTag)
  for (const video of liveConsumed(videos)) video.tags.forEach(addTag)
  for (const article of liveConsumed(articles)) article.tags.forEach(addTag)
  for (const other of liveConsumed(others)) other.tags.forEach(addTag)
  for (const book of liveConsumed(books)) addTag(book.genre)
  for (const resource of liveConsumed(resources)) addTag(resource.category)
  for (const artist of artists) addTag(artist.genre)

  const tags = [...counts.entries()]
    .sort((a, b) => b[1].count - a[1].count || a[1].display.localeCompare(b[1].display))
    .map(([slug, { display, count }]) => ({ slug, display, count }))

  return <TagsClient tags={tags} />
}
