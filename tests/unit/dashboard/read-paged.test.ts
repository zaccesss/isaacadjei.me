import { describe, expect, it, vi } from "vitest"

vi.mock("@/lib/core/supabase", () => ({ supabase: {} }))
const { readPaged, readPagedStrict } = await import("@/lib/core/supabase-read-all")

const rows = Array.from({ length: 2300 }, (_, i) => i)
const slice = async (from: number, to: number) => ({ data: rows.slice(from, to + 1), error: null })
const failsOnSecond = async (from: number, to: number) => (from ? { data: null, error: { message: "cut off" } } : { data: rows.slice(from, to + 1), error: null })

describe("reads past the thousand rows the API gives at once", () => {
  it("brings back every row", async () => {
    expect(await readPaged(slice)).toEqual(rows)
    expect(await readPagedStrict(slice)).toEqual({ data: rows, error: null })
  })

  it("hands back the error and no half list where a write depends on it", async () => {
    expect(await readPagedStrict(failsOnSecond)).toEqual({ data: [], error: { message: "cut off" } })
  })
})
