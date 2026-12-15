import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { WritingHistory } from "@/components/stats/WritingHistory"
import { getRawContentItems, getConsumedStats } from "@/lib/content/content-stats"
import { AnalyticsPeriodProvider, PeriodSelector } from "@/components/analytics"
import { getMilestones } from "@/lib/stats/stats-milestones"

export const metadata: Metadata = sharePage({
  title: "Writing and Projects Stats",
  description: "Numbers about what I publish: posts, TILs, notes and newsletter issues by month, what I write about, my projects and what I read and watch.",
  alternates: { canonical: "https://isaacadjei.me/stats/writing" },
}, { image: pageCard("/stats/writing") })

export default function StatsWritingPage() {
  const { posts, til, projects, notes, issues } = getRawContentItems()
  const consumed = getConsumedStats()
  return (
    <AnalyticsPeriodProvider defaultPeriod="1y">
      <div className="container max-w-3xl py-24 space-y-8">
        <StatsPageHeader title="Writing and projects" description="What I publish, what I write about, what I build and what I read and watch, counted from my own content.">
          <PeriodSelector className="max-w-full flex-wrap [&_button]:min-h-11 [&_button]:min-w-11" />
        </StatsPageHeader>
        <WritingHistory posts={posts} til={til} projects={projects} notes={notes} issues={issues} consumed={consumed} milestones={getMilestones()} />
      </div>
    </AnalyticsPeriodProvider>
  )
}
