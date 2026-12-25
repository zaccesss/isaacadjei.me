import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Download } from "lucide-react"
import { experiences, isExperienceVisible, type Experience } from "@/data/experience"
import ExperienceTimeline from "@/components/sections/ExperienceTimeline"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/layout/PageHeader"

export const revalidate = 86400

export const metadata: Metadata = sharePage({
  title: "Experience",
  description: "My work experience, leadership roles, ventures and volunteering.",
  alternates: {
    canonical: "https://isaacadjei.me/experience",
  },
}, { image: pageCard("/experience") })

const leadershipIds = ["aston-school-rep", "aston-student-rep", "ces-treasurer"]
const volunteeringIds = ["targetjobs-judge", "cancer-research-volunteer"]

function inOrder(ids: string[], list: Experience[]) {
  return ids.flatMap((id) => list.filter((exp) => exp.id === id))
}

export default function ExperiencePage() {
  const visible = experiences.filter(isExperienceVisible)
  const named = new Set([...leadershipIds, ...volunteeringIds])
  const ventures = visible.filter((exp) => exp.group === "founder")
  const work = visible.filter((exp) => !named.has(exp.id) && exp.group !== "founder")
  const leadership = inOrder(leadershipIds, visible)
  const volunteering = inOrder(volunteeringIds, visible)

  const sections = [
    { title: "Work experience", items: work },
    { title: "Leadership and representation", items: leadership },
    { title: "Ventures", items: ventures },
    { title: "Volunteering", items: volunteering },
  ]

  return (
    <div className="container max-w-3xl py-24 space-y-10">
      <PageHeader title="Experience" description="Work, leadership roles, the ventures I founded and volunteering.">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild size="lg">
            <a href="/api/cv-pdf">
              <Download aria-hidden="true" className="mr-2 h-4 w-4" />
              Download CV
            </a>
          </Button>
          <Link href="/contact" className="body-link relative text-base font-medium after:absolute after:-inset-3 after:content-['']">
            Get in touch
          </Link>
        </div>
      </PageHeader>
      {sections
        .filter((section) => section.items.length > 0)
        .map((section) => (
          <div key={section.title} className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">{section.title}</h2>
            <ExperienceTimeline experiences={section.items} />
          </div>
        ))}
    </div>
  )
}
