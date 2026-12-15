import type { ChangeEntry } from "@/data/changelog/releases"
import { londonToday } from "@/lib/time/schedule"

export const kinds = ["added", "changed", "fixed", "security"] as const
export type Kind = typeof kinds[number]
export const labels: Record<Kind, string> = { added: "Added", changed: "Changed", fixed: "Fixed", security: "Security" }
export type Group = { kind: Kind; label: string; lines: string[] }

const maintenanceLine = /^(?:small behind-the-scenes improvements?|(?:a )?small (?:reliability )?(?:improvements?|fix(?:es)?|tidy-up) behind the scenes)\.?$/i

export function liveReleases(rows: ChangeEntry[], today = londonToday()) {
  return rows.filter(r => r.version !== "Unreleased" && r.date && r.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function releaseGroups(r: ChangeEntry, full = false): Group[] {
  return kinds.flatMap(kind => {
    const lines = (r[kind] ?? []).filter(line => line.trim() && (full || !maintenanceLine.test(line.trim())))
    return lines.length ? [{ kind, label: labels[kind], lines }] : []
  })
}

export function publishedGroups(row: ChangeEntry) {
  return row.feed === false ? [] : releaseGroups(row)
}

export const isRoutine = (row: ChangeEntry) => publishedGroups(row).length === 0

export function summaryGroups(groups: Group[], query = "", type = "") {
  const lines = groups.flatMap(g => g.lines.map(text => ({ kind: g.kind, text })))
  const needle = query.toLowerCase()
  const hit = lines.findIndex(l => l.text.toLowerCase().includes(needle) && (!type || l.kind === type))
  const first = hit < 0 && needle ? lines.findIndex(l => l.text.toLowerCase().includes(needle)) : hit
  const selected = new Set([0, first > 1 ? first : 1])
  function part(visible: boolean) {
    return groups.flatMap(g => {
      const subset = lines.filter((line, i) => line.kind === g.kind && selected.has(i) === visible)
      return subset.length ? [{ ...g, lines: subset.map(l => l.text) }] : []
    })
  }
  return { visible: part(true), rest: part(false), remaining: Math.max(0, lines.length - 2) }
}

export function matchesRelease(row: ChangeEntry, query: string) {
  const needle = query.toLowerCase().trim()
  if (!needle) return true
  return row.version.toLowerCase().includes(needle) || !!row.label?.toLowerCase().includes(needle) ||
    releaseGroups(row, true).some(g => g.lines.some(line => line.toLowerCase().includes(needle)))
}
