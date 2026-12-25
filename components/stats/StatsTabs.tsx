"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "@/components/shared/IntentLink"
import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { HubOverview, OverviewMore, CodingMore, MusicMore, GamingMore, ApplicationsMore, WritingStats, GitHubPatterns } from "./StatsCharts"
import type { WritingExtra } from "./chart-data"
import { HubCards } from "./HubCards"
import { OpenSourceStats } from "./OpenSourceStats"
import type { OpenSourceStats as OSStats } from "@/lib/opensource/open-source"
import { AnalyticsPeriodProvider, PeriodSelector } from "@/components/analytics"
import type { PublicStats } from "@/lib/stats/public-stats"
import type { ResearchStats as ResearchStatsData } from "@/lib/stats/research-stats"
import { ReleaseStats, ResearchStats } from "@/components/stats/ResearchStats"
import type { Milestone } from "@/lib/stats/stats-milestone-place"
import { RecordsRow, SoundtrackCard, GitHubMonths } from "./StatsExtras"
import type { getContentStats } from "@/lib/content/content-stats"

type Content = ReturnType<typeof getContentStats>

function PanelLoading() {
  return <div className="h-40 rounded-2xl border border-border/60 bg-muted/30 motion-safe:animate-pulse" />
}
const WakatimeStats = dynamic(() => import("@/components/lab/WakatimeStats"), { ssr: false, loading: PanelLoading })
const SpotifyAnalytics = dynamic(() => import("@/components/lab/SpotifyAnalytics"), { ssr: false, loading: PanelLoading })
const MusicHistory = dynamic(() => import("./MusicHistory"), { ssr: false, loading: PanelLoading })
const GamingPanel = dynamic(() => import("@/components/lab/GamingPanel"), { ssr: false, loading: PanelLoading })
const GamingHistory = dynamic(() => import("./GamingHistory").then((m) => m.GamingHistory), { ssr: false, loading: PanelLoading })
const PublicApplicationsMap = dynamic(() => import("./PublicApplicationsMap").then((m) => m.PublicApplicationsMap), { ssr: false, loading: PanelLoading })
const TopLocationsChart = dynamic(() => import("./TopLocationsChart"), { ssr: false, loading: PanelLoading })
const GitHubActivityChart = dynamic(() => import("./GitHubActivityChart"), { ssr: false, loading: PanelLoading })
const GitHubYearlyChart = dynamic(() => import("./GitHubYearlyChart"), { ssr: false, loading: PanelLoading })
const GitHubStats = dynamic(() => import("@/components/shared/live/GitHubStats"), { ssr: false, loading: PanelLoading })

const TABS = [
  { id: "overview", label: "Overview", page: null, blurb: "" },
  { id: "coding", label: "Coding", page: "/stats/coding", blurb: "How much I code, in what and when, with the live editor panel." },
  { id: "github", label: "GitHub", page: "/stats/github", blurb: "Contributions day by day and year by year." },
  { id: "music", label: "Music", page: "/stats/music", blurb: "What I listen to and when, from my top tracks down to the hour." },
  { id: "gaming", label: "Gaming", page: "/stats/gaming", blurb: "Live status for my PS5 and gaming PC and how I have been playing." },
  { id: "applications", label: "Applications", page: "/stats/applications", blurb: "Where my job search reaches: a live map of cities and the countries behind it, counts only." },
  { id: "writing", label: "Writing and projects", page: "/stats/writing", blurb: "What I write and build, month by month." },
  { id: "research", label: "Research", page: "/stats/research", blurb: "What I have published and how often it is read and how far each line of research has got." },
  { id: "releases", label: "Releases", page: "/stats/releases", blurb: "How this site has been released, month by month, counted from its own changelog." },
  { id: "open-source", label: "Open source", page: "/open-source", blurb: "What I have contributed to open source projects, with a link to each piece of work on the full page." },
] as const
type Tab = (typeof TABS)[number]["id"]

