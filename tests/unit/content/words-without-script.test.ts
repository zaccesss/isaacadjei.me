import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { expect, it } from "vitest"

it("keeps loading files out of every public page but Search", () => {
  const found = readdirSync(join(process.cwd(), "app"), { recursive: true, encoding: "utf8" }).filter((f) => /(^|\/)loading\.tsx$/.test(f) && !f.startsWith("dashboard"))
  expect(found).toEqual(["search/loading.tsx"])
})

it("keeps whole public pages out of a wrapper that holds their words back", () => {
  const files = readdirSync(join(process.cwd(), "app"), { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx") && !/^(dashboard|api)\//.test(f))
  const held = files.filter((f) => /useSearchParams|<Suspense/.test(readFileSync(join(process.cwd(), "app", f), "utf8")))
  expect(held.sort()).toEqual(["friends/page.tsx", "publications/PublicationsPager.tsx", "search/page.tsx"])
})
