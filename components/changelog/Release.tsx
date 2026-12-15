import Link from "@/components/shared/IntentLink"
import { Plus, Wrench, Zap, Shield } from "lucide-react"
import type { ChangeEntry } from "@/data/changelog/releases"
import { isRoutine, releaseGroups, publishedGroups, summaryGroups, type Group } from "@/lib/content/archive"
import { writtenDate } from "@/lib/content/archive-dates"

const categoryConfig = {
  added:    { icon: Plus,   colour: "text-green-700 dark:text-green-400" },
  changed:  { icon: Zap,    colour: "text-amber-700 dark:text-amber-400" },
  fixed:    { icon: Wrench, colour: "text-sky-700 dark:text-sky-400" },
  security: { icon: Shield, colour: "text-rose-700 dark:text-rose-400" },
} as const

function Changes({ groups }: { groups: Group[] }) {
  return groups.map(({ kind, label, lines }) => {
    const { icon: Icon, colour } = categoryConfig[kind]
    return (
      <div key={kind} className="space-y-2">
        <p className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${colour}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </p>
        <ul className="space-y-2">
          {lines.map((line, j) => (
            <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-foreground">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  })
}

export function QuietRelease({ row }: { row: ChangeEntry }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground">
      <Link href={`/changelog/${row.version}`} className="inline-flex min-h-11 items-center font-mono font-semibold text-foreground underline-offset-4 hover:underline">
        {row.version}
      </Link>
      <time dateTime={row.date}>{writtenDate(row.date)}</time>
      <span>Behind-the-scenes improvements</span>
    </p>
  )
}

export function Release({ row, latest, full, q = "", type = "" }: { row: ChangeEntry; latest: boolean; full?: boolean; q?: string; type?: string }) {
  const groups = full || isRoutine(row) ? releaseGroups(row, true) : publishedGroups(row)
  const { visible, rest, remaining } = summaryGroups(groups, q, type)
  const Heading = full ? "h1" : "h3"
  const label = row.label && row.label !== "Behind the scenes" ? row.label : undefined
  return (
    <article className="space-y-4">
      <header className="space-y-1">
        <Heading className="flex flex-wrap items-center gap-x-3">
          <Link href={`/changelog/${row.version}`} className={`inline-flex min-h-11 items-center font-mono font-bold underline-offset-4 hover:underline ${full ? "text-3xl" : "text-lg"}`}>
            {row.version}
          </Link>
          {label && <span className={`font-semibold text-primary ${full ? "text-2xl" : "text-lg"}`}>{label}</span>}
          {latest && <span className="rounded-md border border-primary px-2 py-0.5 text-xs font-semibold text-primary">Latest</span>}
        </Heading>
        <p className="text-sm text-muted-foreground">
          <time dateTime={row.date}>{writtenDate(row.date)}</time>
        </p>
      </header>

      <div className="space-y-4">
        <Changes groups={full ? groups : visible} />
        {!full && remaining > 0 && (
          <details className="group space-y-4">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium text-primary underline-offset-4 hover:underline">
              <span className="group-open:hidden">Show {remaining} more {remaining === 1 ? "change" : "changes"}</span>
              <span className="hidden group-open:inline">Show fewer changes</span>
            </summary>
            <Changes groups={rest} />
          </details>
        )}
      </div>
    </article>
  )
}
