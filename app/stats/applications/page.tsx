import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { PublicApplicationsMap } from "@/components/stats/PublicApplicationsMap"
import TopLocationsChart from "@/components/stats/TopLocationsChart"
import { StatsPageHeader } from "@/components/stats/StatsPageHeader"
import { ApplicationsMore } from "@/components/stats/StatsCharts"
import { getPublicStats } from "@/lib/stats/public-stats"

export const metadata: Metadata = sharePage({
  title: "Application Geography",
  description: "Where my job search has reached, one pin per city - a count only, never a company, status, role or date.",
  alternates: {
    canonical: "https://isaacadjei.me/stats/applications",
  },
}, { image: pageCard("/stats/applications") })

export const revalidate = 3600

export default async function StatsApplicationsPage() {
  const stats = await getPublicStats()
  return (
    <div className="container max-w-3xl py-24 space-y-8">
      <StatsPageHeader
        title="Applications"
        description="Every city my job search has reached, sized by how many job opportunities I have tracked there - most are listings I found and logged, not places I have necessarily applied. A pin gives its count and nothing more specific than that ever leaves the database for this page."
      />
      <PublicApplicationsMap />
      <ApplicationsMore s={stats} />
      <TopLocationsChart />
    </div>
  )
}
