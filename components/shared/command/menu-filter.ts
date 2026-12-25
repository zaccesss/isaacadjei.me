import { defaultFilter } from "cmdk"

export const SEARCH_ROW = "search the whole site"

const words = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)

export function oneSlip(typed: string, word: string): boolean {
  if (typed.length !== word.length) return false
  const wrong = [...typed].flatMap((letter, i) => (letter === word[i] ? [] : [i]))
  if (wrong.length === 1) return true
  const [a, b] = wrong
  return wrong.length === 2 && b === a + 1 && typed[a] === word[b] && typed[b] === word[a]
}

export function menuFilter(value: string, search: string, keywords: string[] = []): number {
  if (value === SEARCH_ROW) return 1
  const typed = words(search)
  const own = words([value, ...keywords].join(" "))
  const starts = (part: string) => own.some((word) => word.startsWith(part))
  if (typed.length === 0) return 0
  if (typed.every(starts)) return 1 + defaultFilter(value, search, keywords)
  return typed.every((part) => starts(part) || (part.length > 5 && own.some((word) => oneSlip(part, word)))) ? 0.5 : 0
}
