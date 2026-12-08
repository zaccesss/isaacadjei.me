import { getPublishedTILEntries, getTILBySlug } from "@/data/til"
import { stripLinks } from "@/lib/content/markdown-links"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, titleCard, TITLE_CARD_SIZE } from "@/lib/content/title-card"

export const runtime = "nodejs"
export const size = TITLE_CARD_SIZE
export const contentType = "image/png"

export async function generateStaticParams() {
  return getPublishedTILEntries().map((e) => ({ slug: e.id }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = getTILBySlug(slug)
  if (!entry) return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)
  return titleCard(`TIL: ${entry.title}`, stripLinks(entry.body).replace(/[`*_]/g, ""))
}
