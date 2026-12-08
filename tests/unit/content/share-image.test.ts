import { describe, expect, it } from "vitest"
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import sharp from "sharp"
import type { Metadata } from "next"
import { SHARE_DESCRIPTION_MAX, SITE_CARD, routeShareImage, shareDescription, sharePage } from "@/lib/content/share-image"
import { coverShareJpeg } from "@/lib/content/share-cover"
import { CARD_BACKGROUND, CARD_COLOURS, TITLE_CARD_SIZE, opaquePng } from "@/lib/content/title-card"
import { PAGE_CARDS, cardSlug, type CardPage } from "@/lib/content/page-cards"
import { projects } from "@/data/projects"
import { getPublishedPosts } from "@/data/blog"
import { getPublishedTILEntries } from "@/data/til"
import { ImageResponse } from "next/og"
import { createElement } from "react"
import siteCard from "@/app/opengraph-image"
import { GET as twitterCard } from "@/app/twitter-image/route"
import pageCardImage from "@/app/share-cards/[page]/opengraph-image"
import projectImage from "@/app/projects/[slug]/opengraph-image"
import postImage from "@/app/blog/[slug]/opengraph-image"
import tilImage from "@/app/til/[slug]/opengraph-image"
import * as noteImage from "@/app/notes/[slug]/opengraph-image"
import * as issueImage from "@/app/newsletter/[slug]/opengraph-image"
import * as publicationImage from "@/app/publications/[slug]/opengraph-image"

type OgImage = { url: string; secureUrl?: string; alt?: string; width?: number; height?: number; type?: string }
const og = (m: Metadata) => m.openGraph as unknown as { url?: string; type?: string; siteName?: string; description?: string; images: OgImage[] }
const tw = (m: Metadata) => m.twitter as unknown as { card?: string; description?: string; images: { url: string; alt?: string }[] }

describe("sharePage", () => {
  const meta = sharePage({
    title: "Open Source",
    description: "My contributions to open source projects.",
    alternates: { canonical: "https://isaacadjei.me/open-source" },
  })

  it("gives the page its own absolute og:url, the canonical address", () => {
    expect(og(meta).url).toBe("https://isaacadjei.me/open-source")
    expect(meta.alternates?.canonical).toBe("https://isaacadjei.me/open-source")
  })

  it("adds the type, the site name and a PNG or JPEG image with its size and alt text", () => {
    expect(og(meta).type).toBe("website")
    expect(og(meta).siteName).toBe("Isaac Adjei")
    const [image] = og(meta).images
    expect(image.url).toMatch(/^https:\/\//)
    expect(image.secureUrl).toBe(image.url)
    expect(image.type).toMatch(/^image\/(png|jpeg)$/)
    expect(image.width).toBe(1200)
    expect(image.height).toBe(630)
    expect(image.alt).toBeTruthy()
  })

  it("gives X the same picture as a large card", () => {
    expect(tw(meta).card).toBe("summary_large_image")
    expect(tw(meta).images[0].url).toBe(og(meta).images[0].url)
    expect(tw(meta).images[0].alt).toBe(og(meta).images[0].alt)
  })

  it("keeps an article's own type and date", () => {
    const post = sharePage({ title: "A post", alternates: { canonical: "/blog/a-post" }, openGraph: { type: "article", publishedTime: "2026-12-01" } })
    expect(og(post).type).toBe("article")
    expect((post.openGraph as { publishedTime?: string }).publishedTime).toBe("2026-12-01")
    expect(og(post).url).toMatch(/^https:\/\/.+\/blog\/a-post$/)
  })

  it("refuses a page with no canonical address", () => {
    expect(() => sharePage({ title: "No address" })).toThrow(/canonical/)
  })

  it("refuses a WebP share image", () => {
    const webp = { ...SITE_CARD, url: "/images/projects/phaemos/cover-dashboard-light.webp" }
    expect(() => sharePage({ alternates: { canonical: "/projects/phaemos" } }, { image: webp })).toThrow(/PNG or JPEG/)
  })

  it("refuses an image served from /api", () => {
    const api = { ...SITE_CARD, url: "/api/og?title=Isaac%20Adjei" }
    expect(() => sharePage({ alternates: { canonical: "/" } }, { image: api })).toThrow(/\/api/)
  })

  it("cuts a long description on a word to 155 characters or fewer", () => {
    const long = "word ".repeat(60)
    const cut = shareDescription(long)
    expect(cut.length).toBeLessThanOrEqual(SHARE_DESCRIPTION_MAX)
    expect(cut.endsWith("...")).toBe(true)
    const page = sharePage({ description: long, alternates: { canonical: "/x" } })
    expect(og(page).description!.length).toBeLessThanOrEqual(SHARE_DESCRIPTION_MAX)
    expect(tw(page).description!.length).toBeLessThanOrEqual(SHARE_DESCRIPTION_MAX)
  })
})

function publicFiles(dir = "app"): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) {
      if (path === join("app", "dashboard") || path === join("app", "api")) continue
      out.push(...publicFiles(path))
    } else if (name === "page.tsx" || name === "layout.tsx") {
      out.push(path)
    }
  }
  return out
}

const NOT_SHARED = [
  join("app", "maintenance", "page.tsx"),
  join("app", "newsletter", "confirm", "page.tsx"),
  join("app", "newsletter", "confirmed", "page.tsx"),
  join("app", "cv", "layout.tsx"),
]

