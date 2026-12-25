import { afterEach, describe, expect, it, vi } from "vitest"
import { googleCookies, isOptedOut, setOptOut } from "@/lib/analytics-choice"

function browser(refuses = false) {
  const kept = new Map<string, string>()
  const cookies: string[] = []
  const fail = () => { throw new Error("blocked") }
  vi.stubGlobal("window", {
    localStorage: refuses ? { getItem: fail, setItem: fail, removeItem: fail } : { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => kept.set(k, v), removeItem: (k: string) => kept.delete(k) },
    location: { hostname: "www.example.com" },
    dispatchEvent: () => true,
  })
  vi.stubGlobal("document", { get cookie() { return "_ga=1; _ga_ABC=2; theme=dark; _gab=3" }, set cookie(c: string) { cookies.push(c) } })
  return cookies
}
afterEach(() => vi.unstubAllGlobals())

describe("the Google Analytics switch", () => {
  it("remembers the choice and removes only Google's cookies", () => {
    const cookies = browser()
    expect(isOptedOut()).toBe(false)
    expect(setOptOut(true)).toBe(true)
    expect(isOptedOut()).toBe(true)
    expect(googleCookies(document.cookie)).toEqual(["_ga", "_ga_ABC"])
    expect(cookies).toHaveLength(4)
    expect(cookies[1]).toContain("domain=.example.com")
    setOptOut(false)
    expect(isOptedOut()).toBe(false)
  })

  it("says so when the browser keeps nothing", () => {
    browser(true)
    expect(setOptOut(true)).toBe(false)
    expect(isOptedOut()).toBe(false)
  })
})
