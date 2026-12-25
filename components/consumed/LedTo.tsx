import Link from "@/components/shared/IntentLink"
import { ArrowRight } from "lucide-react"
import type { LedToLink } from "@/data/consumed/types"
import { cn } from "@/lib/utils"

export function LedTo({ links, className, size = "sm" }: { links?: LedToLink[]; className?: string; size?: "sm" | "base" }) {
  if (!links || links.length === 0) return null
  return (
    <p className={cn("flex flex-wrap items-center gap-x-1.5 gap-y-1 text-muted-foreground", size === "sm" ? "text-xs" : "text-sm", className)}>
      <ArrowRight className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
      <span className="font-medium text-foreground/80">Led to:</span>
      {links.map((l, i) => (
        <span key={l.href} className="relative z-1">
          <Link href={l.href} className="body-link">
            {l.label}
          </Link>
          {i < links.length - 1 && <span aria-hidden="true">,</span>}
        </span>
      ))}
    </p>
  )
}
