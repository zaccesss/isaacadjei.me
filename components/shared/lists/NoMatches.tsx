export function NoMatches({ title, hint = "Try another filter. Clearing the search also helps." }: { title: string; hint?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border/60 p-12 text-center space-y-2">
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs text-muted-foreground">{hint}</p>
    </div>
  )
}
