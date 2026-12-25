"use client"

import { useEffect, useState } from "react"
import type { AnalyticsPeriod } from "@/components/analytics"
import type { PublicMusic } from "@/lib/stats/music"

const asked = new Map<AnalyticsPeriod, Promise<PublicMusic | null>>()

function ask(period: AnalyticsPeriod): Promise<PublicMusic | null> {
  const held = asked.get(period)
  if (held) return held
  const answer = fetch(`/api/stats/music-history?period=${period}`)
    .then((r) => (r.ok ? (r.json() as Promise<PublicMusic>) : null))
    .catch(() => null)
    .then((music) => {
      if (!music) asked.delete(period)
      return music
    })
  asked.set(period, answer)
  return answer
}

export function useMusic(period: AnalyticsPeriod): { loading: boolean; music: PublicMusic | null } {
  const [result, setResult] = useState<{ period: AnalyticsPeriod; music: PublicMusic | null } | null>(null)
  useEffect(() => {
    let live = true
    void ask(period).then((music) => { if (live) setResult({ period, music }) })
    return () => { live = false }
  }, [period])
  const ready = result?.period === period
  return { loading: !ready, music: ready ? result.music : null }
}
