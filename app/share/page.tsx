import type { Metadata } from "next"
import { SITE_CARD, sharePage } from "@/lib/content/share-image"
import Link from "@/components/shared/IntentLink"
import { ArrowRight, Code, Cpu, Brain } from "lucide-react"

const TITLE = "Isaac Adjei"
const DESCRIPTION =
  "Electronic Engineering and Computer Science student at Aston University building circuit boards, firmware, software and AI/ML. Open to internships and placements."

export const metadata: Metadata = sharePage(
  {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: { title: TITLE },
    twitter: { title: TITLE },
    alternates: { canonical: "https://isaacadjei.me/share" },
    robots: { index: false, follow: false },
  },
  { image: { ...SITE_CARD, url: "/opengraph-image?v=20260424b" } },
)

export default function SharePage() {
  return (
    <main className="container flex min-h-[60vh] items-center justify-center py-16">
      <div className="max-w-lg text-center space-y-6">
        <div className="flex items-center justify-center gap-3 text-muted-foreground">
          <Cpu className="h-5 w-5" />
          <Code className="h-5 w-5" />
          <Brain className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Isaac Adjei</h1>
          <p className="text-sm text-primary font-semibold">
            Electronic Engineering &amp; Computer Science
          </p>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          Student at Aston University building circuit boards, firmware, software and AI/ML. Open to
          internships, placements and professional opportunities.
        </p>
        <Link
          href="/"
          className="tap inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
        >
          Visit portfolio
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  )
}
