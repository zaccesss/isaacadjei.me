import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { projects } from "@/data/projects"
import { supabase } from "@/lib/core/supabase"
import ProjectDetail from "@/components/projects/ProjectDetail"
import HashScroll from "@/components/shared/scroll/HashScroll"
import { highlightBlocks } from "@/lib/content/highlight"
import { latestRelease } from "@/lib/integrations/github-releases"
import { routeShareImage, sharePage } from "@/lib/content/share-image"

export const revalidate = 86400

const LAB_PROJECT_LABELS: Record<string, string> = {
  "audio-amplifier": "Two-Stage Audio Amplifier",
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.id === slug)
  if (!project) return {}
  const alt = project.cover ? `Cover picture of ${project.title}` : `${project.title}, a project by Isaac Adjei`
  return sharePage(
    {
      title: `Project | ${project.title}`,
      description: project.description,
      alternates: {
        canonical: `https://isaacadjei.me/projects/${slug}`,
      },
      openGraph: {
        title: `Project | ${project.title}`,
      },
    },
    { image: routeShareImage(`/projects/${slug}`, alt, Boolean(project.cover)) },
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((p) => p.id === slug)
  if (!project) notFound()

  const labLabel = LAB_PROJECT_LABELS[slug]
  const measurements = labLabel
    ? (
        await supabase
          .from("lab_measurements")
          .select("measurement_set, frequency_hz, magnitude_db, phase_deg")
          .eq("project_label", labLabel)
          .order("frequency_hz", { ascending: true })
      ).data ?? []
    : []

  const highlighted = await highlightBlocks(project.sections, (b) => (b.type === "code" ? { code: b.text, lang: b.lang } : null))

  const releases = await Promise.all(
    (project.releaseRepos ?? []).map(async (r) => ({ name: r.name, repo: r.repo, release: await latestRelease(r.repo) })),
  )

  return (
    <>
      <HashScroll />
      <ProjectDetail project={project} measurements={measurements} highlighted={highlighted} releases={releases} />
    </>
  )
}
