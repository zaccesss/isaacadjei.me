import type { Metadata } from "next"

export const metadata: Metadata = {
  title: { default: "Links", template: "%s | Isaac Adjei" },
  description: "All my profiles, social links and platforms in one place.",
  alternates: {
    canonical: "https://isaacadjei.me/links",
  },
}

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
