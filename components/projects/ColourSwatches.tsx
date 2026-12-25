import { ratioLabel } from "@/lib/content/contrast"
import type { SwatchesBlock } from "@/data/projects"

export default function ColourSwatches({ items, caption }: Omit<SwatchesBlock, "type">) {
  return (
    <figure className="space-y-2">
      <ul className="grid list-none grid-cols-2 gap-3 pl-0 sm:grid-cols-4 xl:grid-cols-5">
        {items.map((s) => (
          <li
            key={s.name}
            className="flex min-h-40 flex-col rounded-lg border border-border p-3.5 forced-color-adjust-none"
            style={{ color: s.text, backgroundColor: s.background, printColorAdjust: "exact" }}
          >
            <span className="text-3xl font-semibold leading-none" aria-hidden="true">Aa</span>
            <span className="mt-3 text-sm font-semibold leading-snug">{s.name}</span>
            <span className="mt-auto pt-2 text-sm tabular-nums">{ratioLabel(s.text, s.background)}</span>
            <span className="font-mono text-xs">{s.text} {s.background}</span>
          </li>
        ))}
      </ul>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
