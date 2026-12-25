import { isDeepIcon, isDeepTwin, stillIcon } from "@/lib/ui/brand-icons"
import { cn } from "@/lib/utils"

export function BrandIcon({ src, size, className }: { src: string; size: number; className?: string }) {
  const still = stillIcon(src)
  const icon = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      className={cn(
        "shrink-0 object-contain",
        isDeepIcon(src) && "dark:invert dark:hue-rotate-180",
        isDeepTwin(still) && "motion-reduce:dark:invert motion-reduce:dark:hue-rotate-180",
        className,
      )}
    />
  )
  if (!still) return icon
  return (
    <picture className="contents">
      <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
      {icon}
    </picture>
  )
}
