import { publications } from "@/data/respub"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, titleCard, TITLE_CARD_SIZE } from "@/lib/content/title-card"

export const runtime = "nodejs"
export const size = TITLE_CARD_SIZE
export const contentType = "image/png"

export async function generateStaticParams() {
  return publications.map((p) => ({ slug: p.id }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const pub = publications.find((p) => p.id === slug)
  if (!pub) return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)
  return titleCard(pub.title, pub.abstract ?? `${pub.venue}, ${pub.year}`)
}
