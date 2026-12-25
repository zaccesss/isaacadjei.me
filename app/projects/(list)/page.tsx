import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { projects, type ProjectSummary } from "@/data/projects"
import ProjectGrid from "@/components/projects/ProjectGrid"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "Projects",
  description:
    "My hardware, software and accessibility projects: embedded circuits, web apps, a tool that records and undoes what AI agents do and an accessible document reader.",
  alternates: {
    canonical: "https://isaacadjei.me/projects",
  },
}, { image: pageCard("/projects") })

const cards: ProjectSummary[] = projects.map(
  ({ id, title, description, technologies, category, date, status, ongoing, cover, coverDark, coverFromTop, images }) => ({
    id, title, description, technologies, category, date, status, ongoing, cover, coverDark, coverFromTop, images: images.slice(0, 1),
  }),
)

export default function ProjectsPage() {
  return (
    <div className="container py-24 space-y-10">
      <PageHeader
        title="Projects"
        description={
          <>
            Hardware, firmware and software I have built, with photos, code and write-ups.
          </>
        }
      >
        <p className="text-muted-foreground">
          To see how one project led to the next, open{" "}
          <Link href="/projects/map" className="body-link inline-flex min-h-11 items-center">the project map</Link>.
        </p>
      </PageHeader>
      <ProjectGrid projects={cards} />

      <p className="text-sm text-muted-foreground text-center pt-4">
        More projects and courses available on{" "}
        <a
          href="https://github.com/zaccesss"
          target="_blank"
          rel="noopener noreferrer"
          className="body-link font-medium"
        >
          GitHub
        </a>{" "}
        and{" "}
        <a
          href="https://github.com/zaccesss?tab=projects"
          target="_blank"
          rel="noopener noreferrer"
          className="body-link font-medium"
        >
          GitHub Projects
        </a>
        .
      </p>
    </div>
  )
}
