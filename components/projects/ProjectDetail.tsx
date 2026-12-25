import { ViewTransition, type ReactNode } from "react"
import Link from "@/components/shared/IntentLink"
import { ArrowLeft, ExternalLink, Globe } from "lucide-react"
import { FaGithub as Github } from "react-icons/fa6"
import Clip from "./Clip"
import ColourSwatches from "./ColourSwatches"
import ImageGallery from "./ImageGallery"
import StatusBadge from "./StatusBadge"
import { FrequencyResponse, HardwareModels, LiftSimulation, MillSimulation, ZacessStudio } from "./LazyParts"
import type { LabMeasurementPoint } from "./FrequencyResponse"
import { Diagram } from "@/components/analytics/Diagram"
import HeadingLink from "@/components/shared/markdown/HeadingLink"
import ShareButton from "@/components/shared/ShareButton"
import TableOfContents from "@/components/shared/markdown/TableOfContents"
import ThemedCover from "@/components/shared/media/ThemedCover"
import { renderBlock, buildHeadingIds, renderInline } from "@/components/shared/markdown/ContentBlocks"
import { Button } from "@/components/ui/button"
import { collectTocHeadings, type TocHeading } from "@/lib/content/toc"
import { releaseDate, type LatestRelease } from "@/lib/integrations/github-releases"
import type { Project, ProjectBlock } from "@/data/projects"
import { CATEGORY_LABELS } from "@/data/projects/labels"
import mediaManifest from "@/data/media-manifest.json"

interface Props {
  project: Project
  measurements?: LabMeasurementPoint[]
  highlighted?: Record<number, string>
  releases?: { name: string; repo: string; release: LatestRelease | null }[]
}

function shapeOf(src: string): string {
  const entry = (mediaManifest as Record<string, { w?: number; ht?: number }>)[src]
  return entry?.w && entry.ht ? `${entry.w} / ${entry.ht}` : "16 / 10"
}

const sameUrl = (a: string, b: string) => a.replace(/\/+$/, "").replace("://www.", "://") === b.replace(/\/+$/, "").replace("://www.", "://")

const TEXT = "max-w-[42rem]"
const WRITE_UP = [
  "project-part space-y-6 [&>p]:max-w-[42rem] [&>ul]:max-w-[42rem] [&>ol]:max-w-[42rem] [&>h3]:max-w-[42rem] [&>aside]:max-w-[42rem] [&>h3]:pt-4",
  "[&>figure]:my-9 [&>figure:first-child]:mt-0",
  "[&>figure>img]:max-h-[40rem] [&>figure>img]:w-auto [&>figure>img]:max-w-full",
  "[&_figcaption]:text-left [&_figcaption]:text-sm [&_figcaption]:not-italic [&_figcaption]:text-foreground/80",
  "[&_table]:text-base [&_:is(th,td)]:px-2.5 [&_:is(th,td)]:py-2.5 sm:[&_:is(th,td)]:px-4 sm:[&_[data-short]]:whitespace-nowrap",
  "sm:[&_table:has(th:nth-child(6))_:is(th,td)]:px-2.5",
].join(" ")

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-10 first:border-t-0 first:pt-0">
      <h2 id={id} className="mb-5 max-w-[42rem] scroll-mt-24 text-[1.75rem] font-semibold leading-tight tracking-tight">
        <HeadingLink id={id}>{title}</HeadingLink>
      </h2>
      {children}
    </section>
  )
}

