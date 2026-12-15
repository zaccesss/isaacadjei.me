import type { Metadata } from "next"
import { ChevronDown } from "lucide-react"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { feedAlternates } from "@/lib/content/feeds"
import SubscribeBox from "@/components/shared/newsletter/SubscribeBox"
import RecentIssues from "@/components/shared/newsletter/RecentIssues"
import { fetchNewsletterIssues } from "@/lib/newsletter/newsletter"
import PageHeader from "@/components/layout/PageHeader"
import FeedLink from "@/components/shared/FeedLink"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Newsletter",
  description:
    "Subscribe to my newsletter: engineering write-ups, project breakdowns, tech reflections and things I am building and learning. Written by Isaac Adjei.",
  alternates: {
    canonical: "https://isaacadjei.me/newsletter",
    types: feedAlternates("newsletter"),
  },
}, { image: pageCard("/newsletter") })

export default async function NewsletterPage() {
  const issues = await fetchNewsletterIssues()
  return (
    <div className="container max-w-4xl py-24 space-y-12">
      <PageHeader
        title="Newsletter"
        actions={<FeedLink href="/newsletter/feed.xml" label="Newsletter RSS feed" />}
        description="A letter every other Friday about what I have been building and learning, with shorter issues on Wednesdays."
      >
        <div className="flex flex-wrap items-start gap-x-6">
          <a href="#recent-issues" className="inline-flex min-h-11 items-center body-link">Browse past issues</a>
          <details className="group max-w-[60ch]">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
              What arrives each week?
              <ChevronDown className="h-4 w-4 motion-safe:transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="text-base leading-relaxed">One Wednesday I write Midweek about people, sport and culture. The next I cover an engineering story in Outside. Each Friday letter includes both Wednesday issues and everything I have published since the previous letter.</p>
          </details>
        </div>
      </PageHeader>

      <SubscribeBox id="subscribe" />

      <RecentIssues issues={issues} />

    </div>
  )
}
