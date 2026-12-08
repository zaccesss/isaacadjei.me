import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, titleCard } from "@/lib/content/title-card"

export const dynamic = "force-static"

export function GET() {
  return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)
}
