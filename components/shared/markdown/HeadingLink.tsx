import type { ReactNode } from "react"

export default function HeadingLink({ id, children }: { id?: string; children: ReactNode }) {
  if (!id) return <>{children}</>
  return (
    <a
      href={`#${id}`}
      className="group rounded-sm text-inherit no-underline decoration-2 underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
      <span aria-hidden="true" className="ml-2 font-normal text-muted-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">#</span>
    </a>
  )
}
