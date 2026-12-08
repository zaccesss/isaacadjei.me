const AI_CLIENT = /claude|codex|copilot|gemini|opencode|\bamp\b|unknown editor/i

export function isAiClient(name: string): boolean {
  return AI_CLIENT.test(name)
}

const NON_CODING_APP = /discord|slack|whatsapp|telegram|signal|zoom|teams|imessage|^messages$|facetime|chrome|safari|firefox|edge|^arc$|brave|spotify|^mail$|outlook/i

export function isNonCodingApp(name: string): boolean {
  return NON_CODING_APP.test(name.trim())
}

const VS_CODE_FORKS = new Set(["vs code", "visual studio code", "cursor", "antigravity", "antigravity ide"])

export function publicEditorName(name: string): string {
  return isAiClient(name) || VS_CODE_FORKS.has(name.trim().toLowerCase()) ? "VS Code" : name
}

type Slice = { name: string; total_seconds: number }
type CodingDay = {
  total_seconds: number
  editors?: Slice[] | null
  languages?: Slice[] | null
  projects?: Slice[] | null
  operating_systems?: Slice[] | null
  hours?: number[] | null
}

export function publicCodingDay<T extends CodingDay>(day: T): T {
  const editors = day.editors ?? []
  const other = editors.filter((e) => isNonCodingApp(e.name)).reduce((a, e) => a + e.total_seconds, 0)
  const systems = (day.operating_systems ?? []).filter((o) => o.name !== "Unknown OS")
  if (other <= 0 || day.total_seconds <= 0) return { ...day, operating_systems: day.operating_systems && systems }
  const coding = Math.max(0, day.total_seconds - other)
  const share = coding / day.total_seconds
  const scale = (list?: Slice[] | null) =>
    list?.map((x) => ({ ...x, total_seconds: x.total_seconds * share })).filter((x) => x.total_seconds > 0) ?? list
  return {
    ...day,
    total_seconds: coding,
    editors: editors.filter((e) => !isNonCodingApp(e.name)),
    languages: scale(day.languages),
    projects: scale(day.projects),
    operating_systems: scale(day.operating_systems && systems),
    hours: day.hours?.map((h) => (h ?? 0) * share) ?? day.hours,
  }
}

const TERMINAL = /terminal|iterm|warp|ghostty|kitty|alacritty|wezterm/i

export function isPublicEditor(name: string): boolean {
  return !isAiClient(name) && !isNonCodingApp(name) && !TERMINAL.test(name)
}

export function withoutSiteProject<T extends CodingDay>(day: T, site: string | undefined = process.env.VERCEL_GIT_REPO_SLUG): T {
  if (!site) return day
  const projects = day.projects ?? []
  const own = projects.filter((p) => p.name === site).reduce((a, p) => a + p.total_seconds, 0)
  if (own <= 0 || day.total_seconds <= 0) return day
  const rest = Math.max(0, day.total_seconds - own)
  const share = rest / day.total_seconds
  const scale = (list?: Slice[] | null) =>
    list?.map((x) => ({ ...x, total_seconds: x.total_seconds * share })).filter((x) => x.total_seconds > 0) ?? list
  return {
    ...day,
    total_seconds: rest,
    editors: scale(day.editors),
    languages: scale(day.languages),
    projects: projects.filter((p) => p.name !== site),
    operating_systems: scale(day.operating_systems),
    hours: day.hours?.map((h) => (h ?? 0) * share) ?? day.hours,
  }
}

const SITE_REPOSITORY = process.env.VERCEL_GIT_REPO_SLUG
const PUBLIC_PROJECTS = new Set([
  "PythonDataScienceHandbook", "accessibility", "ai-policy", "antfu.me", "ardupilot_wiki", "astoncv", "avr-zac",
  "awesome-neovim", "btop", "cli-tools-config", "code-of-conduct", "competitive-programming",
  "competitive-programming-templates", "contribute", "desktop-wakatime", "dotfiles", "eclipse-config",
  "eclipse-wakatime", "email-setup-kit", "extensions", "fleet-ops", "footprints", "frankenphp", "git-config", "git-hooks",
  "git-practice-lab", "git-unlocked", "homebrew-tap", "iTerm2-Color-Schemes", "isaac-adjei-automations",
  "isaac-adjei-portfolio-discussions", "isaacadjei.me", "jetbrains-config", "kitty-themes", "latex-cv",
  "linux-bootstrap", "mac-bootstrap", "macos-wakatime", "melophos", "neopixel-led-cube", "neovim-config",
  "obsidian-releases", "phaemos", "py-video", "pymavlink", "raycast-config", "rectangle-config", "security-policy",
  "ssh-config", "stm32cubeide-config", "system-defaults", "terminal-config", "themes", "tiptap-docs", "tmux-config",
  "two-stage-audio-amplifier", "vitafolio", "vitafolio-latex", "vscode-config", "wakatime-cli", "windows-bootstrap",
  "winget-pkgs", "xcode-config", "zaccesss", "zacess", "zacess-pages", "zed-config", "zotero-wakatime"
])

export function publicProjectName(name: string): string | null {
  if (SITE_REPOSITORY && name === SITE_REPOSITORY) return "isaacadjei.me"
  return PUBLIC_PROJECTS.has(name) ? name : null
}

export function languageName(name: string): string {
  return name === "Text" ? "Plain text" : name
}

const DEPENDENCY_PARENTS: Record<string, string> = { link: "next", server: "next" }
const OWN_FILES = new Set(["index"])

export function dependencyName(name: string): string | null {
  if (OWN_FILES.has(name)) return null
  return DEPENDENCY_PARENTS[name] ?? name
}
