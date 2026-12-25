"use client"
import { Fragment, useState } from "react"
import { Check, Copy } from "lucide-react"

export default function CommandLine({ label, command, prompt = true }: { label: string; command: string; prompt?: boolean }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-wrap items-stretch overflow-hidden rounded-lg border border-border bg-muted/40 sm:flex-nowrap">
      <span className="flex min-w-0 flex-1 items-center px-3 text-xs font-medium text-muted-foreground sm:w-28 sm:flex-none sm:border-r sm:border-border">
        {label}
      </span>
      <code tabIndex={0} className="order-last basis-full px-3 pb-3 font-mono text-sm wrap-break-word sm:order-none sm:min-w-0 sm:flex-1 sm:basis-auto sm:self-center sm:overflow-x-auto sm:whitespace-nowrap sm:py-2.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
        {prompt && <span aria-hidden className="mr-2 select-none text-muted-foreground">$</span>}
        {command.split(" ").map((word, i) => (
          <Fragment key={i}>{i > 0 && " "}<span className="inline-block max-w-full text-foreground">{word}</span></Fragment>
        ))}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? `Copied: ${command}` : `Copy the ${label} command: ${command}`}
        className="flex min-h-11 min-w-11 shrink-0 items-center justify-center border-border text-muted-foreground transition-colors hover:bg-muted sm:border-l hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
      >
        {copied ? <Check className="h-4 w-4 text-foreground" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      </button>
      <span className="sr-only" role="status" aria-live="polite">{copied ? "Copied" : ""}</span>
    </div>
  )
}
