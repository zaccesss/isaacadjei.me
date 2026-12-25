import type { Metadata } from "next"
import Link from "@/components/shared/IntentLink"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { getPublishedPosts } from "@/data/blog"
import { getPublishedTILEntries } from "@/data/til"
import { getPublishedNotes } from "@/data/notes"
import { projects } from "@/data/projects"
import { CATEGORY_LABELS } from "@/data/projects/labels"
import { getPublishedIssues } from "@/data/newsletter"
import { publications } from "@/data/respub"
import {
  videos as allVideos, articles as allArticles, others as allOthers, books as allBooks,
  resources as allResources, artists, liveConsumed,
} from "@/data/consumed"
import { normTag, consumedSlug } from "@/lib/content/tags"
import { sharePage } from "@/lib/content/share-image"
import { formatLabel } from "@/lib/ui/labels"
import PageHeader from "@/components/layout/PageHeader"

function fmtDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export const revalidate = 604800

function liveSources() {
  return {
    notes: getPublishedNotes().map(({ slug, title, description, tags }) => ({ slug, title, description, tags })),
    videos: liveConsumed(allVideos),
    articles: liveConsumed(allArticles),
    others: liveConsumed(allOthers),
    books: liveConsumed(allBooks),
    resources: liveConsumed(allResources),
  }
}

