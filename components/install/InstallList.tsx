"use client"
import Link from "@/components/shared/IntentLink"
import { ArrowUpRight } from "lucide-react"
import { FaGithub } from "react-icons/fa6"
import CommandLine from "@/components/install/CommandLine"
import ListControls, { type FilterGroup } from "@/components/shared/lists/ListControls"
import { countedOptions, useListQuery } from "@/components/shared/lists/useListQuery"
import type { InstallTool } from "@/data/install"

export type ToolRelease = { tag: string; url: string; dateText: string } | null

function Tool({ tool, release }: { tool: InstallTool; release: ToolRelease }) {
  const commands = tool.channels.filter((c) => c.command)
  const listings = tool.channels.filter((c) => c.url)
  return (
    <section id={tool.id} aria-labelledby={`${tool.id}-title`} className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id={`${tool.id}-title`} className="text-2xl font-semibold tracking-tight">{tool.name}</h2>
          {release && (
            <a href={release.url} target="_blank" rel="noopener noreferrer" className="tap text-sm text-muted-foreground hover:text-foreground underline-offset-2 hover:underline">
              <span className="font-mono text-foreground">{release.tag}</span> · {release.dateText}
              <span className="sr-only"> (release notes open in a new tab)</span>
            </a>
          )}
        </div>
        <p className="text-muted-foreground leading-relaxed">{tool.summary}</p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <a href={`https://github.com/${tool.repo}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-foreground underline-offset-2 hover:underline">
            <FaGithub className="h-4 w-4" aria-hidden />
            {tool.repo}<span className="sr-only"> on GitHub (opens in a new tab)</span>
          </a>
          <Link href={tool.project} className="inline-flex min-h-11 items-center text-primary underline-offset-2 hover:underline">
            About {tool.name}
          </Link>
        </p>
      </div>

      {commands.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">From the command line</h3>
          <div className="space-y-2">
            {commands.map((c) => (
              <CommandLine key={c.name} label={c.short ?? c.name} command={c.command!} prompt={c.shell !== false} />
            ))}
          </div>
        </div>
      )}

      {listings.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">From a store or listing</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {listings.map((c) => (
              <li key={c.name}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 h-full items-start justify-between gap-3 rounded-lg border border-border px-4 py-3 transition-colors hover:border-foreground/40 hover:bg-muted/40"
                >
                  <span className="space-y-0.5">
                    <span className="block text-sm font-medium text-foreground">{c.name}</span>
                    {c.note && <span className="block text-xs text-muted-foreground">{c.note}</span>}
                  </span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default function InstallList({ tools, releases }: { tools: InstallTool[]; releases: ToolRelease[] }) {
  const query = useListQuery("default")
  const ways = query.getAll("from")
  const terms = query.search.toLowerCase().trim().split(/\s+/).filter(Boolean)

  const shown = tools.flatMap((t, i) => {
    const channels = ways.length === 0 ? t.channels : t.channels.filter((c) => ways.includes(c.name))
    if (channels.length === 0) return []
    const words = `${t.name} ${t.summary} ${t.repo} ${channels.map((c) => `${c.name} ${c.short ?? ""} ${c.command ?? ""} ${c.note ?? ""}`).join(" ")}`.toLowerCase()
    if (!terms.every((term) => words.includes(term))) return []
    return [{ tool: { ...t, channels }, release: releases[i] }]
  })

  const groups: FilterGroup[] = [
    { key: "from", label: "Install from", kind: "multi", options: countedOptions(tools.flatMap((t) => t.channels.map((c) => c.name))) },
  ]

  return (
    <div className="space-y-8">
      <ListControls
        query={query}
        groups={groups}
        sortOptions={["default"]}
        searchLabel="Search tools"
        searchPlaceholder="Search tools, commands or stores…"
        resultCount={shown.length}
        itemLabel={{ one: "tool", many: "tools" }}
      />
      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">No tools match. Try a shorter search or clear the filter.</p>
      ) : (
        <div className="space-y-6">
          {shown.map(({ tool, release }) => <Tool key={tool.id} tool={tool} release={release} />)}
        </div>
      )}
    </div>
  )
}
