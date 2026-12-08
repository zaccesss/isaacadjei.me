import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { notFound } from "next/navigation"
import ReleasesView, { loadReleases } from "@/components/releases/ReleasesView"
import { repoSlug } from "@/lib/integrations/github-releases"

export const revalidate = 86400

const slugs = async () => [...new Set((await loadReleases()).flatMap((r) => (r.repo ? [repoSlug(r.repo)] : [])))]

export async function generateStaticParams() {
  return (await slugs()).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const one = (await loadReleases()).find((r) => r.repo && repoSlug(r.repo) === slug)
  return sharePage({
    title: one ? `Releases of ${one.name}` : "Releases",
    description: one ? `Every release of ${one.name}, newest first.` : undefined,
    alternates: { canonical: `https://isaacadjei.me/releases/project/${slug}` },
  })
}

export default async function ProjectReleasesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!(await slugs()).includes(slug)) notFound()
  return <ReleasesView slug={slug} />
}
