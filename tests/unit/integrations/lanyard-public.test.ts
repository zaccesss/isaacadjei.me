import { describe, expect, it } from "vitest"
import { publicActivities } from "@/lib/integrations/lanyard-public"

describe("publicActivities", () => {
  it("drops Spotify, which has its own card", () => {
    expect(publicActivities([{ type: 2, name: "Spotify", details: "A song" }])).toEqual([])
  })

  it("drops AI tools", () => {
    expect(publicActivities([{ type: 0, name: "Claude" }, { type: 0, name: "ChatGPT" }])).toEqual([])
  })

  it("keeps a coding app's text when it names a public repository", () => {
    const a = { type: 0, name: "Visual Studio Code", details: "In git-unlocked", state: "Editing README.md", timestamps: { start: 1 } }
    expect(publicActivities([a])).toEqual([{ type: 0, name: "Visual Studio Code", application_id: undefined, verb: "Coding", details: "In git-unlocked", state: "Editing README.md", assets: undefined }])
  })

  it("hides the text for a private or AI workspace but keeps the app", () => {
    for (const details of ["In example-ops", "In .example-config", "In dotagents", "In example-portfolio"]) {
      const [a] = publicActivities([{ type: 0, name: "Code", details, state: "Editing x.ts", assets: { large_text: "x.ts", large_image: "img" } }])
      expect(a.details).toBe("Working on a private project")
      expect(a.state).toBeUndefined()
      expect(a.verb).toBe("Coding")
      expect(a.assets).toEqual({ large_image: "img", small_image: undefined })
    }
  })

  it("shows only the name and icons for anything that is not a coding app", () => {
    const [a] = publicActivities([{
      type: 0, name: "GitHub", details: "Looking at pull request #1", state: "someone - a private title",
      timestamps: { start: 1 }, assets: { large_image: "img", large_text: "a caption" },
    }])
    expect(a).toEqual({ type: 0, name: "GitHub", application_id: undefined, verb: "Reading", assets: { large_image: "img", small_image: undefined } })
  })

  it("picks the word from the kind of activity", () => {
    const verbs = (list: { type: number; name: string }[]) => publicActivities(list).map((a) => a.verb)
    expect(verbs([{ type: 0, name: "Minecraft" }, { type: 0, name: "Grand Theft Auto VI" }])).toEqual(["Playing", "Playing"])
    expect(verbs([{ type: 3, name: "A film" }, { type: 0, name: "YouTube" }, { type: 0, name: "Netflix" }])).toEqual(["Watching", "Watching", "Watching"])
    expect(verbs([{ type: 0, name: "Google Chrome" }, { type: 0, name: "Wikipedia" }])).toEqual(["Reading", "Reading"])
    expect(verbs([{ type: 2, name: "A radio app" }])).toEqual(["Listening"])
    expect(verbs([{ type: 0, name: "Xcode" }, { type: 0, name: "Zed" }])).toEqual(["Coding", "Coding"])
  })

  it("leaves the custom status alone", () => {
    const list = [{ type: 4, name: "Custom Status", state: "hi" }]
    expect(publicActivities(list)).toEqual(list)
  })
})
