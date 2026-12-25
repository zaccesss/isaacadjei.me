import { describe, expect, it } from "vitest"
import { dotList, formatLabel } from "@/lib/ui/labels"

describe("formatLabel", () => {
  it("turns a stored value into sentence case words", () => {
    expect(formatLabel("not_started")).toBe("Not started")
    expect(formatLabel("in-progress")).toBe("In progress")
    expect(formatLabel("treasurer_approved")).toBe("Treasurer approved")
  })

  it("keeps known acronyms in capitals", () => {
    expect(formatLabel("su_approved")).toBe("SU approved")
    expect(formatLabel("pal")).toBe("PAL")
  })

  it("prefers the page's own wording when it has one", () => {
    expect(formatLabel("done", { done: "Finished" })).toBe("Finished")
  })

  it("gives nothing for an empty value", () => {
    expect(formatLabel(null)).toBe("")
    expect(formatLabel("")).toBe("")
  })
})

describe("dotList", () => {
  it("ties each dot to the part before it and never starts a wrapped line with one", () => {
    const line = dotList(["afrobeats", "alternative r&b", "jazz"])
    expect(line).toBe("afrobeats\u00a0· alternative r&b\u00a0· jazz")
    expect(line.split(" ").some((word) => word.startsWith("·"))).toBe(false)
  })

  it("adds nothing around one part or none", () => {
    expect(dotList(["jazz"])).toBe("jazz")
    expect(dotList([])).toBe("")
  })
})
