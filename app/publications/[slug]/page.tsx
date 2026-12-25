import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "@/components/shared/IntentLink"
import { ArrowLeft, Download, FileText } from "lucide-react"
import { SiGithub, SiZenodo, SiGooglescholar } from "react-icons/si"
import { publications } from "@/data/respub"
import { Separator } from "@/components/ui/separator"
import ShareButton from "@/components/shared/ShareButton"
import { CHIP_CLASS, LABEL_CLASS } from "@/components/shared/lists/Tag"
import { citationStyles, highwireDate, zenodoRecordId } from "@/data/respub/cite"
import CitationPicker from "@/components/respub/CitationPicker"
import ZenodoStats from "@/components/respub/ZenodoStats"
import { routeShareImage, sharePage } from "@/lib/content/share-image"

const SITE = "https://isaacadjei.me"

const typeLabel: Record<string, string> = {
  "technical-note": "Technical Note",
  conference: "Conference Paper",
  journal: "Journal Article",
  preprint: "Preprint",
  "hardware-design": "Hardware Design",
  software: "Software",
}

export async function generateStaticParams() {
  return publications.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const pub = publications.find((p) => p.id === slug)
  if (!pub) return {}

  const description = pub.abstract ?? `${pub.venue}, ${pub.year}`

  return sharePage({
    title: `Publications | ${pub.title}`,
    description,
    alternates: {
      canonical: `https://isaacadjei.me/publications/${slug}`,
    },
    openGraph: {
      title: `Publications | ${pub.title}`,
    },
    other: {
      citation_title: pub.title,
      citation_author: pub.authors,
      citation_publication_date: highwireDate(pub),
      citation_doi: pub.doi,
      citation_publisher: pub.venue,
      ...(pub.pdfUrl ? { citation_pdf_url: pub.pdfUrl.startsWith("http") ? pub.pdfUrl : `${SITE}${pub.pdfUrl}` } : {}),
    },
  }, { image: routeShareImage(`/publications/${slug}`, `Title card: ${pub.title}`, false) })
}

export default async function PublicationSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const pub = publications.find((p) => p.id === slug)
  if (!pub) notFound()
  const styles = citationStyles(pub)
  const recordId = zenodoRecordId(pub)

  return (
    <div className="container max-w-3xl py-24 space-y-10">
      <Link
        href="/publications"
        className="tap inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Publications
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={LABEL_CLASS}>
            {typeLabel[pub.type] ?? pub.type}
          </span>
          <span className="text-xs text-muted-foreground">
            {pub.venue} · {pub.year}
          </span>
        </div>

        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[2rem] sm:text-[2.5rem] font-bold tracking-tight leading-tight">{pub.title}</h1>
          <ShareButton title={`Publications | ${pub.title}`} />
        </div>

        <p className="text-base text-muted-foreground">{pub.authors.join(", ")}</p>
        {recordId && <ZenodoStats recordId={recordId} />}
      </div>

      {pub.abstract && (
        <>
          <Separator />
          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">Abstract</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{pub.abstract}</p>
          </section>
        </>
      )}

      {pub.keywords && pub.keywords.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {pub.keywords.map((kw) => (
            <span key={kw} className={CHIP_CLASS}>
              {kw}
            </span>
          ))}
        </div>
      )}

      <Separator />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">Cite this work</h2>
        <CitationPicker styles={styles} title={pub.title} />
      </section>

      <Separator />

      <div className="flex items-center gap-x-4 gap-y-5.5 flex-wrap">
        <Link
          href={`https://doi.org/${pub.doi}`}
          target="_blank"
          rel="noopener noreferrer"
          className="tap flex items-center gap-1.5 text-sm font-mono text-primary hover:underline"
        >
          <FileText className="h-4 w-4" />
          {pub.doi}
        </Link>
        {pub.repoUrl && (
          <Link
            href={pub.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tap flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <SiGithub className="h-4 w-4" aria-hidden="true" />
            View the repository
            <span className="sr-only"> (opens in a new tab)</span>
          </Link>
        )}
        {pub.zenodoUrl && (
          <Link
            href={pub.zenodoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tap flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <SiZenodo aria-hidden="true" className="h-4 w-4" />
            View on Zenodo
          </Link>
        )}
        {pub.scholarUrl && (
          <Link
            href={pub.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tap flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <SiGooglescholar aria-hidden="true" className="h-4 w-4" />
            Google Scholar
          </Link>
        )}
        {pub.pdfUrl && (
          <a
            href={pub.pdfUrl}
            download
            className="tap flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        )}
      </div>
    </div>
  )
}
