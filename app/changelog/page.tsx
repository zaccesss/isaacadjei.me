import type { Metadata } from "next"
import { Suspense } from "react"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { changelogChannel, feedAlternates } from "@/lib/content/feeds"
import { liveReleases } from "@/lib/content/archive"
import { releases } from "@/data/changelog/releases"
import FeedLink from "@/components/shared/FeedLink"
import PageHeader from "@/components/layout/PageHeader"
import ChangelogList from "@/components/changelog/ChangelogList"

export const metadata: Metadata = sharePage({
  title: "Changelog",
  description: "What has changed on isaacadjei.me, from the first commit to the latest update.",
  alternates: { canonical: "https://isaacadjei.me/changelog", types: feedAlternates("changelog") },
}, { image: pageCard("/changelog") })

export default function ChangelogPage() {
  const rows = liveReleases(releases)
  const months = new Set(rows.map((r) => r.date.slice(0, 7))).size
  return (
    <div className="container max-w-3xl py-24 space-y-12">
      <PageHeader
        title="Changelog"
        actions={<FeedLink href={changelogChannel.feedPath} label="Changelog RSS feed" />}
        description={
          <>
            What has changed on this site from the first commit to the latest update.
            The source is on{" "}
            <a href="https://github.com/zaccesss/isaacadjei.me" target="_blank" rel="noopener noreferrer" className="body-link">
              GitHub
            </a>
            .
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          {rows.length} releases over {months} months.
        </p>
      </PageHeader>

      <Suspense>
        <ChangelogList rows={rows} />
      </Suspense>
    </div>
  )
}
