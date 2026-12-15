import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import type { LucideIcon } from "lucide-react"
import { History, Lightbulb, Newspaper, NotebookPen, PenLine, Rss } from "lucide-react"
import { FEEDS, feedAlternates, type FeedInfo } from "@/lib/content/feeds"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "Feeds",
  description: "Follow my writing or the site changelog in your RSS or Atom reader.",
  alternates: {
    canonical: "https://isaacadjei.me/feeds",
    types: feedAlternates(...FEEDS.map((feed) => feed.id)),
  },
}, { image: pageCard("/feeds") })

const ICONS: Record<FeedInfo["id"], LucideIcon> = {
  blog: PenLine,
  til: Lightbulb,
  notes: NotebookPen,
  newsletter: Newspaper,
  changelog: History,
  all: Rss,
}

export default function FeedsPage() {
  return (
    <div className="container max-w-3xl py-24 space-y-12">
      <PageHeader
        title="Feeds"
        description={
          <>
            Paste a feed address into your reader to follow my writing. The changelog has its own feed
            if you want to follow changes to the site.
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          New to feeds? They are a free, open way to follow websites in one app. Every feed here is Atom, which any RSS and Atom reader understands.{" "}
          <a
            href="https://aboutfeeds.com/"
            className="font-medium body-link"
          >
            Read the beginner guide at About Feeds
          </a>
          .
        </p>
      </PageHeader>

      <ul className="grid gap-4 sm:grid-cols-2">
        {FEEDS.map((feed) => {
          const Icon = ICONS[feed.id]
          return (
            <li key={feed.id} id={feed.id} className="scroll-mt-24 [&:target>a]:border-primary">
              <a
                href={feed.href}
                aria-label={`${feed.title} feed: ${feed.description}`}
                className="group flex h-full flex-col gap-3 rounded-lg border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-muted/40 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">{feed.title}</h2>
                </div>
                <p className="text-base leading-relaxed">{feed.description}</p>
                <p className="mt-auto [overflow-wrap:anywhere] font-mono text-[0.8125rem] text-muted-foreground">
                  isaacadjei.me<wbr />{feed.href}
                </p>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
