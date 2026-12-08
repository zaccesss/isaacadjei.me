import { projects } from "@/data/projects"
import { coverShareJpeg, jpegResponse } from "@/lib/content/share-cover"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, TITLE_CARD_SIZE, titleCard } from "@/lib/content/title-card"

export const runtime = "nodejs"

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }))
}
export const size = TITLE_CARD_SIZE

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projects.find((p) => p.id === slug)
  if (!project) return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)

  const cover = project.cover ? await coverShareJpeg(project.cover) : null
  if (cover) return jpegResponse(cover)
  return titleCard(project.title, project.description)
}
