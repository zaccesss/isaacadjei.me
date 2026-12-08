import type { Metadata } from "next"
import { SITE_URL } from "@/lib/constants"

export const SITE_NAME = "Isaac Adjei"
const LOCALE = "en_GB"
export const SHARE_DESCRIPTION_MAX = 155

export interface ShareImage {
  url: string
  alt: string
  width: number
  height: number
  type: "image/png" | "image/jpeg"
}

export const SITE_CARD: ShareImage = {
  url: "/opengraph-image",
  alt: "Isaac Adjei, Electronic Engineering and Computer Science: circuit boards, firmware, software and AI/ML",
  width: 1200,
  height: 630,
  type: "image/png",
}

export function routeShareImage(path: string, alt: string, hasCover: boolean): ShareImage {
  return { url: `${path}/opengraph-image`, alt, width: 1200, height: 630, type: hasCover ? "image/jpeg" : "image/png" }
}

export function absoluteUrl(url: string): string {
  if (/^https?:\/\//.test(url)) return url
  return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`
}

export function shareDescription(text: string, max = SHARE_DESCRIPTION_MAX): string {
  const plain = text.replace(/\s+/g, " ").trim()
  if (plain.length <= max) return plain
  return `${plain.slice(0, max - 3).replace(/[\s,;:.]+\S*$/, "")}...`
}

export function assertShareImage(image: ShareImage): void {
  if (/\.(webp|avif|svg|gif)(\?|#|$)/i.test(image.url)) throw new Error(`share image must be PNG or JPEG: ${image.url}`)
  if (/^(https?:\/\/[^/]+)?\/api\//.test(image.url)) throw new Error(`share image must not be served from /api: ${image.url}`)
  if (!image.alt.trim()) throw new Error(`share image needs alt text: ${image.url}`)
}

interface ShareOptions {
  image?: ShareImage
  type?: "website" | "article"
}

export function sharePage(meta: Metadata, { image = SITE_CARD, type }: ShareOptions = {}): Metadata {
  const canonical = meta.alternates?.canonical
  const canonicalUrl = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.href : canonical?.url?.toString()
  if (!canonicalUrl) throw new Error("sharePage needs alternates.canonical, which becomes og:url")
  assertShareImage(image)

  const url = absoluteUrl(canonicalUrl)
  const imageUrl = absoluteUrl(image.url)
  const rawDescription = meta.openGraph?.description ?? (typeof meta.description === "string" ? meta.description : undefined)
  const description = rawDescription ? shareDescription(rawDescription) : undefined
  const ogType = type ?? ((meta.openGraph as { type?: string } | undefined)?.type === "article" ? "article" : "website")

  return {
    ...meta,
    alternates: { ...meta.alternates, canonical: url },
    openGraph: {
      ...meta.openGraph,
      type: ogType,
      url,
      siteName: SITE_NAME,
      locale: LOCALE,
      ...(description && { description }),
      images: [{ url: imageUrl, secureUrl: imageUrl, alt: image.alt, width: image.width, height: image.height, type: image.type }],
    } as Metadata["openGraph"],
    twitter: {
      ...meta.twitter,
      card: "summary_large_image",
      ...(description && { description }),
      images: [{ url: imageUrl, alt: image.alt }],
    } as Metadata["twitter"],
  }
}
