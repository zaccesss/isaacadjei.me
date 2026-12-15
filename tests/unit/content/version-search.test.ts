import { expect, it } from "vitest"
import { GET, dynamic } from "@/app/changelog/search.json/route"
import { releases } from "@/data/changelog/releases"
import { liveReleases } from "@/lib/content/archive"

it("builds the site search index once at deploy with every live release", async () => {
  expect(dynamic).toBe("force-static")
  const rows = await GET().json()
  expect(rows).toHaveLength(liveReleases(releases).length)
  expect(rows[0]).toMatchObject({ version: expect.stringMatching(/^v\d/), date: expect.any(String), lines: expect.any(Array) })
})
