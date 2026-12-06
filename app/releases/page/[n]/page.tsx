import { notFound, permanentRedirect } from "next/navigation"

export default async function ReleasesOlderPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params
  if (!/^\d+$/.test(n) || Number(n) < 1) notFound()
  permanentRedirect(Number(n) === 1 ? "/releases" : `/releases?page=${Number(n)}`)
}
