import { notFound } from "next/navigation"
import { PAGE_CARDS, cardForSlug, cardSlug, type CardPage } from "@/lib/content/page-cards"
import { TITLE_CARD_SIZE, titleCard } from "@/lib/content/title-card"

export const size = TITLE_CARD_SIZE
export const contentType = "image/png"
export const dynamicParams = false

export function generateStaticParams() {
  return (Object.keys(PAGE_CARDS) as CardPage[]).map((page) => ({ page: cardSlug(page) }))
}

export default async function Image({ params }: { params: Promise<{ page: string }> }) {
  const page = cardForSlug((await params).page)
  if (!page) notFound()
  const { title, description } = PAGE_CARDS[page]
  return titleCard(title, description)
}
