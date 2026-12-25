import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import OpenSourceList from "@/components/opensource/OpenSourceList"
import { getOpenSourceStats } from "@/lib/opensource/open-source"
import { toListed } from "@/lib/opensource/open-source-list"
import PageHeader from "@/components/layout/PageHeader"

export const revalidate = 3600

export const metadata: Metadata = sharePage({
  title: "Open Source",
  description: "My contributions to open source projects: what each one changed, in which project and a link to the work.",
  alternates: { canonical: "https://isaacadjei.me/open-source" },
}, { image: pageCard("/open-source") })

export default async function OpenSourcePage() {
  const { contributions } = await getOpenSourceStats()

  return (
    <div className="container max-w-3xl py-24 space-y-10">
      <PageHeader title="Open source" description="Work I have contributed to other people's projects and to the tools I publish for everyone to use, all in the open. Each entry says what it changed and links to the work itself.">
        <p className="text-muted-foreground">
          I keep the numbers and charts for this work on the{" "}
          <Link href="/stats#open-source" className="body-link inline-flex min-h-11 items-center">stats page</Link>.
        </p>
      </PageHeader>

      {contributions.length > 0 ? (
        <OpenSourceList rows={toListed(contributions)} />
      ) : (
        <p className="text-sm text-muted-foreground">My contributions are not loading at the moment. Please try again in a little while.</p>
      )}
    </div>
  )
}
