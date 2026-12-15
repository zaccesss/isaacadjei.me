import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import WakatimeStats from "@/components/lab/WakatimeStats"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { CodingMore } from "@/components/stats/StatsCharts"
import { getPublicStats } from "@/lib/stats/public-stats"
import { getMilestones } from "@/lib/stats/stats-milestones"
import { RecordsRow, SoundtrackCard } from "@/components/stats/StatsExtras"
import { AnalyticsPeriodProvider, PeriodSelector } from "@/components/analytics"

export const metadata: Metadata = sharePage({
  title: "Coding Stats",
  description: "My WakaTime coding stats - daily trend, languages, projects, editors and when I actually code.",
  alternates: {
    canonical: "https://isaacadjei.me/stats/coding",
  },
}, { image: pageCard("/stats/coding") })

export const revalidate = 3600

export default async function StatsCodingPage() {
  const stats = await getPublicStats()
  return (
    <AnalyticsPeriodProvider defaultPeriod="30d">
      <div className="container max-w-3xl py-24 space-y-8">
        <StatsPageHeader
          title="Coding"
          description="Live WakaTime data - how much I code, in what, in which editor and when."
        >
          <PeriodSelector className="max-w-full flex-wrap [&_button]:min-h-11 [&_button]:min-w-11" />
        </StatsPageHeader>
        <CodingMore s={stats} milestones={getMilestones()} afterTiles={<><WakatimeStats /><RecordsRow s={stats} show={["streak", "codingDay"]} /></>} />
        <div className="grid gap-4 sm:grid-cols-2"><SoundtrackCard s={stats} /></div>
      </div>
    </AnalyticsPeriodProvider>
  )
}
