import { redis } from "@/lib/core/redis"

const URL_BASE = "https://api.reccobeats.com/v1/audio-features?ids="
const KEEP_FOUND = 60 * 60 * 24 * 180
const KEEP_MISSING = 60 * 60 * 24 * 14

export type SongTempo = { bpm: number; energy: number | null }
type Kept = SongTempo | { bpm: 0 }

const known = (kept: Kept): SongTempo | null => (kept.bpm > 0 ? (kept as SongTempo) : null)

const memory = new Map<string, { kept: Kept | null; until: number }>()
function remember(id: string, kept: Kept | null, ms: number): void {
  if (memory.size > 50) memory.delete(memory.keys().next().value as string)
  memory.set(id, { kept, until: Date.now() + ms })
}

export function readTempo(reply: unknown): Kept {
  const song = (reply as { content?: { tempo?: unknown; energy?: unknown }[] } | null)?.content?.[0]
  const bpm = Number(song?.tempo)
  if (!Number.isFinite(bpm) || bpm < 30 || bpm > 300) return { bpm: 0 }
  const energy = Number(song?.energy)
  return { bpm: Math.round(bpm), energy: song?.energy != null && energy >= 0 && energy <= 1 ? energy : null }
}

export async function getSongTempo(trackId: string | null | undefined): Promise<SongTempo | null> {
  if (!trackId || !/^[A-Za-z0-9]{22}$/.test(trackId)) return null
  const held = memory.get(trackId)
  if (held && held.until > Date.now()) return held.kept ? known(held.kept) : null

  const key = `song:tempo:${trackId}`
  const stored = redis ? await redis.get<Kept>(key).catch(() => null) : null
  if (stored) {
    remember(trackId, stored, 3_600_000)
    return known(stored)
  }
  try {
    const res = await fetch(`${URL_BASE}${trackId}`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(1500) })
    if (!res.ok) throw new Error(String(res.status))
    const kept = readTempo(await res.json())
    remember(trackId, kept, 3_600_000)
    if (redis) await redis.set(key, kept, { ex: kept.bpm > 0 ? KEEP_FOUND : KEEP_MISSING }).catch(() => null)
    return known(kept)
  } catch {
    remember(trackId, null, 60_000)
    return null
  }
}
