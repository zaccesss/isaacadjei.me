const plain = (v: number) => v.toLocaleString("en-GB", { maximumFractionDigits: 1 })

export function ThemedTooltip({
  active,
  payload,
  label,
  valueFormatter,
}: {
  active?: boolean
  payload?: { name: string; value: number; color?: string }[]
  label?: string
  valueFormatter?: (v: number) => string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-md border border-border bg-background px-3 py-2 text-sm shadow-md">
      {label && <p className="mb-1.5 font-medium text-foreground">{label}</p>}
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-1.5 py-0.5">
          {p.color && <span aria-hidden className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: p.color }} />}
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-medium tabular-nums text-foreground">
            {valueFormatter && typeof p.value === "number" ? valueFormatter(p.value) : plain(Number(p.value))}
          </span>
        </div>
      ))}
    </div>
  )
}
