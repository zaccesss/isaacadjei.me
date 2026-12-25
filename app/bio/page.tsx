import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Download } from "lucide-react"
import CopyText from "@/components/bio/CopyText"
import PageHeader from "@/components/layout/PageHeader"
import { socialLinks } from "@/data/social"

export const metadata: Metadata = sharePage({
  title: "Bio and headshot",
  description: "A short bio, a longer one and a headshot of Isaac Adjei, for event programmes, publications and introductions.",
  alternates: { canonical: "https://isaacadjei.me/bio" },
}, { image: pageCard("/bio") })

const SHORT =
  "Isaac Adjei is an Electronic Engineering and Computer Science student at Aston University. He designs circuit boards, writes the firmware and software that run on them, builds accessible tools and contributes to open source."

const FULL =
  "Isaac Adjei is an Electronic Engineering and Computer Science student at Aston University in Birmingham, where he leads Peer Assisted Learning sessions in Python and electronics, serves as Treasurer of the Computing and Electronics Society and represents students as a Student and School Representative. In 2026 he was a Top 40 Finalist for the Black Heritage Undergraduate of the Year Award. He designs circuit boards, writes the firmware and software that run on them and builds accessible technology. He founded Zacess (a family of free high-contrast reading tools and themes that grew out of living with monocular vision), PHAEMOS (an open predictive maintenance platform) and MELOPHOS (light-guided instrument learning on any keyboard). Accessibility runs through all of his work: everything he builds works with a keyboard and a screen reader and never relies on colour or motion alone. He also contributes to open source: the Linux kernel, drone software, developer tools and accessibility fixes in projects that other people rely on."

const PROFILES = socialLinks.filter((l) => ["LinkedIn", "GitHub", "ORCID"].includes(l.name))
const HEADSHOT = "/press/isaac-adjei-headshot.jpg"
const button = "inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function Bio({ id, title, words, text }: { id: string; title: string; words: string; text: string }) {
  return (
    <section aria-labelledby={id} className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id={id} className="scroll-mt-24 text-xl font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{words}</p>
      </div>
      <blockquote className="border-l-2 border-primary pl-5 text-lg leading-relaxed text-foreground/90">{text}</blockquote>
      <CopyText text={text} label={`Copy the ${title.toLowerCase()}`} />
    </section>
  )
}

const count = (text: string) => `${text.split(/\s+/).length} words`

export default function BioPage() {
  return (
    <div className="container max-w-3xl space-y-12 py-24">
      <PageHeader
        title="Bio and headshot"
        description={
          <>
            For event programmes, publications, award profiles and introductions. Please use this wording and this
            photo, so they stay consistent everywhere. Shorten the bio if you need to, but please do not add to it.
          </>
        }
      />

      <Bio id="short-bio" title="Short bio" words={count(SHORT)} text={SHORT} />
      <Bio id="full-bio" title="Full bio" words={count(FULL)} text={FULL} />

      <section aria-labelledby="headshot" className="space-y-4">
        <h2 id="headshot" className="scroll-mt-24 text-xl font-semibold tracking-tight">Headshot</h2>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <img src="/press/isaac-adjei-headshot-preview.webp" alt="Isaac Adjei, head and shoulders, in a black top against a white wall" width={240} height={240} className="h-auto w-60 rounded-lg border border-border" />
          <div className="space-y-4">
            <p className="max-w-[48ch] text-muted-foreground leading-relaxed">
              A square JPEG at 2400 by 2400 pixels, large enough for print. Crop it to fit your layout if you need
              to. Please do not retouch it or add a filter. No photo credit is needed.
            </p>
            <a href={HEADSHOT} download="isaac-adjei-headshot.jpg" className={button}>
              <Download className="h-4 w-4" aria-hidden />
              Download the headshot
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="details" className="space-y-4">
        <h2 id="details" className="scroll-mt-24 text-xl font-semibold tracking-tight">Name, links and contact</h2>
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[10rem_1fr]">
          <dt className="font-medium text-foreground">Name</dt>
          <dd className="text-muted-foreground">Isaac Adjei in print. In person he goes by Zac, so use Zac when introducing or speaking to him.</dd>
          <dt className="font-medium text-foreground">Pronouns</dt>
          <dd className="text-muted-foreground">He, him, his.</dd>
          <dt className="font-medium text-foreground">Website</dt>
          <dd><Link href="/" className="tap inline-block body-link">isaacadjei.me</Link></dd>
          <dt className="font-medium text-foreground">Profiles</dt>
          <dd className="flex flex-wrap gap-x-5 text-muted-foreground">
            {PROFILES.map((l) => (
              <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="tap body-link">
                {l.name}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </dd>
          <dt className="font-medium text-foreground">Work</dt>
          <dd className="text-muted-foreground">
            <Link href="/projects" className="body-link">Projects</Link>,{" "}
            <Link href="/open-source" className="body-link">open source</Link> and{" "}
            <Link href="/publications" className="body-link">publications</Link>
          </dd>
          <dt className="font-medium text-foreground">Contact</dt>
          <dd className="text-muted-foreground">
            For a different length, a quote, an invitation or a question, use the <Link href="/contact" className="body-link">contact page</Link>.
          </dd>
        </dl>
      </section>
    </div>
  )
}
