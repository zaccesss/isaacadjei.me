import { getPostBySlug, getPublishedPosts } from "@/data/blog"
import { coverShareJpeg, jpegResponse } from "@/lib/content/share-cover"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, TITLE_CARD_SIZE, titleCard } from "@/lib/content/title-card"

export const runtime = "nodejs"

export async function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }))
}
export const size = TITLE_CARD_SIZE

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post || !post.published) return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)

  const cover = post.cover_image ? await coverShareJpeg(post.cover_image) : null
  if (cover) return jpegResponse(cover)
  return titleCard(post.title, post.description)
}
