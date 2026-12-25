import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { SEARCH_ROW, menuFilter, oneSlip } from "@/components/shared/command/menu-filter"

const pages = readFileSync("components/shared/command/CommandMenu.tsx", "utf8")
  .split('<CommandItem value="')
  .slice(1)
  .map((part) => ({ value: part.slice(0, part.indexOf('"')), name: (/\/>\s*\n\s*([A-Z][^\n<{]*)/.exec(part)?.[1] ?? "").trim() }))

const found = (typed: string) => pages.filter((page) => menuFilter(page.value, typed) > 0).map((page) => page.name)

describe("menuFilter", () => {
  it("opens a page for its own name", () => {
    expect(pages.length).toBeGreaterThan(40)
    const wrong = pages.filter((page) => found(page.name)[0] !== page.name).map((page) => `${page.name} opens ${found(page.name)[0]}`)
    expect(wrong).toEqual([])
  })

  it("finds a page from the start of its name and from its other words", () => {
    expect(found("proj")[0]).toBe("Projects")
    expect(found("pages all")).toEqual(["All Pages"])
    expect(found("release")[0]).toBe("Recent releases")
  })

  it("leaves out letters that only happen to be there", () => {
    expect(found("stats")).not.toContain("Install")
    expect(menuFilter("disclaimer views advice accuracy", "led")).toBe(0)
  })

  it("forgives one slip in a longer word", () => {
    expect(found("expereince")).toEqual(["Experience"])
    expect(found("projevts")).toContain("Projects")
    expect(found("nwo")).toEqual([])
    expect(found("hall")).toEqual(["Hall of Fame"])
  })

  it("never lets a slip come before a page whose words really start that way", () => {
    const words = pages.flatMap((page) => page.value.toLowerCase().split(/[^a-z0-9]+/))
    const starts = [...new Set(words.flatMap((word) => Array.from({ length: word.length }, (_, i) => word.slice(0, i + 1))))]
    const wrong = starts.filter((typed) => menuFilter(pages.find((page) => menuFilter(page.value, typed) > 0)?.value ?? "", typed) <= 1)
    expect(starts.length).toBeGreaterThan(500)
    expect(wrong).toEqual([])
  })

  it("offers the search for anything typed and alone for a word that no page has", () => {
    expect(menuFilter(SEARCH_ROW, "about")).toBeGreaterThan(0)
    expect(menuFilter(SEARCH_ROW, "zacess")).toBeGreaterThan(0)
    expect(found("zacess")).toEqual([])
    expect(found("?!")).toEqual([])
  })
})

describe("oneSlip", () => {
  it("takes one letter changed or two neighbours swapped", () => {
    expect(["contect", "cotnact"].map((typed) => oneSlip(typed, "contact"))).toEqual([true, true])
  })

  it("refuses two slips, letters swapped from afar and a word of another length", () => {
    expect(["cotnect", "tonccat", "status"].map((typed) => oneSlip(typed, typed === "status" ? "stats" : "contact"))).toEqual([false, false, false])
  })
})
