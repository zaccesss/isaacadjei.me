import { describe, expect, it } from "vitest"
import { releaseSources } from "@/data/release-sources"
import { projects } from "@/data/projects"
import { groupReleases, pageCount, pageOf, releaseMonthKey, releaseMonthName, repoSlug, sortReleases, yearPages, type ListedRelease } from "@/lib/integrations/github-releases"

const rel = (name: string, tag: string, date: string): ListedRelease => ({ name, tag, date, url: `https://github.com/x/${name}/releases/tag/${tag}`, project: "/projects/x" })

describe("recent releases", () => {
  it("lists every release newest first and groups it by month", () => {
    const groups = groupReleases(
      [rel("a", "v1.0.0", "2026-10-30T10:00:00Z"), rel("b", "v2.0.0", "2026-11-08T09:00:00Z"), rel("a", "v1.1.0", "2026-11-02T09:00:00Z")],
      10,
    )
    expect(groups.map((g) => g.month)).toEqual(["2026-11", "2026-10"])
    expect(groups[0].releases.map((r) => r.tag)).toEqual(["v2.0.0", "v1.1.0"])
    expect(groups[1].releases.map((r) => r.tag)).toEqual(["v1.0.0"])
  })

  it("keeps only the newest few", () => {
    const groups = groupReleases([rel("a", "v1", "2026-11-01T00:00:00Z"), rel("a", "v2", "2026-11-02T00:00:00Z"), rel("a", "v3", "2026-11-03T00:00:00Z")], 2)
    expect(groups.flatMap((g) => g.releases.map((r) => r.tag))).toEqual(["v3", "v2"])
  })

  it("keeps the listed order for two releases published at the same moment", () => {
    const groups = groupReleases([rel("first", "v1", "2026-11-08T12:00:00Z"), rel("second", "v1", "2026-11-08T12:00:00Z")], 10)
    expect(groups[0].releases.map((r) => r.name)).toEqual(["first", "second"])
  })

  it("puts a release in its London month", () => {
    expect(releaseMonthKey("2026-10-31T23:30:00Z")).toBe("2026-10")
    expect(releaseMonthKey("2026-06-30T23:30:00Z")).toBe("2026-07")
    expect(releaseMonthName("2026-11")).toBe("November 2026")
  })

  it("returns nothing for nothing", () => {
    expect(groupReleases([], 10)).toEqual([])
  })
})

describe("release sources", () => {
  it("names each repo once", () => {
    expect(new Set(releaseSources.map((s) => s.repo)).size).toBe(releaseSources.length)
  })

  it("links each one to a project page that exists", () => {
    const pages = new Set(projects.map((p) => `/projects/${p.id}`))
    for (const s of releaseSources) expect(pages.has(s.project), s.project).toBe(true)
  })

  it("leaves this site out, since it has its own changelog", () => {
    expect(releaseSources.some((s) => /isaacadjei|portfolio/.test(s.repo))).toBe(false)
  })

  it("pages the list 40 at a time back to the first release", () => {
    const all = sortReleases(Array.from({ length: 95 }, (_, i) => rel("a", `v${i}`, new Date(Date.UTC(2026, 0, 1 + i)).toISOString())))
    expect(pageCount(all.length, 40)).toBe(3)
    expect(pageOf(all, 1, 40)).toHaveLength(40)
    expect(pageOf(all, 3, 40)).toHaveLength(15)
    expect(pageOf(all, 3, 40).at(-1)?.tag).toBe("v0")
    expect(pageCount(0, 40)).toBe(1)
  })

  it("finds the page where each year starts", () => {
    const all = sortReleases([
      rel("a", "v3", "2026-06-01T00:00:00Z"),
      rel("a", "v2", "2026-01-05T00:00:00Z"),
      rel("a", "v1", "2025-12-01T00:00:00Z"),
      rel("a", "v0", "2024-03-01T00:00:00Z"),
    ])
    expect(yearPages(all, 2)).toEqual([{ year: "2026", page: 1 }, { year: "2025", page: 2 }, { year: "2024", page: 2 }])
  })

  it("turns a repo into a path segment", () => {
    expect(repoSlug("zacesshq/zacess.nvim")).toBe("zacesshq-zacess-nvim")
  })
})

describe("the step a release took", () => {
  it("names the step and where the tag changes", async () => {
    const { releaseStep } = await import("@/lib/integrations/github-releases")
    expect(releaseStep("v2.7.0", "v2.6.0")).toEqual({ kind: "Minor", from: 3 })
    expect(releaseStep("v2.0.0", "v1.1.3")).toEqual({ kind: "Major", from: 1 })
    expect(releaseStep("v1.1.3", "v1.1.2")).toEqual({ kind: "Patch", from: 5 })
    expect(releaseStep("10.2.1", "10.2.0")).toEqual({ kind: "Patch", from: 5 })
    expect(releaseStep("v0.1.0")).toEqual({ kind: "First release", from: 6 })
    expect(releaseStep("nightly", "v1.0.0")).toBeNull()
  })
})

describe("the line a release shows from its notes", () => {
  it("skips the headings and keeps the first sentence", async () => {
    const { releaseSummary } = await import("@/lib/integrations/github-releases")
    expect(releaseSummary("<h3>Fixed</h3>\n<ul>\n<li>The scene pane starts again. More follows here…</li>\n</ul>")).toBe("The scene pane starts again.")
    expect(releaseSummary("### Added\n\n- `footprints prune`, which removes old history. It prints more")).toBe("footprints prune, which removes old history.")
    expect(releaseSummary("<p>Uses <code>&lt;IDE&gt;</code> paths &amp; more…</p>")).toBe("Uses <IDE> paths & more…")
    expect(releaseSummary("The embedded palette moves to [Zacess Themes 1.2.0](https://example.test/r). More")).toBe("The embedded palette moves to Zacess Themes 1.2.0.")
    expect(releaseSummary("The games draw in the colours of [Zacess Themes 1.2.0]…")).toBe("The games draw in the colours of Zacess Themes 1.2.0…")
    expect(releaseSummary("")).toBeUndefined()
    expect(releaseSummary("<h3>Changed</h3>")).toBeUndefined()
    expect(releaseSummary(`<p>${"word ".repeat(60)}</p>`)!.length).toBeLessThanOrEqual(160)
  })
})

