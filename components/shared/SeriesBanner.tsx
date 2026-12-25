import Link from "@/components/shared/IntentLink"
import { BookMarked } from "lucide-react"

interface SeriesPost {
  slug: string
  title: string
  seriesPart?: number
}

interface SeriesBannerProps {
  seriesLabel: string
  posts: SeriesPost[]
  currentSlug: string
}

export default function SeriesBanner({ seriesLabel, posts, currentSlug }: SeriesBannerProps) {
  if (posts.length < 2) return null

  return (
    <div className="space-y-3 mb-10 border-l-2 border-border pl-4">
      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
        <BookMarked className="h-3.5 w-3.5 shrink-0" />
        <span>Part of the &ldquo;{seriesLabel}&rdquo; series</span>
      </div>
      <ol className="space-y-1.5">
        {posts.map(({ slug, title, seriesPart }) => {
          const isCurrent = slug === currentSlug
          return (
            <li key={slug} className="flex items-start gap-2.5 text-sm">
              <span className="font-mono text-xs text-muted-foreground shrink-0 mt-0.5 w-5 text-right">
                {seriesPart ?? "·"}
              </span>
              {isCurrent ? (
                <span className="font-medium text-foreground leading-snug">{title}</span>
              ) : (
                <Link
                  href={`/blog/${slug}`}
                  className="text-muted-foreground hover:text-primary transition-colors leading-snug"
                >
                  {title}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
