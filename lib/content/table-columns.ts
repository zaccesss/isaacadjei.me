import { stripCode, stripLinks } from "@/lib/content/markdown-links"

const SHORT = 24
const ROOM = 60
const CELL = 60
const CELL_OF_TWO = 160
const LINE = 42
const PADDING = 3
const NUMBER = /^\d{1,3}$/

type Rows = readonly (readonly string[])[]

const longestWord = (cell: string) => Math.max(...cell.split(/\s+|(?<=-)/).map((word) => word.length))

export function shortColumns(headers: readonly string[], rows: Rows): Set<number> {
  const longest = headers.map((h, c) => Math.max(h.length, ...rows.map((row) => (row[c] ?? "").length)))
  const short = longest.flatMap((n, c) => (n <= SHORT ? [c] : []))
  return new Set(short.reduce((sum, c) => sum + longest[c], 0) <= ROOM ? short : [])
}

export type BlockLook = "labelled" | "numbered" | "pair"

export function blockLook(headers: readonly string[], rows: Rows): BlockLook | undefined {
  const shown = [headers, ...rows].map((row) => headers.map((_, c) => stripCode(stripLinks(row[c] ?? ""))))
  const longest = headers.map((_, c) => Math.max(...shown.map((row) => row[c].length)))
  const most = Math.max(...longest)
  if (headers.length < 3) return headers.length === 2 && most > CELL_OF_TWO ? "pair" : undefined
  if (most <= SHORT) return undefined
  const least = headers.reduce((sum, _, c) => sum + PADDING + Math.max(...shown.map((row) => longestWord(row[c]))), 0)
  if (most <= CELL && longest.filter((n) => n > SHORT).length < 2 && least <= LINE) return undefined
  return rows.every((row) => NUMBER.test(row[0] ?? "")) ? "numbered" : "labelled"
}