const noSubscribe = () => () => {}
const readHash = () => window.location.hash.slice(1)
const serverHash = () => ""
const asTab = (hash: string): Tab => (TABS.some((t) => t.id === hash) ? hash : "overview") as Tab

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold">{children}</h2>
}

export function StatsTabs({ s, c, os, rs, milestones = [], wx }: { s: PublicStats; c: Content; os: OSStats; rs?: ResearchStatsData; milestones?: Milestone[]; wx?: WritingExtra }) {
  const hash = useSyncExternalStore(noSubscribe, readHash, serverHash)
  const [chosen, setTab] = useState<Tab | null>(null)
  const tab = chosen ?? asTab(hash)
  const active = TABS.find((t) => t.id === tab)!
  const choose = (id: Tab) => {
    setTab(id)
    try {
      window.history.replaceState(null, "", id === "overview" ? window.location.pathname : `#${id}`)
    } catch {
      // the address just keeps its old hash; the tab still changes
    }
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 rounded-lg border border-border bg-muted/30 p-1" role="tablist" aria-label="Stats areas">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => choose(t.id)}
            className={`min-h-11 scroll-mt-24 rounded-md border px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${tab === t.id ? "border-primary bg-background font-semibold text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {active.page && (
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <p className="text-sm text-muted-foreground max-w-xl">{active.blurb}</p>
          <Link href={active.page} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-2">
            Open the {active.label.replace(/^[A-Z](?=[a-z]+( |$))/, (first) => first.toLowerCase())} page <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      )}

      {tab === "overview" && (
        <div className="space-y-8">
          <section className="space-y-3"><Heading>At a glance</Heading><HubOverview s={s} c={c} milestones={milestones} /></section>
          <RecordsRow s={s} show={["streak", "codingDay", "githubWeek", "gamingSession", "playsDay"]} />
          <section className="space-y-3"><Heading>Explore each area</Heading><HubCards s={s} c={c} rs={rs} /></section>
          <section className="space-y-3"><Heading>How it all compares</Heading><div className="grid gap-4 sm:grid-cols-2"><SoundtrackCard s={s} /></div><OverviewMore s={s} c={c} /></section>
        </div>
      )}

      {tab !== "overview" && tab !== "writing" && tab !== "applications" && tab !== "open-source" && tab !== "research" && tab !== "releases" ? (
        <AnalyticsPeriodProvider defaultPeriod="30d">
          <div className="space-y-8">
            <div className="flex justify-end"><PeriodSelector /></div>
            {tab === "coding" && <CodingMore s={s} milestones={milestones} afterTiles={<><WakatimeStats /><RecordsRow s={s} show={["streak", "codingDay"]} /></>} />}
            {tab === "github" && <><RecordsRow s={s} show={["githubWeek"]} /><GitHubMonths s={s} milestones={milestones} /><GitHubPatterns s={s} /><GitHubStats /><GitHubActivityChart /><GitHubYearlyChart /></>}
            {tab === "music" && <><RecordsRow s={s} show={["playsDay"]} /><MusicMore s={s} /><MusicHistory /><SpotifyAnalytics /></>}
            {tab === "gaming" && <><RecordsRow s={s} show={["gamingSession"]} /><GamingPanel /><GamingHistory /><GamingMore s={s} /></>}
          </div>
        </AnalyticsPeriodProvider>
      ) : null}
      {tab === "applications" && (
        <div className="space-y-8">
          <PublicApplicationsMap />
          <ApplicationsMore s={s} />
          <TopLocationsChart />
        </div>
      )}
      {tab === "writing" && <WritingStats c={c} milestones={milestones} extra={wx} />}
      {tab === "research" && rs && <ResearchStats s={rs} />}
      {tab === "releases" && rs && <ReleaseStats releases={rs.releases} />}
      {tab === "open-source" && <OpenSourceStats s={os} />}
    </div>
  )
}
