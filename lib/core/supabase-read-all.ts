import { supabase } from "@/lib/core/supabase"

export async function readAll<T>(table: string, columns: string, since: { column: string; value: string }): Promise<T[]> {
  const { count } = await supabase.from(table).select("*", { count: "exact", head: true }).gte(since.column, since.value)
  const pages = Math.max(1, Math.ceil((count ?? 0) / 1000))
  const parts = await Promise.all(
    Array.from({ length: pages }, (_, i) =>
      supabase.from(table).select(columns).gte(since.column, since.value).order(since.column, { ascending: true }).range(i * 1000, i * 1000 + 999),
    ),
  )
  return parts.flatMap((p) => (p.data as T[] | null) ?? [])
}

export async function readPaged<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>, max = 200_000): Promise<T[]> {
  const out: T[] = []
  for (let from = 0; from < max; from += 1000) {
    const { data, error } = await page(from, from + 999)
    if (error || !data) break
    out.push(...data)
    if (data.length < 1000) break
  }
  return out
}

export async function readPagedStrict<T>(page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>): Promise<{ data: T[]; error: { message: string } | null }> {
  const out: T[] = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await page(from, from + 999)
    if (error) return { data: [], error }
    out.push(...(data ?? []))
    if ((data ?? []).length < 1000) return { data: out, error: null }
  }
}
