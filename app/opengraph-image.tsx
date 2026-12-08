import { SITE_CARD } from "@/lib/content/share-image"
import { SITE_CARD_DESCRIPTION, SITE_CARD_TITLE, TITLE_CARD_SIZE, titleCard } from "@/lib/content/title-card"

export const alt = SITE_CARD.alt
export const size = TITLE_CARD_SIZE
export const contentType = "image/png"

export default function OpenGraphImage() {
  return titleCard(SITE_CARD_TITLE, SITE_CARD_DESCRIPTION)
}
