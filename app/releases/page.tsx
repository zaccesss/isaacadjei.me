import type { Metadata } from "next"
import ReleasesView from "@/components/releases/ReleasesView"

export const revalidate = 86400

export const metadata: Metadata = {
  title: "Recent releases",
  description: "Every release across the tools and projects I publish, in one list: the project, the version and the day it came out.",
  alternates: { canonical: "https://isaacadjei.me/releases" },
  openGraph: { images: ["/api/og?title=Recent%20releases&description=The%20newest%20releases%20across%20the%20tools%20and%20projects%20I%20publish."] },
}

export default function ReleasesPage() {
  return <ReleasesView />
}
