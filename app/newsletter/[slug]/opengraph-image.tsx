import { allIssues, getIssueBySlug } from "@/data/newsletter"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, titleCard, TITLE_CARD_SIZE } from "@/lib/content/title-card"

export const runtime = "nodejs"
export const size = TITLE_CARD_SIZE
export const contentType = "image/png"

export async function generateStaticParams() {
  return allIssues().filter((i) => i.published).map((i) => ({ slug: i.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const issue = getIssueBySlug(slug)
  if (!issue) return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)
  return titleCard(issue.title, issue.subtitle)
}