function LinkList({ links }: { links: { label: string; url: string }[] }) {
  return (
    <ul className="-my-1.5">
      {links.map((l) => {
        const external = l.url.startsWith("http")
        return (
          <li key={l.url}>
            <a href={l.url} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex min-h-11 items-center py-1.5 leading-snug">
              <span>
                <span className="body-link">{l.label}</span>
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function ProjectDetail({ project, measurements, highlighted, releases }: Props) {
  const blocks = project.sections ?? []
  const sectionIds = buildHeadingIds(blocks)
  const taken = new Set(sectionIds.values())
  const fixedId = (base: string) => (taken.has(base) ? `${base}-section` : base)
  const cover = project.cover ?? project.images[0]

  const draw = (block: ProjectBlock, i: number) => {
    if (block.type === "studio") return <ZacessStudio key={i} />
    if (block.type === "models") return <HardwareModels key={i} models={block.models} />
    if (block.type === "simulation") return block.machine === "lift" ? <LiftSimulation key={i} caption={block.caption} /> : <MillSimulation key={i} caption={block.caption} />
    if (block.type === "swatches") return <ColourSwatches key={i} items={block.items} caption={block.caption} />
    if (block.type === "clip") return <Clip key={i} src={block.src} poster={block.poster} alt={block.alt} caption={block.caption} captions={block.captions} />
    if (block.type === "diagram") {
      return (
        <figure key={i} className="space-y-3 rounded-lg border border-border p-4">
          <Diagram code={block.code} label={block.caption} readable />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      )
    }
    return renderBlock(block, i, sectionIds, undefined, highlighted)
  }

  const starts = blocks.flatMap((b, i) => (b.type === "h2" ? [{ i, title: b.text }] : []))
  const parts = starts.map(({ i, title }, n) => ({
    id: sectionIds.get(i) ?? `part-${n + 1}`,
    title,
    content: blocks.slice(i + 1, starts[n + 1]?.i ?? blocks.length).map((b, j) => draw(b, i + 1 + j)),
  }))

  const clips = [
    ...(project.video ? [{ src: project.video, poster: undefined, alt: `${project.title} demo video`, caption: project.videoCaption, captions: project.videoCaptions }] : []),
    ...(project.clips ?? []),
  ]

  const first = project.demo ? { url: project.demo, label: project.demoLabel ?? "Live demo" } : project.website ? { url: project.website, label: "Website" } : null
  const site = project.demo && project.website && !sameUrl(project.demo, project.website) ? project.website : null
  const onButtons = [first?.url, site, project.github].filter((u): u is string => !!u)
  const links = (project.links ?? []).filter((l) => !onButtons.some((u) => sameUrl(l.url, u)))
  const involved = project.getInvolved && project.github
    ? [
        { label: "Contributing guide", url: `${project.github}/blob/main/CONTRIBUTING.md` },
        ...(project.getInvolved.discussions ? [{ label: "Ask a question", url: `${project.github}/discussions` }] : []),
        { label: "Report a bug or suggest a feature", url: `${project.github}/issues/new/choose` },
        ...(project.getInvolved.roadmap ? [{ label: "Roadmap", url: project.getInvolved.roadmap }] : []),
      ]
    : []
  const latest = (releases ?? []).flatMap((r) => (r.release ? [{ name: r.name, repo: r.repo, release: r.release }] : []))
  const linkGroups = [links, latest, involved].filter((g) => g.length > 0).length

  const facts: { term: string; value: ReactNode }[] = [
    ...(project.status
      ? [{ term: "Status", value: <StatusBadge status={project.status} className="flex text-base text-foreground" /> }]
      : project.ongoing
        ? [{ term: "Status", value: "Ongoing" }]
        : []),
    ...(project.category === "other" ? [] : [{ term: "Type", value: CATEGORY_LABELS[project.category] ?? project.category }]),
    { term: "Date", value: project.date },
    ...(project.team?.length ? [{ term: "Team", value: `${project.team.length} ${project.team.length === 1 ? "person" : "people"}` }] : []),
    ...(latest.length > 0 ? [{ term: "Latest release", value: `${latest[0].name} ${latest[0].release.tag}` }] : []),
  ]

  const ids = {
    overview: fixedId("overview"),
    highlights: fixedId("highlights"),
    frequency: fixedId("frequency-response"),
    team: fixedId("team"),
    clips: fixedId("clips"),
    gallery: fixedId("gallery"),
    tools: fixedId("technologies"),
    links: fixedId("links"),
    references: fixedId("references"),
  }
  const linksTitle = latest.length > 0 ? "Links and releases" : "Links"
  const contents: TocHeading[] = [
    { id: ids.overview, text: "Overview", level: 2 },
    { id: ids.highlights, text: "Key highlights", level: 2 },
    ...collectTocHeadings(blocks, sectionIds),
    ...(measurements?.length ? [{ id: ids.frequency, text: "Frequency response", level: 2 as const }] : []),
    ...(project.team?.length ? [{ id: ids.team, text: "Team", level: 2 as const }] : []),
    ...(clips.length > 0 ? [{ id: ids.clips, text: clips.length === 1 ? "A demo to watch" : "More to watch", level: 2 as const }] : []),
    ...(project.images.length > 0 ? [{ id: ids.gallery, text: "Gallery", level: 2 as const }] : []),
    ...(linkGroups > 0 ? [{ id: ids.links, text: linksTitle, level: 2 as const }] : []),
    ...(project.references?.length ? [{ id: ids.references, text: "References and further reading", level: 2 as const }] : []),
  ]

  return (
    <div className="container max-w-6xl pb-24 pt-14">
      <Button asChild variant="ghost" size="sm" className="mb-6 min-h-11 pl-0">
        <Link href="/projects">
          <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
          Back to projects
        </Link>
      </Button>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-x-14">
        <header className="space-y-5 lg:col-start-1 lg:row-start-1">
          <h1 className="text-[2rem] font-bold leading-tight tracking-tight sm:text-[2.5rem]">{project.title}</h1>
          <p className={`text-xl leading-relaxed text-foreground/80 ${TEXT}`}>{project.description}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {first && (
              <Button asChild size="sm" className="min-h-11 px-4">
                <a href={first.url} target="_blank" rel="noopener noreferrer">
                  {project.demo ? <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" /> : <Globe className="mr-2 h-4 w-4" aria-hidden="true" />}
                  {first.label}
                </a>
              </Button>
            )}
            {site && (
              <Button asChild variant="outline" size="sm" className="min-h-11 px-4">
                <a href={site} target="_blank" rel="noopener noreferrer">
                  <Globe className="mr-2 h-4 w-4" aria-hidden="true" />
                  Website
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild variant="outline" size="sm" className="min-h-11 px-4">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              </Button>
            )}
            <ShareButton title={project.title} label={onButtons.length === 0 ? "Share" : undefined} />
          </div>
        </header>

        <div className="mt-8 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-1.5">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-base tabular-nums sm:grid-cols-3 lg:mb-10 lg:grid-cols-1">
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-sm text-muted-foreground">{f.term}</dt>
                <dd className="font-medium leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
          <TableOfContents headings={contents} />
        </div>

        <dl id={ids.tools} className={`mt-4 scroll-mt-24 lg:col-start-1 lg:row-start-2 lg:mt-8 ${TEXT}`}>
          <dt className="text-sm text-muted-foreground">Built with</dt>
          <dd className="mt-1 text-base leading-relaxed text-foreground/90">{project.technologies.join(", ")}</dd>
        </dl>

        {cover && (
          <ViewTransition name={`project-cover-${project.id}`} share="project-cover" default="none">
            <div className="relative mt-10 w-full overflow-hidden rounded-xl border border-border bg-muted lg:col-start-1 lg:row-start-3" style={{ aspectRatio: shapeOf(cover) }}>
              <ThemedCover
                src={cover}
                darkSrc={project.cover ? project.coverDark : undefined}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 808px"
                className="object-cover"
              />
            </div>
          </ViewTransition>
        )}

        <div className="mt-14 min-w-0 space-y-16 lg:col-start-1 lg:row-start-4">
          <Part id={ids.overview} title="Overview">
            <div className={`space-y-6 ${TEXT}`}>
              {project.longDescription.split("\n\n").map((para, i) => (
                <p key={i} className="text-lg leading-[1.7] text-foreground/90">{renderInline(para)}</p>
              ))}
            </div>
          </Part>

          <Part id={ids.highlights} title="Key highlights">
            <ul className={`list-none space-y-3 pl-0 ${TEXT}`}>
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-lg leading-[1.6] text-foreground/90">
                  <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                  <span className="min-w-0">{renderInline(h)}</span>
                </li>
              ))}
            </ul>
          </Part>

          {parts.map((part) => (
            <Part key={part.id} id={part.id} title={part.title}>
              <div className={WRITE_UP}>{part.content}</div>
            </Part>
          ))}

          {!!measurements?.length && (
            <Part id={ids.frequency} title="Frequency response">
              <div className="space-y-6">
                <p className={`text-lg leading-[1.7] text-foreground/90 ${TEXT}`}>
                  Real hand-logged readings across breadboard and PCB builds, plus a theoretical curve calculated from the
                  reported component values: the standard Bode plot shape for this kind of analogue design.
                </p>
                <FrequencyResponse measurements={measurements} />
              </div>
            </Part>
          )}

          {!!project.team?.length && (
            <Part id={ids.team} title="Team">
              <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {project.team.map((m) => (
                  <li key={m.github}>
                    <a href={`https://github.com/${m.github}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 flex-wrap items-center gap-x-2 py-1">
                      <span className="body-link text-lg font-medium">{m.name}</span>
                      <span className="text-sm text-muted-foreground">@{m.github}</span>
                    </a>
                    <p className="text-base text-foreground/80">{m.role}</p>
                  </li>
                ))}
              </ul>
            </Part>
          )}

          {clips.length > 0 && (
            <Part id={ids.clips} title={clips.length === 1 ? "A demo to watch" : "More to watch"}>
              <ul className={clips.length > 1 ? "grid gap-x-6 gap-y-8 sm:grid-cols-2" : undefined}>
                {clips.map((clip) => (
                  <li key={clip.src}>
                    <Clip src={clip.src} poster={clip.poster} alt={clip.alt} caption={clip.caption} captions={clip.captions} />
                  </li>
                ))}
              </ul>
            </Part>
          )}

          {project.images.length > 0 && (
            <Part id={ids.gallery} title="Gallery">
              <ImageGallery images={project.images} title={project.title} />
            </Part>
          )}

          {linkGroups > 0 && (
            <Part id={ids.links} title={linksTitle}>
              <div className={`grid gap-x-10 gap-y-8 text-base sm:grid-cols-2 ${linkGroups === 3 ? "xl:grid-cols-3" : ""}`}>
                {links.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Read and use</h3>
                    <LinkList links={links} />
                  </div>
                )}
                {latest.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Latest releases</h3>
                    <ul className="-my-1.5">
                      {latest.map((r) => (
                        <li key={r.repo}>
                          <a href={r.release.url} target="_blank" rel="noopener noreferrer" className="block min-h-11 py-1.5 leading-snug">
                            <span className="body-link">{r.name} {r.release.tag}</span>
                            <span className="sr-only"> (release notes open in a new tab)</span>
                            <span className="block text-sm text-muted-foreground">{releaseDate(r.release.date)}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {involved.length > 0 && (
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">Get involved</h3>
                    <LinkList links={involved} />
                  </div>
                )}
              </div>
            </Part>
          )}

          {!!project.references?.length && (
            <Part id={ids.references} title="References and further reading">
              <ol className={`list-none space-y-3 pl-0 ${TEXT}`}>
                {project.references.map((r, j) => (
                  <li key={r.url} className="flex gap-3 text-base leading-relaxed text-foreground/90">
                    <span className="shrink-0 tabular-nums text-muted-foreground">{j + 1}.</span>
                    <span className="min-w-0">
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="body-link">{r.title}</a>
                      {r.note && <span className="text-muted-foreground"> {renderInline(r.note)}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </Part>
          )}
        </div>
      </div>
    </div>
  )
}
