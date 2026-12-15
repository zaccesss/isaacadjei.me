"use client"

import { usePathname } from "next/navigation"
import Link from "@/components/shared/IntentLink"
import NewsletterForm from "@/components/shared/newsletter/NewsletterForm"

export default function FooterNewsletter() {
  const pathname = usePathname()
  const onNewsletterPage = pathname === "/newsletter"

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <h2 className="flex min-h-11 items-center text-sm font-semibold text-foreground">Newsletter</h2>
      {onNewsletterPage ? (
        <>
          <p className="text-[13px] text-muted-foreground">Prefer a feed reader?</p>
          <Link
            href="/feeds#newsletter"
            className="inline-flex min-h-11 items-center self-start text-[13px] font-medium text-primary underline underline-offset-4"
          >
            Follow the newsletter feed
          </Link>
        </>
      ) : (
        <>
          <p className="text-[13px] text-muted-foreground">Letters on tech, engineering and projects, straight to your inbox.</p>
          <NewsletterForm variant="compact" />
        </>
      )}
    </div>
  )
}
