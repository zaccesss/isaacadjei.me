import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import InstallList from "@/components/install/InstallList"
import { installTools } from "@/data/install"
import { latestRelease, releaseDate } from "@/lib/integrations/github-releases"
import PageHeader from "@/components/layout/PageHeader"

export const revalidate = 86400

export const metadata: Metadata = sharePage({
  title: "Install",
  description: "Every tool I publish and how to install it: Homebrew, winget, Cargo, npm, editor marketplaces and browser stores. All free and open source.",
  alternates: { canonical: "https://isaacadjei.me/install" },
}, { image: pageCard("/install") })

export default async function InstallPage() {
  const releases = await Promise.all(installTools.map((t) => latestRelease(t.repo)))
  return (
    <div className="container max-w-3xl py-24 space-y-10">
      <PageHeader
        title="Install"
        description={
          <>
            Everything here is free and open source. Pick a tool, then the way you usually install software. The version
            beside each tool is its latest release. Earlier versions are on{" "}
            <Link href="/releases" className="body-link">the recent releases page</Link>.
          </>
        }
      >
        <nav aria-label="Tools on this page">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {installTools.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="inline-flex min-h-11 items-center text-primary underline-offset-2 hover:underline">{t.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <InstallList tools={installTools} releases={releases.map((r) => r && { tag: r.tag, url: r.url, dateText: releaseDate(r.date) })} />
    </div>
  )
}
