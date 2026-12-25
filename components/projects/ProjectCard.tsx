import { ViewTransition } from "react"
import Link from "@/components/shared/IntentLink"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { ProjectSummary } from "@/data/projects"
import { CATEGORY_LABELS } from "@/data/projects/labels"
import StatusBadge from "./StatusBadge"
import ThemedCover from "@/components/shared/media/ThemedCover"

interface Props {
  project: ProjectSummary
  priority?: boolean
  shallow?: boolean
}

export default function ProjectCard({ project, priority = false, shallow = false }: Props) {
  const cover = project.cover ?? project.images[0]
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background hover:border-foreground/50 motion-safe:transition-colors motion-safe:duration-150">
      {cover && (
        <ViewTransition name={`project-cover-${project.id}`} share="project-cover" default="none">
          <div className={cn("relative w-full bg-muted", shallow ? "aspect-2/1" : "aspect-16/10")}>
            <ThemedCover
              src={cover}
              darkSrc={project.cover ? project.coverDark : undefined}
              alt=""
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn("object-cover", project.coverFromTop && "object-top")}
            />
          </div>
        </ViewTransition>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <CardTitle className="text-xl leading-snug">
          <Link href={`/projects/${project.id}`} className="underline-offset-4 after:absolute after:inset-0 focus-visible:outline-none group-hover:underline">
            {project.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
        <p className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-sm tabular-nums text-muted-foreground">
          {project.status ? <StatusBadge status={project.status} className="text-sm" /> : project.ongoing && <span>Ongoing</span>}
          {project.category !== "other" && <span>{CATEGORY_LABELS[project.category] ?? project.category}</span>}
          <span>{project.date}</span>
        </p>
      </div>
    </Card>
  )
}
