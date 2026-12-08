import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import SkillsContent from "./SkillsContent"

export const metadata: Metadata = sharePage({
  title: "Skills",
  description: "Languages, frameworks, tools, hardware platforms and professional skills I have picked up through projects, coursework and work experience.",
  alternates: { canonical: "https://isaacadjei.me/skills" },
}, { image: pageCard("/skills") })

export default function SkillsPage() {
  return (
    <Suspense>
      <SkillsContent />
    </Suspense>
  )
}
