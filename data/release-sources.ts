export const releaseOwners = ["zaccesss", "zacesshq", "phaemos", "melophos"]

export const releaseSkip = ["zaccesss/isaacadjei.me"]

export type ReleaseSource = {
  name: string
  repo: string
  project: string
}

export const releaseSources: ReleaseSource[] = [
  { name: "Zacess app", repo: "zacesshq/zacess", project: "/projects/zacess" },
  { name: "Zacess Themes", repo: "zacesshq/themes", project: "/projects/zacess" },
  { name: "Zacess Profile", repo: "zacesshq/profile", project: "/projects/zacess" },
  { name: "Zacess Contrast", repo: "zacesshq/contrast", project: "/projects/zacess" },
  { name: "Zacess Scenes", repo: "zacesshq/scenes", project: "/projects/zacess" },
  { name: "Zacess Games", repo: "zacesshq/games", project: "/projects/zacess" },
  { name: "Zacess website", repo: "zacesshq/website", project: "/projects/zacess" },
  { name: "Footprints", repo: "zaccesss/footprints", project: "/projects/footprints" },
  { name: "Vitafolio", repo: "zaccesss/vitafolio", project: "/projects/vitafolio" },
  { name: "PHAEMOS", repo: "phaemos/phaemos", project: "/projects/phaemos" },
  { name: "MELOPHOS", repo: "melophos/melophos", project: "/projects/melophos" },
  { name: "fleet-ops", repo: "zaccesss/fleet-ops", project: "/projects/fleet-ops" },
  { name: "Developer environment", repo: "zaccesss/dotfiles", project: "/projects/dev-environment" },
  { name: "git-unlocked", repo: "zaccesss/git-unlocked", project: "/projects/git-unlocked" },
  { name: "avr-zac", repo: "zaccesss/avr-zac", project: "/projects/avr-zac" },
]
