import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import GitHubStats from "@/components/shared/live/GitHubStats"
import GitHubYearlyChart from "@/components/stats/GitHubYearlyChart"
import GitHubActivityChart from "@/components/stats/GitHubActivityChart"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { AnalyticsPeriodProvider, PeriodSelector } from "@/components/analytics"
import { getPublicStats } from "@/lib/stats/public-stats"
import { getMilestones } from "@/lib/stats/stats-milestones"
import { RecordsRow, GitHubMonths } from "@/components/stats/StatsExtras"
import { GitHubPatterns } from "@/components/stats/StatsCharts"

export const metadata: Metadata = sharePage({
  title: "GitHub Stats",
  description: "My GitHub contribution history, top languages and top repos.",
  alternates: {
    canonical: "https://isaacadjei.me/stats/github",
  },
}, { image: pageCard("/stats/github") })

export const revalidate = 3600

export default async function StatsGitHubPage() {
  const stats = await getPublicStats()
  return (
    <AnalyticsPeriodProvider defaultPeriod="30d">
      <div className="container max-w-3xl py-24 space-y-8">
        <StatsPageHeader
          title="GitHub"
          description="A full year of contribution history, top languages and top repos, straight from my GitHub profile."
        >
          <PeriodSelector className="max-w-full flex-wrap [&_button]:min-h-11 [&_button]:min-w-11" />
        </StatsPageHeader>
        <RecordsRow s={stats} show={["githubWeek"]} />
        <GitHubMonths s={stats} milestones={getMilestones()} />
        <GitHubPatterns s={stats} />
        <GitHubActivityChart />
        <GitHubYearlyChart />
        <GitHubStats />
      </div>
    </AnalyticsPeriodProvider>
  )
}
