import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, expect, it } from "vitest"

const PER_VISIT = ["app/maintenance", "app/newsletter/confirm", "app/newsletter/confirmed", "app/dashboard"]
const RUNS_EACH_TIME = /export const dynamic = "force-dynamic"|export const revalidate = 0\b|export const fetchCache = "force-no-store"|from "next\/headers"|\bawait searchParams\b|\bunstable_noStore\b|\bconnection\(\)/

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : /^(page|layout|template)\.tsx$/.test(e.name) ? [join(dir, e.name)] : []))

describe("public pages", () => {
  const all = files("app").filter((f) => !PER_VISIT.some((p) => f.startsWith(`${p}/`)))
  it("finds the pages it is meant to check", () => {
    expect(all.length).toBeGreaterThan(60)
  })
  it("are built once and never run on each visit", () => {
    expect(all.filter((f) => RUNS_EACH_TIME.test(readFileSync(f, "utf8")))).toEqual([])
  })
})