describe("every shareable page", () => {
  const files = publicFiles()

  it("builds its tags with sharePage, so it has an og:url and a readable image", () => {
    const offenders = files
      .filter((file) => file.endsWith("page.tsx") && !NOT_SHARED.includes(file))
      .filter((file) => /export (const metadata|(async )?function generateMetadata)/.test(readFileSync(file, "utf8")))
      .filter((file) => !readFileSync(file, "utf8").includes("sharePage("))
    expect(offenders).toEqual([])
  })

  it("no layout sets an og:url or points at /api/og", () => {
    const offenders = files
      .filter((file) => file.endsWith("layout.tsx") && !NOT_SHARED.includes(file))
      .filter((file) => /openGraph:\s*\{[^{}]*\burl:|\/api\/og/.test(readFileSync(file, "utf8")))
    expect(offenders).toEqual([])
  })

  it("no page points a share image at a WebP file or at /api/og", () => {
    const offenders = files
      .filter((file) => !NOT_SHARED.includes(file))
      .filter((file) => /\/api\/og|images:\s*\[[^\]]*\.webp/.test(readFileSync(file, "utf8")))
    expect(offenders).toEqual([])
  })
})

describe("project share pictures", () => {
  it("each project shares its own route, as a JPEG when it has a cover", () => {
    for (const project of projects) {
      const image = routeShareImage(`/projects/${project.id}`, project.title, Boolean(project.cover))
      expect(image.url).toBe(`/projects/${project.id}/opengraph-image`)
      expect(image.type).toBe(project.cover ? "image/jpeg" : "image/png")
    }
  })

  it("turns a WebP cover into a 1200 by 630 JPEG under 300 KB", async () => {
    const cover = projects.find((p) => p.id === "phaemos")?.cover
    expect(cover).toBeTruthy()
    const jpeg = await coverShareJpeg(cover!)
    expect(jpeg).not.toBeNull()
    const meta = await sharp(jpeg!).metadata()
    expect(meta.format).toBe("jpeg")
    expect([meta.width, meta.height]).toEqual([1200, 630])
    expect(jpeg!.length).toBeLessThanOrEqual(300 * 1024)
  })
})

async function expectShareable(res: Response, label: string) {
  const bytes = Buffer.from(await res.arrayBuffer())
  const meta = await sharp(bytes).metadata()
  const stats = await sharp(bytes).stats()
  expect(meta.hasAlpha, `${label} has an alpha channel`).toBe(false)
  expect(meta.channels, `${label} channels`).toBe(3)
  expect(stats.isOpaque, `${label} has transparent pixels`).toBe(true)
  expect([meta.width, meta.height], `${label} size`).toEqual([1200, 630])
  expect(bytes.length, `${label} weight`).toBeLessThanOrEqual(300 * 1024)
  expect(meta.format, `${label} format`).toMatch(/^(png|jpeg)$/)
}

const slugParams = (slug: string) => ({ params: Promise.resolve({ slug }) })

describe("every share picture is opaque", () => {
  it("the site card at /opengraph-image and /twitter-image", async () => {
    await expectShareable(await siteCard(), "site card")
    await expectShareable(await twitterCard(), "twitter card")
  })

  it("the title card of every top-level page", async () => {
    for (const page of Object.keys(PAGE_CARDS) as CardPage[]) {
      await expectShareable(await pageCardImage({ params: Promise.resolve({ page: cardSlug(page) }) }), page)
    }
  }, 120_000)

  it("every project, from its cover or the title card", async () => {
    for (const project of projects) await expectShareable(await projectImage(slugParams(project.id)), project.id)
    await expectShareable(await projectImage(slugParams("no-such-project")), "missing project")
  }, 120_000)

  it("a post, a TIL entry, a note, a newsletter issue and a publication", async () => {
    await expectShareable(await postImage(slugParams(getPublishedPosts()[0].slug)), "post")
    await expectShareable(await postImage(slugParams("no-such-post")), "missing post")
    await expectShareable(await tilImage(slugParams(getPublishedTILEntries()[0].id)), "TIL entry")
    for (const [label, route] of [["note", noteImage], ["newsletter issue", issueImage], ["publication", publicationImage]] as const) {
      const [first] = await route.generateStaticParams()
      await expectShareable(await route.default(slugParams(first.slug)), label)
    }
  }, 60_000)
})

function luminance([r, g, b]: number[]): number {
  const lin = (c: number) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}
const hexRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)

describe("title card contrast", () => {
  it("holds every line of text to 7:1 against the lightest point of the drawn background", async () => {
    const bare = await opaquePng(new ImageResponse(createElement("div", { style: { width: "100%", height: "100%", display: "flex", ...CARD_BACKGROUND } }), TITLE_CARD_SIZE))
    const { data, info } = await sharp(Buffer.from(await bare.arrayBuffer())).raw().toBuffer({ resolveWithObject: true })
    let lightest = 0
    for (let i = 0; i < data.length; i += info.channels) lightest = Math.max(lightest, luminance([data[i], data[i + 1], data[i + 2]]))
    for (const key of ["title", "description", "footer"] as const) {
      expect(ratio(luminance(hexRgb(CARD_COLOURS[key])), lightest), key).toBeGreaterThanOrEqual(7)
    }
  })
})
