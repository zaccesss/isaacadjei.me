export const mapLanes = [
  { id: "site", label: "Site and tools" },
  { id: "zacess", label: "Zacess tools" },
  { id: "hardware", label: "Hardware and embedded" },
  { id: "research", label: "Research and coursework" },
] as const
export type LaneId = (typeof mapLanes)[number]["id"]

export type MapNode = {
  id: string
  lane: LaneId
  since?: string
  title: string
  href?: string
  planned?: boolean
  draft?: boolean
}

export type MapLink = {
  from: string
  to: string
  why: string
  draft?: boolean
}

export const mapNodes: MapNode[] = [
  { id: "astoncv", lane: "site", since: "2026", title: "AstonCV", href: "/projects/astoncv" },
  { id: "vitafolio", lane: "site", since: "2026", title: "Vitafolio", href: "/projects/vitafolio" },
  { id: "isaacadjei-me", lane: "site", since: "2025", title: "This site", href: "/projects/isaacadjei-me" },
  { id: "fleet-ops", lane: "site", since: "2026", title: "fleet-ops", href: "/projects/fleet-ops" },
  { id: "dev-environment", lane: "site", since: "2025", title: "Developer environment", href: "/projects/dev-environment" },
  { id: "zacess-app", lane: "zacess", since: "2026", title: "Zacess app", href: "/projects/zacess" },
  { id: "zacess-themes", lane: "zacess", since: "2026", title: "Zacess Themes", href: "/projects/zacess" },
  { id: "zacess-profile", lane: "zacess", since: "2026", title: "Zacess Profile", href: "/projects/zacess" },
  { id: "zacess-contrast", lane: "zacess", since: "2026", title: "Zacess Contrast", href: "/projects/zacess" },
  { id: "zacess-scenes", lane: "zacess", since: "2026", title: "Zacess Scenes", href: "/projects/zacess" },
  { id: "zacess-games", lane: "zacess", since: "2026", title: "Zacess Games", href: "/projects/zacess" },
  { id: "led-cube", lane: "hardware", since: "2025", title: "NeoPixel LED cube", href: "/projects/led-cube" },
  { id: "melophos", lane: "hardware", since: "2026", title: "MELOPHOS", href: "/projects/melophos" },
  { id: "footprints", lane: "site", since: "2026", title: "Footprints", href: "/projects/footprints" },
  { id: "zacess-pages", lane: "site", since: "2025", title: "Terminal landing page", href: "/projects/zacess-pages" },
  { id: "phaemos", lane: "hardware", since: "2026", title: "PHAEMOS", href: "/projects/phaemos" },
  { id: "audio-amplifier", lane: "hardware", since: "2025", title: "Audio amplifier", href: "/projects/audio-amplifier" },
  { id: "avr-zac", lane: "hardware", since: "2024", title: "avr-zac", href: "/projects/avr-zac" },
  { id: "cnc-control", lane: "hardware", since: "2024", title: "CNC control system", href: "/projects/cnc-control" },
  { id: "goods-lift", lane: "hardware", since: "2024", title: "Goods lift control", href: "/projects/goods-lift" },
  { id: "lidarsat", lane: "research", since: "2026", title: "LidarSAT", href: "/projects/lidarsat" },
  { id: "git-unlocked", lane: "research", since: "2025", title: "git-unlocked", href: "/projects/git-unlocked" },
  { id: "cad-portfolio", lane: "research", since: "2024", title: "CAD design portfolio", href: "/projects/cad-portfolio" },
  { id: "document-checker", lane: "zacess", title: "Confidence overlay and document checker", planned: true, draft: true },
  { id: "flash-guard", lane: "hardware", title: "Flash guard", planned: true, draft: true },
]

export const mapLinks: MapLink[] = [
  {
    from: "zacess-app",
    to: "zacess-themes",
    why: "The contrast colours I chose for the app worked so well that I wanted them in my editor and my terminal too.",
  },
  {
    from: "zacess-themes",
    to: "zacess-profile",
    why: "Themes only reach the apps that have a theme store. Profile states my needs once and builds a checked palette for every app from the same rules.",
  },
  {
    from: "zacess-profile",
    to: "zacess-contrast",
    why: "Profile checks the palette it writes. Contrast takes that check out on its own, for any terminal theme that somebody else made.",
  },
  {
    from: "zacess-themes",
    to: "zacess-scenes",
    why: "The scenes are drawn in the colours of whichever theme is active.",
  },
  {
    from: "zacess-scenes",
    to: "zacess-games",
    why: "The games are built on the engine that draws the scenes.",
  },
  {
    from: "dev-environment",
    to: "zacess-themes",
    why: "Setting up the same terminal and editors on every machine is where the themes were first used.",
  },
  {
    from: "astoncv",
    to: "vitafolio",
    why: "Vitafolio is AstonCV rebuilt in Laravel for anyone to use, with several CVs for each person.",
  },
  {
    from: "led-cube",
    to: "melophos",
    why: "The cube was my first build with addressable LEDs, the same parts MELOPHOS uses to light the notes to play.",
  },
  {
    from: "isaacadjei-me",
    to: "fleet-ops",
    why: "Looking after this site and the repositories around it by hand led to automating those jobs.",
  },
  { from: "zacess-app", to: "document-checker", why: "Planned next for the app.", draft: true },
  { from: "melophos", to: "flash-guard", why: "Planned next, from the work on lights that must never flash.", draft: true },
]
