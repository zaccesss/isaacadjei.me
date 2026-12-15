import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import GamingPanel from "@/components/lab/GamingPanel"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { GamingHistory } from "@/components/stats/GamingHistory"
import { GamingMore } from "@/components/stats/StatsCharts"
import { getPublicStats } from "@/lib/stats/public-stats"
import { RecordsRow } from "@/components/stats/StatsExtras"
import { AnalyticsPeriodProvider, PeriodSelector } from "@/components/analytics"

export const revalidate = 3600

export const metadata: Metadata = sharePage({
  title: "Gaming Status",
  description: "Live PS5 and gaming PC status - what I am playing right now or last played, plus my play history.",
  alternates: {
    canonical: "https://isaacadjei.me/stats/gaming",
  },
}, { image: pageCard("/stats/gaming") })

export default async function StatsGamingPage() {
  const stats = await getPublicStats()
  return (
    <AnalyticsPeriodProvider defaultPeriod="30d">
      <div className="container max-w-3xl py-24 space-y-8">
        <StatsPageHeader
          title="Gaming"
          description="Live status for my PS5 and gaming PC, plus how I have been playing lately."
        >
          <PeriodSelector className="max-w-full flex-wrap [&_button]:min-h-11 [&_button]:min-w-11" />
        </StatsPageHeader>
        <RecordsRow s={stats} show={["gamingSession"]} />
        <GamingPanel />
        <GamingHistory />
        <GamingMore s={stats} />
      </div>
    </AnalyticsPeriodProvider>
  )
}
