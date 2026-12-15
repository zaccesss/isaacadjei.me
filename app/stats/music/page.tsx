import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import SpotifyAnalytics from "@/components/lab/SpotifyAnalytics"
import MusicHistory from "@/components/stats/MusicHistory"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { MusicMore } from "@/components/stats/StatsCharts"
import { getPublicStats } from "@/lib/stats/public-stats"
import { RecordsRow } from "@/components/stats/StatsExtras"
import { AnalyticsPeriodProvider, PeriodSelector } from "@/components/analytics"

export const metadata: Metadata = sharePage({
  title: "Music Stats",
  description: "My top tracks and artists, plus a year of listening history by day and hour.",
  alternates: {
    canonical: "https://isaacadjei.me/stats/music",
  },
}, { image: pageCard("/stats/music") })

export const revalidate = 3600

export default async function StatsMusicPage() {
  const stats = await getPublicStats()
  return (
    <AnalyticsPeriodProvider defaultPeriod="30d">
      <div className="container max-w-3xl py-24 space-y-8">
        <StatsPageHeader
          title="Music"
          description="What I listen to, from my top tracks and artists down to when in the day I actually play them."
        >
          <PeriodSelector className="max-w-full flex-wrap [&_button]:min-h-11 [&_button]:min-w-11" />
        </StatsPageHeader>
        <RecordsRow s={stats} show={["playsDay"]} />
        <MusicMore s={stats} />
        <MusicHistory />
        <SpotifyAnalytics />
      </div>
    </AnalyticsPeriodProvider>
  )
}
