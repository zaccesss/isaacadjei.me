import { getNotePostBySlug, notePosts } from "@/data/notes"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, titleCard, TITLE_CARD_SIZE } from "@/lib/content/title-card"

export const runtime = "nodejs"
export const size = TITLE_CARD_SIZE
export const contentType = "image/png"

export async function generateStaticParams() {
  return notePosts.filter((p) => p.published).map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getNotePostBySlug(slug)
  if (!post) return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)
  return titleCard(post.title, post.description)
}
