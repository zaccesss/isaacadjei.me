import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "@/components/shared/IntentLink"
import { ArrowLeft, ArrowRight, Clock, Calendar, ExternalLink } from "lucide-react"
import { getPostBySlug, getPublishedPosts, getMainListPosts, getAdjacentPosts, getSeriesPosts, SERIES_LABELS, type PostType } from "@/data/blog"
import { projects } from "@/data/projects"
import Tag, { postTypeLabelClass } from "@/components/shared/lists/Tag"
import { highlightBlocks } from "@/lib/content/highlight"
import ReadingProgress from "@/components/shared/scroll/ReadingProgress"
import HashScroll from "@/components/shared/scroll/HashScroll"
import ScrollDepthTracker from "@/components/blog/ScrollDepthTracker"
import { renderBlock, buildHeadingIds } from "@/components/shared/markdown/ContentBlocks"
import TableOfContents from "@/components/shared/markdown/TableOfContents"
import { collectTocHeadings, COMMENTS_SECTION, REACTIONS_SECTION } from "@/lib/content/toc"
import BlogReactions from "@/components/shared/BlogReactions"
import SeriesBanner from "@/components/shared/SeriesBanner"
import ShareButton from "@/components/shared/ShareButton"
import GiscusComments from "@/components/blog/GiscusComments"
import CommentOnLinks, { REPLY_ANYWHERE } from "@/components/blog/CommentOnLinks"
import ThemedCover from "@/components/shared/media/ThemedCover"
import { routeShareImage, sharePage } from "@/lib/content/share-image"
import { cn } from "@/lib/utils"

export const revalidate = 604800

