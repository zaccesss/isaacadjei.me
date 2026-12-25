import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { ReleaseStats } from "@/components/stats/ResearchStats"
import { releaseStats } from "@/lib/stats/research-stats"

export const metadata: Metadata = sharePage({
  title: "Release Stats",
  description: "Numbers about how this site has been released: releases by month, the running total, kinds of change, size of release and the days I release.",
  alternates: { canonical: "https://isaacadjei.me/stats/releases" },
}, { image: pageCard("/stats/releases") })

export default function StatsReleasesPage() {
  return (
    <div className="container max-w-3xl py-24 space-y-8">
      <StatsPageHeader title="Releases" description="How this site has been released since its first commit, counted from its own changelog." />
      <p className="text-muted-foreground">
        For the releases of my other projects, see{" "}
        <Link href="/releases" className="body-link inline-flex min-h-11 items-center">recent releases</Link>.
      </p>
      <ReleaseStats releases={releaseStats()} />
    </div>
  )
}
