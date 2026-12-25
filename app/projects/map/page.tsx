import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import PageHeader from "@/components/layout/PageHeader"
import ProjectMap from "@/components/projects/ProjectMap"
import { mapLanes, mapLinks, mapNodes, type MapNode } from "@/data/projects/map"
import { layoutMap, visibleMap } from "@/lib/projects/project-map"

export const metadata: Metadata = sharePage({
  title: "Project map",
  description: "How my projects led to one another: which one started the next and why, as a drawing and as a plain list.",
  alternates: { canonical: "https://isaacadjei.me/projects/map" },
}, { image: pageCard("/projects/map") })

const SHOW_DRAFTS = process.env.VERCEL_ENV !== "production"

function Name({ node }: { node: MapNode }) {
  if (!node.href) return <span className="font-medium text-foreground">{node.title}</span>
  return (
    <Link href={node.href} className="body-link inline-flex min-h-11 items-center font-medium">
      {node.title}
    </Link>
  )
}

export default function ProjectMapPage() {
  const { nodes, links } = visibleMap(mapNodes, mapLinks, SHOW_DRAFTS)
  const layout = layoutMap(nodes, links)
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const joined = new Set(links.flatMap((l) => [l.from, l.to]))
  const alone = nodes.filter((n) => !joined.has(n.id))

  return (
    <div className="container py-24 space-y-10">
      <PageHeader
        title="Project map"
        description={
          <>
            Most of what I build starts as a side job for something else. This page shows every project, which one led
            to which and the reason for each step.
          </>
        }
      >
        <p className="text-muted-foreground">
          Every project has its own page with photos, code and a write-up on{" "}
          <Link href="/projects" className="body-link inline-flex min-h-11 items-center">the projects page</Link>.
        </p>
      </PageHeader>

      <figure className="hidden lg:block">
        <ProjectMap layout={layout} />
        <figcaption className="mt-3 text-sm text-muted-foreground">
          Each arrow points from a project to the one it led to and the name above each group says what kind of
          project it holds. The lists below say the same in words.
        </figcaption>
      </figure>

      <section aria-labelledby="map-links" className="max-w-3xl space-y-3">
        <h2 id="map-links" className="text-xl font-semibold tracking-tight">Which project led to which</h2>
        <ul className="divide-y divide-border border-y border-border">
          {links.map((l) => {
            const from = byId.get(l.from)!
            const to = byId.get(l.to)!
            return (
              <li key={`${l.from}-${l.to}`} className="space-y-1 py-3">
                <p className="flex flex-wrap items-center gap-x-2">
                  <Name node={from} />
                  <span className="text-muted-foreground">led to</span>
                  <Name node={to} />
                  {to.planned && <span className="text-sm text-muted-foreground">(planned, not built yet)</span>}
                  {l.draft && <span className="text-sm font-medium text-foreground">(draft link: shown on previews only)</span>}
                </p>
                <p className="leading-relaxed text-muted-foreground">{l.why}</p>
              </li>
            )
          })}
        </ul>
      </section>

      {alone.length > 0 && (
        <section aria-labelledby="map-alone" className="max-w-3xl space-y-3">
          <h2 id="map-alone" className="text-xl font-semibold tracking-tight">Projects that stand on their own so far</h2>
          <ul className="divide-y divide-border border-y border-border">
            {alone.map((n) => (
              <li key={n.id} className="flex flex-wrap items-center gap-x-2 py-1">
                <Name node={n} />
                <span className="text-sm text-muted-foreground">
                  {mapLanes.find((l) => l.id === n.lane)?.label}{n.since ? `, ${n.since}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