const TYPE_LABELS: Record<PostType, string> = {
  blog: "Blog",
  journal: "Journal",
  explainer: "Explainer",
  report: "Report",
  article: "Article",
  resources: "Resources",
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export async function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  if (!post.published) {
    return {
      robots: {
        index: false,
        follow: false,
      },
    }
  }
  const alt = post.cover_image ? post.cover_alt ?? `Cover picture of ${post.title}` : `${post.title}, a post by Isaac Adjei`
  return sharePage(
    {
      title: `Blog | ${post.title}`,
      description: post.description,
      alternates: {
        canonical: `https://isaacadjei.me/blog/${slug}`,
      },
      openGraph: {
        title: `Blog | ${post.title}`,
        type: "article",
        publishedTime: post.date,
      },
    },
    { image: routeShareImage(`/blog/${slug}`, alt, Boolean(post.cover_image)) },
  )
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  if (!post.published && process.env.NODE_ENV !== "development") notFound()
  const commentsOn = process.env.NEXT_PUBLIC_GISCUS_ENABLED?.toLowerCase() === "true"
  const linkedProject = post.projectSlug ? projects.find((p) => p.id === post.projectSlug) : null

  const relatedPosts = getMainListPosts()
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      ...p,
      sharedTags: p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .filter((p) => p.sharedTags > 0)
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, 3)

  const { prev, next } = getAdjacentPosts(slug)
  const seriesPosts = post.series ? getSeriesPosts(post.series) : []
  const seriesLabel = post.series ? (SERIES_LABELS[post.series] ?? post.series) : null
  const headingIds = buildHeadingIds(post.content)
  const highlighted = await highlightBlocks(post.content, (b) => (b.type === "code" ? { code: b.text, lang: b.lang } : null))
  const tocHeadings = collectTocHeadings(post.content, headingIds)

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      "@type": "Person",
      name: "Isaac Adjei",
      url: "https://isaacadjei.me",
    },
    publisher: {
      "@type": "Person",
      name: "Isaac Adjei",
    },
    url: `https://isaacadjei.me/blog/${slug}`,
    keywords: post.tags.join(", "),
    timeRequired: `PT${post.readingTime}M`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <ReadingProgress />
      <HashScroll />
      {post.published && <ScrollDepthTracker slug={slug} />}
    <div className="container max-w-2xl py-24 lg:max-w-5xl">
      <Link
        href="/blog"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All writing
      </Link>

      <div className="space-y-4 mb-10">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={postTypeLabelClass(post.type)}
          >
            {TYPE_LABELS[post.type]}
          </span>
          {!post.published && (
            <span className="inline-flex items-center text-xs font-semibold text-muted-foreground">
              Draft
            </span>
          )}
        </div>

        <h1 className="text-[2rem] sm:text-[2.5rem] font-bold tracking-tight leading-tight">{post.title}</h1>

        <p className="max-w-[68ch] text-lg text-muted-foreground leading-relaxed">{post.description}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 whitespace-nowrap text-sm text-muted-foreground tabular-nums">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3 w-3" />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3 w-3" />
            {post.readingTime} min read
          </span>
          <div className="ml-auto">
            <ShareButton title={`Blog | ${post.title}`} />
          </div>
        </div>

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}

        {post.archived && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            This is an older post. I keep it in the{" "}
            <Link
              href="/blog/archive"
              className="body-link"
            >
              archive
            </Link>
            .
          </p>
        )}

        {post.cover_image && (
          <figure className="mt-4 space-y-2">
            <div className="relative w-full aspect-4/3 sm:aspect-video md:aspect-21/9 overflow-hidden rounded-xl">
              <ThemedCover
                src={post.cover_image}
                darkSrc={post.cover_image_dark}
                alt={post.cover_alt ?? post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
            {post.cover_credit && (
              <figcaption className="text-xs text-center text-muted-foreground italic">{post.cover_credit}</figcaption>
            )}
          </figure>
        )}

        {post.headerLinks && post.headerLinks.length > 0 && (
          <div className="flex items-center gap-4 flex-wrap">
            {post.headerLinks.map((l, j) => {
              const cls = j === 0
                ? "inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary transition-colors font-medium"
                : "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              return l.url.startsWith("/") ? (
                <Link key={l.url} href={l.url} className={cls}>
                  <ExternalLink className="h-3.5 w-3.5" />
                  {l.label}
                </Link>
              ) : (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={cls}>
                  <ExternalLink className="h-3.5 w-3.5" />
                  {l.label}
                </a>
              )
            })}
          </div>
        )}

        {linkedProject && !post.headerLinks && (
          <div className="flex items-center gap-4 flex-wrap">
            <Link
              href={`/projects/${post.projectSlug}`}
              className="tap inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary transition-colors font-medium"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View project page
            </Link>
            {linkedProject.github && (
              <a
                href={linkedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="tap inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        )}
        <hr className="border-border/40" />
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-12 lg:items-start">
        <TableOfContents headings={tocHeadings} sections={post.published ? [REACTIONS_SECTION, COMMENTS_SECTION] : []} />
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          {seriesLabel && seriesPosts.length > 1 && (
            <SeriesBanner
              seriesLabel={seriesLabel}
              posts={seriesPosts}
              currentSlug={slug}
            />
          )}
          {(post.published || process.env.NODE_ENV === "development") && post.content.length > 0 ? (
            <div className="max-w-[68ch] space-y-6">
              {post.content.map((block, i) => renderBlock(block, i, headingIds, post.content[i - 1], highlighted))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border/60 p-12 text-center space-y-2">
              <p className="text-sm font-medium">This post is still being written.</p>
              <p className="text-xs text-muted-foreground">Check back soon.</p>
            </div>
          )}

          {post.published && (
            <div className="mt-16 pt-8 border-t border-border/40 space-y-8">
              <div id="reactions" className="space-y-4 scroll-mt-24">
                <div>
                  <h2 className="text-base font-semibold">Reactions</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">No login needed. Tap an emoji to let me know what landed.</p>
                </div>
                <BlogReactions slug={slug} />
              </div>
              <div id="comments" className="space-y-4 scroll-mt-24">
                <div>
                  <h2 className="text-base font-semibold">Comments</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {commentsOn ? "Have a thought, correction or question? Sign in with GitHub - I read every comment and reply where I can." : REPLY_ANYWHERE}
                  </p>
                </div>
                {commentsOn && <GiscusComments />}
                <CommentOnLinks path={`/blog/${slug}`} alongside={commentsOn} />
              </div>
            </div>
          )}

          {relatedPosts.length > 0 && (
            <div className={cn("pt-8 border-t border-border/40 space-y-4", post.published ? "mt-8" : "mt-16")}>
              <h2 className="text-base font-semibold">
                You might also like
              </h2>
              <div className="space-y-3">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-muted/20 px-4 py-3 hover:border-primary/40 hover:bg-muted/30 transition-colors"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                        {related.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1 max-sm:line-clamp-2 leading-relaxed">
                        {related.description}
                      </p>
                    </div>
                    <ArrowLeft className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary rotate-180 shrink-0 mt-0.5 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-border/40">
            <div className="grid grid-cols-2 gap-3 max-xs:grid-cols-1">
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}`}
                  className="group flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/20 px-4 py-3 hover:border-primary/40 hover:bg-muted/30 transition-colors"
                >
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group flex flex-col gap-1 rounded-lg border border-border/60 bg-muted/20 px-4 py-3 hover:border-primary/40 hover:bg-muted/30 transition-colors text-right ml-auto w-full"
                >
                  <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                    Next
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </div>
            <Link
              href="/blog"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All writing
            </Link>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