export async function generateStaticParams() {
  const { notes, videos, articles, others, books, resources } = liveSources()
  const slugs = new Set<string>()
  for (const post of getPublishedPosts()) post.tags.forEach((t) => slugs.add(normTag(t)))
  for (const til of getPublishedTILEntries()) til.tags?.forEach((t) => slugs.add(normTag(t)))
  for (const note of notes) note.tags.forEach((t) => slugs.add(normTag(t)))
  for (const issue of getPublishedIssues()) issue.tags.forEach((t) => slugs.add(normTag(t)))
  for (const project of projects) project.technologies.forEach((t) => slugs.add(normTag(t)))
  for (const pub of publications) pub.keywords?.forEach((t) => slugs.add(normTag(t)))
  for (const v of videos) v.tags.forEach((t) => slugs.add(normTag(t)))
  for (const a of articles) a.tags.forEach((t) => slugs.add(normTag(t)))
  for (const o of others) o.tags.forEach((t) => slugs.add(normTag(t)))
  for (const b of books) slugs.add(normTag(b.genre))
  for (const r of resources) slugs.add(normTag(r.category))
  for (const a of artists) slugs.add(normTag(a.genre))
  return [...slugs].map((tag) => ({ tag }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const { tag } = await params
  const description = `Everything tagged with ${tag}: blog posts, TIL entries, notes, newsletter issues, projects, publications and consumed items.`
  return sharePage({
    title: `Tagged #${tag}`,
    description,
    alternates: { canonical: `https://isaacadjei.me/tags/${tag}` },
  })
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>
}) {
  const { tag } = await params
  const { notes, videos, articles, others, books, resources } = liveSources()

  const posts = getPublishedPosts()
    .filter((p) => p.tags.some((t) => normTag(t) === tag))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const tils = getPublishedTILEntries()
    .filter((e) => e.tags?.some((t) => normTag(t) === tag))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const matchedNotes = notes.filter((n) => n.tags.some((t) => normTag(t) === tag))
  const matchedIssues = getPublishedIssues().filter((i) => i.tags.some((t) => normTag(t) === tag))

  const matchedProjects = projects.filter((p) =>
    p.technologies.some((t) => normTag(t) === tag)
  )

  const matchedPubs = publications.filter((p) =>
    p.keywords?.some((k) => normTag(k) === tag)
  )

  const matchedVideos = videos.filter((v) => v.tags.some((t) => normTag(t) === tag))
  const matchedArticles = articles.filter((a) => a.tags.some((t) => normTag(t) === tag))
  const matchedOthers = others.filter((o) => o.tags.some((t) => normTag(t) === tag))
  const matchedBooks = books.filter((b) => normTag(b.genre) === tag)
  const matchedResources = resources.filter((r) => normTag(r.category) === tag)
  const matchedArtists = artists.filter((a) => normTag(a.genre) === tag)

  const hasConsumed =
    matchedVideos.length > 0 || matchedArticles.length > 0 ||
    matchedOthers.length > 0 || matchedBooks.length > 0 || matchedResources.length > 0 ||
    matchedArtists.length > 0

  if (
    posts.length === 0 && tils.length === 0 && matchedNotes.length === 0 && matchedIssues.length === 0 &&
    matchedProjects.length === 0 && matchedPubs.length === 0 && !hasConsumed
  ) notFound()

  const displayTag =
    posts[0]?.tags.find((t) => normTag(t) === tag) ??
    tils[0]?.tags?.find((t) => normTag(t) === tag) ??
    matchedNotes[0]?.tags.find((t) => normTag(t) === tag) ??
    matchedIssues[0]?.tags.find((t) => normTag(t) === tag) ??
    matchedProjects[0]?.technologies.find((t) => normTag(t) === tag) ??
    matchedPubs[0]?.keywords?.find((k) => normTag(k) === tag) ??
    matchedVideos[0]?.tags.find((t) => normTag(t) === tag) ??
    matchedArticles[0]?.tags.find((t) => normTag(t) === tag) ??
    matchedOthers[0]?.tags.find((t) => normTag(t) === tag) ??
    matchedBooks[0]?.genre ??
    matchedResources[0]?.category ??
    matchedArtists[0]?.genre ??
    tag

  const total =
    posts.length + tils.length + matchedNotes.length + matchedIssues.length + matchedProjects.length + matchedPubs.length +
    matchedVideos.length + matchedArticles.length + matchedOthers.length + matchedBooks.length +
    matchedResources.length + matchedArtists.length

  return (
    <div className="container max-w-2xl py-24 space-y-12">
      <div className="space-y-6">
        <Link
          href="/tags"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All tags
        </Link>
        <PageHeader
          title={displayTag}
          description={
            <>
              {total} {total === 1 ? "entry" : "entries"} tagged with{" "}
              <span className="text-foreground font-medium">{displayTag}</span>
            </>
          }
        />
      </div>

      {posts.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Blog posts</h2>
          <ul className="space-y-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {post.title}
                    </p>
                    <p className="max-w-[80ch] text-xs text-muted-foreground line-clamp-1 max-sm:line-clamp-2">{post.description}</p>
                  </div>
                  <p className="text-xs tabular-nums text-muted-foreground shrink-0">
                    {fmtDate(post.date)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tils.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">TIL entries</h2>
          <ul className="space-y-3">
            {tils.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={`/til/${entry.id}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">{entry.category}</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {entry.title}
                    </p>
                  </div>
                  <p className="text-xs tabular-nums text-muted-foreground shrink-0">
                    {fmtDate(entry.date)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {matchedNotes.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Notes</h2>
          <ul className="space-y-3">
            {matchedNotes.map((note) => (
              <li key={note.slug}>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {note.title}
                    </p>
                    <p className="max-w-[80ch] text-xs text-muted-foreground line-clamp-1 max-sm:line-clamp-2">{note.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {matchedIssues.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Newsletter</h2>
          <ul className="space-y-3">
            {matchedIssues.map((issue) => (
              <li key={issue.slug}>
                <Link
                  href={`/newsletter/${issue.slug}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {issue.title}
                    </p>
                    <p className="max-w-[80ch] text-xs text-muted-foreground line-clamp-1 max-sm:line-clamp-2">{issue.subtitle}</p>
                  </div>
                  <p className="text-xs tabular-nums text-muted-foreground shrink-0">
                    {fmtDate(issue.date)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {matchedProjects.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Projects</h2>
          <ul className="space-y-3">
            {matchedProjects.map((project) => (
              <li key={project.id}>
                <Link
                  href={`/projects/${project.id}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">{formatLabel(project.category, CATEGORY_LABELS)}</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {project.title}
                    </p>
                    <p className="max-w-[80ch] text-xs text-muted-foreground line-clamp-1 max-sm:line-clamp-2">{project.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {matchedPubs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Publications</h2>
          <ul className="space-y-3">
            {matchedPubs.map((pub) => (
              <li key={pub.id}>
                <Link
                  href={`/publications/${pub.id}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">{formatLabel(pub.type)}</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {pub.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{pub.venue}, {pub.year}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(matchedVideos.length > 0 || matchedArticles.length > 0 || matchedOthers.length > 0 || matchedBooks.length > 0 || matchedResources.length > 0 || matchedArtists.length > 0) && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Consumed</h2>
          <ul className="space-y-3">
            {matchedArtists.map((artist) => (
              <li key={artist.name}>
                <Link
                  href={`/consumed/music/${consumedSlug(artist.name)}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">Artist</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {artist.name}
                    </p>
                    <p className="max-w-[80ch] text-xs text-muted-foreground line-clamp-1 max-sm:line-clamp-2">{artist.note}</p>
                  </div>
                </Link>
              </li>
            ))}
            {matchedBooks.map((book) => (
              <li key={book.title}>
                <Link
                  href={`/consumed/books/${consumedSlug(book.title)}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">Book</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {book.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{book.author}</p>
                  </div>
                </Link>
              </li>
            ))}
            {matchedVideos.map((video) => (
              <li key={video.id}>
                <Link
                  href={`/consumed/videos/${consumedSlug(video.title)}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">Video</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {video.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{video.channel}</p>
                  </div>
                </Link>
              </li>
            ))}
            {matchedArticles.map((article) => (
              <li key={article.title}>
                <Link
                  href={`/consumed/articles/${consumedSlug(article.title)}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">Article</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {article.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{article.source}</p>
                  </div>
                </Link>
              </li>
            ))}
            {matchedOthers.map((other) => (
              <li key={other.title}>
                <Link
                  href={`/consumed/others/${consumedSlug(other.title)}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">Other</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {other.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{other.source}</p>
                  </div>
                </Link>
              </li>
            ))}
            {matchedResources.map((resource) => (
              <li key={resource.title}>
                <Link
                  href={`/consumed/resources/${consumedSlug(resource.title)}`}
                  className="group flex items-start justify-between gap-4 max-xs:flex-col max-xs:gap-1.5 rounded-lg border border-border/60 bg-muted/30 hover:bg-muted/60 hover:border-primary/40 p-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0 max-w-full">
                    <p className="text-xs font-medium text-primary">Resource</p>
                    <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2 max-sm:line-clamp-none">
                      {resource.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{resource.category}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
