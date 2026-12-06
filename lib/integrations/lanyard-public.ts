import { publicProjectName } from "@/lib/integrations/wakatime-editors"

export interface PublicActivity {
  type: number
  name: string
  details?: string
  state?: string
  timestamps?: { start?: number; end?: number }
  assets?: { large_image?: string; large_text?: string; small_image?: string; small_text?: string }
  application_id?: string
  verb?: string
}

const AI_TOOL = /claude|chatgpt|openai|codex|copilot|gemini|perplexity|devin|\bagents?\b|dotagents|example-kit/i
const CODING_APP = /code|cursor|zed|vim|intellij|pycharm|webstorm|clion|rider|goland|eclipse|xcode|antigravity|sublime|android studio/i

function namesPublicProject(text: string): boolean {
  return text.split(/[\s/\\:()[\],|]+/).some((word) => word.length > 2 && publicProjectName(word) === word)
}

const VIDEO_SITE = /youtube|netflix|twitch|prime video|disney|crunchyroll|iplayer|plex|vimeo|apple tv/i
const READING_SITE = /github|gitlab|wikipedia|stack ?overflow|reddit|medium|substack|hacker news|mdn|notion|docs|chrome|safari|firefox|edge|brave|\barc\b/i

function verbFor(a: PublicActivity): string {
  if (CODING_APP.test(a.name)) return "Coding"
  if (a.type === 2) return "Listening"
  if (a.type === 3 || VIDEO_SITE.test(a.name)) return "Watching"
  if (READING_SITE.test(a.name)) return "Reading"
  return "Playing"
}

export function publicActivities(activities: PublicActivity[]): PublicActivity[] {
  return activities
    .filter((a) => !(a.type === 2 && /spotify/i.test(a.name)))
    .filter((a) => a.type === 4 || !AI_TOOL.test(a.name))
    .map((a) => {
      if (a.type === 4) return a
      const icons = a.assets && { large_image: a.assets.large_image, small_image: a.assets.small_image }
      const base = { type: a.type, name: a.name, application_id: a.application_id, verb: verbFor(a) }
      if (!CODING_APP.test(a.name)) return { ...base, assets: icons }
      const text = [a.details, a.state, a.assets?.large_text, a.assets?.small_text].filter(Boolean).join(" ")
      if (!AI_TOOL.test(text) && namesPublicProject(text)) return { ...base, details: a.details, state: a.state, assets: a.assets }
      return { ...base, details: "Working on a private project", assets: icons }
    })
}
