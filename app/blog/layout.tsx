import type { Metadata } from "next"
import { feedAlternates } from "@/lib/content/feeds"

export const metadata: Metadata = {
  title: { default: "Blog", template: "%s | Isaac Adjei" },
  description: "Writing on tech, engineering and ideas.",
  alternates: {
    canonical: "https://isaacadjei.me/blog",
    types: feedAlternates("blog", "all"),
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
