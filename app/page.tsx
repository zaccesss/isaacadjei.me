import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import Hero from "@/components/sections/Hero"
import AboutPreview from "@/components/sections/AboutPreview"
import FeaturedProjects from "@/components/sections/FeaturedProjects"
import WritingList from "@/components/sections/WritingList"
import ContactCTA from "@/components/sections/ContactCTA"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  alternates: {
    canonical: "https://isaacadjei.me",
  },
  openGraph: {
    description: "Electronic Engineering and Computer Science student building circuit boards, firmware, software and AI/ML.",
  },
})

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <WritingList />
      <ContactCTA />
    </>
  )
}
