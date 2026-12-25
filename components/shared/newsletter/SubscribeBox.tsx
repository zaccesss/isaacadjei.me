import Link from "@/components/shared/IntentLink"
import NewsletterForm from "@/components/shared/newsletter/NewsletterForm"

export default function SubscribeBox({ id }: { id?: string }) {
  return (
    <div id={id} className="rounded-lg border border-border/60 bg-muted/30 px-6 py-5 space-y-3 scroll-mt-28">
      <p className="text-sm font-medium">Get each issue in your inbox</p>
      <p className="text-sm text-muted-foreground">
        Confirm by email and unsubscribe in one click. Read the{" "}
        <Link href="/privacy" className="body-link">
          privacy policy
        </Link>
        .
      </p>
      <NewsletterForm variant="compact" />
    </div>
  )
}
