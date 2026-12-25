import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { skillCategories } from "@/data/skills"
import { DEEP_ICONS, DEEP_TWINS, isDeepIcon, isDeepTwin, isMoving, stillIcon } from "@/lib/ui/brand-icons"

const icons = skillCategories.flatMap((group) => group.skills.flatMap((skill) => (skill.icon ? [skill.icon] : [])))
const pages = readFileSync("data/skills.ts", "utf8") + readFileSync("app/uses/page.tsx", "utf8")

describe("brand icons", () => {
  it("has a still twin for every icon that keeps redrawing itself", () => {
    const moving = icons.filter(isMoving)
    expect(moving.length).toBeGreaterThan(0)
    expect(moving.filter((src) => !stillIcon(src))).toEqual([])
  })

  it("leaves an icon that never moves as it is", () => {
    expect(stillIcon("https://cdn.simpleicons.org/python")).toBeUndefined()
  })

  it("lightens a black icon on the dark theme and leaves a bright one alone", () => {
    expect(isDeepIcon("https://cdn.simpleicons.org/apple")).toBe(true)
    expect(isDeepIcon("https://cdn.simpleicons.org/spotify")).toBe(false)
  })

  it("lightens a deep still twin once and only where the moving icon is not lightened already", () => {
    const twins = icons.filter(isMoving).filter((src) => isDeepTwin(stillIcon(src)))
    expect(twins.length).toBe(DEEP_TWINS.length)
    expect(twins.filter(isDeepIcon)).toEqual([])
    expect(isDeepTwin(undefined)).toBe(false)
  })

  it("lists only icons that a page still uses", () => {
    const unused = DEEP_ICONS.filter((end) => !pages.includes(end.replace("simpleicons.org", "")))
    expect(unused).toEqual([])
  })
})
