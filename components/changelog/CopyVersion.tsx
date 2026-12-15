"use client"

import { useEffect, useState } from "react"
import { Check, Copy } from "lucide-react"

export function CopyVersion({ version }: { version: string }) {
  const [state, setState] = useState("Copy link")
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.origin + "/changelog/" + version)
      setState("Copied")
    } catch {
      setState("Copy the version link manually")
    }
  }
  useEffect(() => {
    if (state === "Copy link") return
    const timeout = setTimeout(() => setState("Copy link"), 3000)
    return () => clearTimeout(timeout)
  }, [state])
  const Icon = state === "Copied" ? Check : Copy
  return (
    <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline [@media(scripting:none)]:hidden" aria-label={state + " for " + version}>
      <Icon aria-hidden="true" className="size-4" /><span aria-live="polite">{state}</span>
    </button>
  )
}
