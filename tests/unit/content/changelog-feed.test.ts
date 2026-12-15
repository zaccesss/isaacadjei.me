import { describe, expect, it } from "vitest"
import { changelogChannel, changelogItems, feedAlternates } from "@/lib/content/feeds"
import { buildAtomXml, buildRssHtml } from "@/lib/content/rss"
import { SITE_URL } from "@/lib/constants"

const day = "2026-12-10"
const release = { version: "v2.1.0", date: day, added: ["Search & filters", "A link to <code>"] }
const maintenance = "Small behind-the-scenes improvements"
const base = "https://example.test"

describe("changelog feed", () => {
  it("skips unpublished releases and routine work", () => {
    expect(changelogItems([
      { ...release, version: "Unreleased" },
      { ...release, date: "" },
      { ...release, date: "2026-12-11" },
      { ...release, feed: false },
      { ...release, added: [] },
      { ...release, added: [maintenance] },
      { ...release, added: ["A small tidy-up behind the scenes"] },
    ], day)).toEqual([])
  })

  it("keeps visible changes in mixed releases and escapes the full notes as HTML inside XML", () => {
    const items = changelogItems([{
      ...release, label: "Behind the scenes", changed: [maintenance], fixed: ["A broken link"],
    }], day)
    expect(items[0]).toMatchObject({
      title: release.version, description: "Search & filters", tags: ["Added", "Fixed"],
      contentHtml: "<h2>Added</h2><ul><li>Search &amp; filters</li><li>A link to &lt;code&gt;</li></ul><h2>Fixed</h2><ul><li>A broken link</li></ul>",
    })
    const xml = buildAtomXml(changelogChannel, items, base)
    expect(xml).toContain("A link to &amp;lt;code&amp;gt;")
    expect(xml).not.toContain("behind the scenes")
    expect(xml).not.toContain('rel="replies"')
  })

  it("gives same-day releases distinct links in release order and stable IDs on any host", () => {
    const items = changelogItems([release, { ...release, version: "v2.0.0" }], day)
    const xml = buildAtomXml(changelogChannel, items, base)
    const html = buildRssHtml(changelogChannel, items, base)
    for (const version of ["v2.1.0", "v2.0.0"]) {
      expect(xml).toContain(`<id>${SITE_URL.replace(/\/$/, "")}/changelog/${version}</id>`)
      for (const view of [xml, html]) {
        expect(view).toContain(`href="${base}/changelog/${version}"`)
        expect(view.indexOf("/changelog/v2.1.0")).toBeLessThan(view.indexOf("/changelog/v2.0.0"))
      }
    }
    expect(feedAlternates("changelog")["application/atom+xml"]).toMatchObject([{ url: "/changelog/feed.xml" }])
  })
})
