import { expect, it } from "vitest"
import { releases } from "@/data/changelog/releases"
import { isRoutine, liveReleases, matchesRelease, publishedGroups, releaseGroups, summaryGroups } from "@/lib/content/archive"
import { monthChoices, monthOf, writtenDate, yearOf } from "@/lib/content/archive-dates"
import { allChannel, blogChannel, tilChannel, newsletterChannel, notesChannel, changelogChannel, changelogItems } from "@/lib/content/feeds"
import { buildRssHtml } from "@/lib/content/rss"

const day = "2026-11-01"
const fix = { version: "v1.2.3", date: day, fixed: ["First", "Second", "Keyboard focus"] }
const routine = { ...fix, version: "v1.2.2", feed: false as const }

it("publishes dated versions in source order on the same day", () => {
  expect(liveReleases([routine, { ...fix, date: "" }, { ...fix, date: "2027-01-01" }, { ...fix, version: "Unreleased" }, fix], day)).toEqual([routine, fix])
})

it("reads the year and month as written, whatever the time zone", () => {
  expect(yearOf("2026-11-01")).toBe("2026")
  expect(monthOf("2026-11-01T00:00:00Z")).toBe("11")
  expect(writtenDate("2026-11-01")).toBe("1 November 2026")
  expect(monthChoices([day, day, "2025-01-01"], "2026")).toEqual([{ value: "11", label: "November", count: 2 }])
})

it("shows a routine release as one quiet line but still finds it by version or text", () => {
  expect(isRoutine(routine)).toBe(true)
  expect(isRoutine(fix)).toBe(false)
  expect(matchesRelease(routine, "1.2.2")).toBe(true)
  expect(matchesRelease(fix, "keyBOARD")).toBe(true)
  expect(matchesRelease(fix, "security")).toBe(false)
})

it("leaves routine lines out of previews but keeps the useful change in a mixed release", () => {
  const mixed = { ...fix, changed: ["Small behind-the-scenes improvements"] }
  expect(publishedGroups(mixed).map((g) => g.kind)).toEqual(["fixed"])
  expect(releaseGroups(mixed, true).map((g) => g.kind)).toEqual(["changed", "fixed"])
  expect(summaryGroups(releaseGroups(fix), "keyboard").visible.flatMap((g) => g.lines)).toEqual(["First", "Keyboard focus"])
})

it("gives the feed every release with something to show and nothing else", () => {
  const all = liveReleases(releases)
  expect(changelogItems(all).length).toBe(all.filter((r) => !isRoutine(r)).length)
})

it("keeps a bounded browser pager and a copy button on every feed page", () => {
  const rows = Array.from({ length: 10000 }, (_, i) => ({ title: String(i), url: "/blog/" + i, date: day, description: "" }))
  const page = buildRssHtml(allChannel, rows, "https://example.test", 250)
  expect(page.match(/class="page-btn"/g)!.length).toBeLessThan(12)
  for (const channel of [allChannel, blogChannel, tilChannel, newsletterChannel, notesChannel, changelogChannel]) {
    const html = buildRssHtml(channel, [], "https://example.test")
    expect(html).toContain("Copy feed link")
    expect(html).toContain(`<a class="feed-url" href="https://isaacadjei.me${channel.feedPath}">`)
  }
})
