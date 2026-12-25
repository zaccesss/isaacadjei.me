import { isLive } from "@/lib/time/schedule"

export type TILBlock =
  | { type: "p"; text: string }
  | { type: "code"; lang: string; code: string; caption?: string }
  | { type: "h2"; text: string }
  | { type: "note"; text: string }
  | { type: "embed"; url: string; caption?: string; variant?: "spotify" }
  | { type: "link"; url: string; label: string; description?: string }

export interface TILEntry {
  id: string
  title: string
  date: string
  category: string
  published: boolean
  body: string
  detail?: TILBlock[]
  tags?: string[]
  source?: { label: string; url: string }
  relatedPost?: string
  project?: { name: string; url: string; slug?: string }
  series?: string
  seriesPart?: number
}

export function getPublishedTILEntries(): TILEntry[] {
  return tilEntries.filter(e => {
    if (!e.published) return false
    return process.env.NODE_ENV === "development" || isLive(e.date)
  })
}

export function getTILBySlug(slug: string): TILEntry | undefined {
  const pool = process.env.NODE_ENV === "development" ? tilEntries : getPublishedTILEntries()
  return pool.find(e => e.id === slug)
}

import _0 from "./entries/next-parallel-routes"
import _1 from "./entries/piano-learning-approach"
import _2 from "./entries/what-a-pipe-really-is"
import _3 from "./entries/ghanaian-naming-conventions"
import _4 from "./entries/css-logical-properties-rtl"
import _5 from "./entries/amd-developer-cloud"
import _6 from "./entries/cooking-ghanaian-spice-depth"
import _7 from "./entries/bash-dotfile-loading-order"
import _8 from "./entries/oop-encapsulation-vs-abstraction"
import _9 from "./entries/how-https-handshake-works"
import _11 from "./entries/ga-twi-language-difference"
import _12 from "./entries/vhdl-process-sensitivity-list"
import _13 from "./entries/heap-fragmentation-mcu"
import _14 from "./entries/gpio-open-drain-wired-and"
import _15 from "./entries/python-bytecode-cpython"
import _16 from "./entries/how-text-messages-work"
import _17 from "./entries/format-string-exploit-ctf"
import _18 from "./entries/bypass-capacitor-placement"
import _19 from "./entries/strace-system-calls"
import _20 from "./entries/branch-prediction-sorted-arrays"
import _21 from "./entries/adc-reference-voltage-quality"
import _22 from "./entries/segment-tree-lazy-propagation"
import _23 from "./entries/faith-prayer-shapes-focus"
import _24 from "./entries/dp-tabulation-vs-memoisation"
import _25 from "./entries/how-gps-works"
import _26 from "./entries/git-rebase-onto"
import _27 from "./entries/python-how-it-runs"
import _28 from "./entries/tracking-progressive-overload"
import _29 from "./entries/edge-vs-serverless-cold-start"
import _30 from "./entries/explain-analyze-postgres"
import _31 from "./entries/i2c-clock-stretching"
import _32 from "./entries/cpu-pipeline-raw-hazard"
import _33 from "./entries/git-worktree"
import _34 from "./entries/sky-celebration-day"
import _35 from "./entries/birthday-reflection-2026"
import _36 from "./entries/feynman-technique"
import _37 from "./entries/typescript-satisfies"
import _38 from "./entries/git-bisect-run"
import _39 from "./entries/css-animation-fill-mode"
import _40 from "./entries/tls-1-3-vs-1-2"
import _41 from "./entries/uart-printf-retargeting"
import _42 from "./entries/freertos-pdms-to-ticks"
import _43 from "./entries/numpy-broadcasting"
import _44 from "./entries/csrf-double-submit-cookie"
import _45 from "./entries/how-grep-works-internally"
import _46 from "./entries/aes-gcm-vs-cbc"
import _47 from "./entries/lru-cache-implementation"
import _48 from "./entries/typescript-template-literal-types"
import _49 from "./entries/spi-cpol-cpha"
import _50 from "./entries/how-cd-works"
import _51 from "./entries/volatile-in-c"
import _52 from "./entries/pwm-timer-maths"
import _53 from "./entries/debounce-vs-throttle"
import _54 from "./entries/format-string-vulnerability-c"
import _55 from "./entries/static-local-var-scope"
import _56 from "./entries/binary-search-on-answer"
import _57 from "./entries/freertos-stack-overflow-detection"
import _58 from "./entries/git-log-follow"
import _59 from "./entries/ga-proverb-systems-thinking"
import _60 from "./entries/apt-acquire-retries"
import _61 from "./entries/wcag-aaa-contrast-7-to-1"
import _62 from "./entries/git-colour-off-in-pipes"
import _63 from "./entries/github-actions-timeout-minutes"
import _64 from "./entries/postgres-now-transaction-time"
import _65 from "./entries/isolation-forest-offset"
import _66 from "./entries/sqlalchemy-identity-not-null"
import _67 from "./entries/ardupilot-sitl-default-cmac"
import _68 from "./entries/pymavlink-recv-match-type"
import _69 from "./entries/floating-input-pull-up"
import _70 from "./entries/git-force-with-lease"
import _71 from "./entries/tailwind-full-class-names"
import _72 from "./entries/midi-note-on-velocity-zero"
import _73 from "./entries/midi-note-number-frequency"
import _74 from "./entries/op-amp-slew-rate"
import _75 from "./entries/pdf-ua-iso-14289"
import _76 from "./entries/html-dir-attribute-rtl"
import _77 from "./entries/commonmark-heading-permalinks"
import _78 from "./entries/playwright-networkidle-polling"
import _79 from "./entries/oauth-state-login-csrf"
import _80 from "./entries/graph-mail-can-be-null"
import _81 from "./entries/wsl2-real-linux-kernel"
import _82 from "./entries/docker-builder-prune"
import _83 from "./entries/docker-config-env"
import _84 from "./entries/led-pwm-gamma-correction"
import _85 from "./entries/gh-api-any-endpoint"
import _86 from "./entries/css-color-mix"
import _87 from "./entries/mermaid-security-level-strict"
import _88 from "./entries/flyback-diode-relay-coil"
import _89 from "./entries/kirchhoffs-current-law"
import _90 from "./entries/unity-gain-buffer"
import _91 from "./entries/rust-ownership-data-races"
import _92 from "./entries/isolation-forest-short-paths"
import _93 from "./entries/ws2812b-level-shifter"
import _94 from "./entries/git-subtree-split"
import _95 from "./entries/redis-incr-expire-rate-limit"
import _96 from "./entries/http-307-vs-302"
import _100 from "./entries/grub-windows-first-on-fedora"
import _103 from "./entries/substack-compose-link"

export const tilEntries: TILEntry[] = [
  _0,
  _1,
  _2,
  _3,
  _4,
  _5,
  _6,
  _7,
  _8,
  _9,
  _11,
  _12,
  _13,
  _14,
  _15,
  _16,
  _17,
  _18,
  _19,
  _20,
  _21,
  _22,
  _23,
  _24,
  _25,
  _26,
  _27,
  _28,
  _29,
  _30,
  _31,
  _32,
  _33,
  _34,
  _35,
  _36,
  _37,
  _38,
  _39,
  _40,
  _41,
  _42,
  _43,
  _44,
  _45,
  _46,
  _47,
  _48,
  _49,
  _50,
  _51,
  _52,
  _53,
  _54,
  _55,
  _56,
  _57,
  _58,
  _59,
  _60,
  _61,
  _62,
  _63,
  _64,
  _65,
  _66,
  _67,
  _68,
  _69,
  _70,
  _71,
  _72,
  _73,
  _74,
  _75,
  _76,
  _77,
  _78,
  _79,
  _80,
  _81,
  _82,
  _83,
  _84,
  _85,
  _86,
  _87,
  _88,
  _89,
  _90,
  _91,
  _92,
  _93,
  _94,
  _95,
  _96,
  _100,
  _103,
]
