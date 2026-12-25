"use client"

import { useState, useSyncExternalStore } from "react"
import { isOptedOut, setOptOut, watchOptOut } from "@/lib/analytics-choice"

export default function AnalyticsChoice() {
  const out = useSyncExternalStore(watchOptOut, isOptedOut, () => false)
  const [said, setSaid] = useState("")
  return (
    <div id="analytics-choice" className="mt-4 scroll-mt-24 rounded-lg border border-border px-4 py-3">
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base font-medium text-foreground">
        <input
          type="checkbox"
          className="h-5 w-5 shrink-0"
          checked={out}
          onChange={(e) => {
            const next = e.target.checked
            const kept = setOptOut(next)
            setSaid(!kept ? "This browser does not let the site remember a choice. Nothing changed." : next ? "Saved. Google Analytics is off in this browser and its cookies are gone." : "Saved. Google Analytics is on in this browser.")
          }}
        />
        Do not count my visits with Google Analytics
      </label>
      <p role="status" className="text-base">{said}</p>
      <noscript>
        <p className="text-base">JavaScript is off in your browser. Google Analytics does not run without it.</p>
      </noscript>
    </div>
  )
}
