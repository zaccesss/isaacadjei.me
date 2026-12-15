import Link from "@/components/shared/IntentLink"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { releases } from "@/data/changelog/releases"
import { liveReleases } from "@/lib/content/archive"
import { writtenDate } from "@/lib/content/archive-dates"
import { feedAlternates } from "@/lib/content/feeds"
import { Release } from "@/components/changelog/Release"
import { CopyVersion } from "@/components/changelog/CopyVersion"
import { pageCard } from "@/lib/content/page-cards"
import { sharePage } from "@/lib/content/share-image"
import { SITE_URL } from "@/lib/constants"

export const dynamicParams = false

type Props = { params: Promise<{ version: string }> }

export function generateStaticParams() {
  return liveReleases(releases).map(({ version }) => ({ version }))
}

export async function generateMetadata({ params }: Props) {
  const { version } = await params
  const row = liveReleases(releases).find(r => r.version === version)
  if (!row) notFound()
  return sharePage({
    title: version + " | Changelog",
    description: "Release notes for " + version + " of isaacadjei.me, released on " + writtenDate(row.date) + ".",
    alternates: { canonical: SITE_URL + "/changelog/" + version, types: feedAlternates("changelog") },
  }, { image: pageCard("/changelog") })
}

export default async function ReleasePage({ params }: Props) {
  const { version } = await params
  const rows = liveReleases(releases)
  const index = rows.findIndex(r => r.version === version)
  if (index < 0) notFound()
  const older = rows[index + 1]
  const newer = rows[index - 1]
  return (
    <div className="container max-w-3xl space-y-8 py-24">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/changelog" className="inline-flex min-h-11 items-center gap-2 body-link"><ArrowLeft className="size-4" aria-hidden="true" />Changelog</Link>
        <CopyVersion version={rows[index].version} />
      </div>
      <Release row={rows[index]} latest={index === 0} full />
      <nav aria-label="Other releases" className="flex flex-wrap justify-between gap-2 border-t pt-4">
        {older && <Link className="inline-flex min-h-11 items-center body-link" href={"/changelog/" + older.version}>Older · {older.version}</Link>}
        {newer && <Link className="ml-auto inline-flex min-h-11 items-center body-link" href={"/changelog/" + newer.version}>Newer · {newer.version}</Link>}
      </nav>
    </div>
  )
}
