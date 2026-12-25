import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Separator } from "@/components/ui/separator"
import { BOOKING_URL } from "@/lib/constants"
import { BookingFrame } from "@/components/BookingFrame"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "Book a call",
  description: "Book a 30 minute video call with Isaac Adjei at a time that suits you.",
  alternates: { canonical: "https://isaacadjei.me/book" },
  twitter: {
    card: "summary_large_image",
  },
}, { image: pageCard("/book") })

const link = "body-link"

export default function BookPage() {
  return (
    <div className="container max-w-4xl py-24 space-y-10">
      <PageHeader
        title="Book a call"
        description={
          <>
            Pick a time for a 30 minute video call about projects, ideas, opportunities or anything else. Times show in
            your own time zone. You will get a calendar invite with a Google Meet link straight away.
          </>
        }
      />

      <Separator />

      <div className="space-y-3">
        <BookingFrame calLink={BOOKING_URL.replace("https://cal.com/", "")} />
        <p className="text-sm text-muted-foreground">
          Calendar not loading? <a href={BOOKING_URL} className={link}>Open the booking page</a> or use the{" "}
          <Link href="/contact" className={link}>contact page</Link>.
        </p>
      </div>
    </div>
  )
}
