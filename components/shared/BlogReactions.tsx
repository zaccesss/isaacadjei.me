"use client"

import { useEffect, useState } from "react"
import { SmilePlus } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const PINNED: { emoji: string; label: string }[] = [
  { emoji: "👍",  label: "Like"            },
  { emoji: "❤️",  label: "Love"            },
  { emoji: "🔥",  label: "Fire"            },
  { emoji: "💡",  label: "Insightful"      },
  { emoji: "🤯",  label: "Mind blown"      },
  { emoji: "🎉",  label: "Celebration"     },
  { emoji: "💯",  label: "100%"            },
  { emoji: "🎯",  label: "Spot on"         },
]

const ALL_REACTIONS: { emoji: string; label: string }[] = [
  ...PINNED,
  { emoji: "👎",  label: "Disagree"        },
  { emoji: "😄",  label: "Laugh"           },
  { emoji: "😕",  label: "Confused"        },
  { emoji: "😢",  label: "Touching"        },
  { emoji: "🚀",  label: "Impressive"      },
  { emoji: "👀",  label: "Watching"        },
  { emoji: "🙌",  label: "Well done"       },
  { emoji: "😮",  label: "Surprised"       },
  { emoji: "💪",  label: "Strong"          },
  { emoji: "🧠",  label: "Smart"           },
  { emoji: "✨",  label: "Magic"           },
  { emoji: "🌟",  label: "Outstanding"     },
  { emoji: "🙏",  label: "Grateful"        },
  { emoji: "😍",  label: "Amazing"         },
  { emoji: "🤝",  label: "Agreed"          },
  { emoji: "😎",  label: "Cool"            },
  { emoji: "🫶",  label: "Care"            },
  { emoji: "🥹",  label: "Heartwarming"    },
  { emoji: "🫠",  label: "Melting"         },
  { emoji: "🤌",  label: "Chef's kiss"     },
]

type Counts = Record<string, number>

function storageKey(slug: string) { return `reactions:${slug}` }

function getReacted(slug: string): Set<string> {
  try {
    const raw = localStorage.getItem(storageKey(slug))
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set()
  } catch { return new Set() }
}

function saveReacted(slug: string, reacted: Set<string>) {
  try { localStorage.setItem(storageKey(slug), JSON.stringify([...reacted])) } catch {}
}

export default function BlogReactions({ slug }: { slug: string }) {
  const [counts, setCounts] = useState<Counts>(
    Object.fromEntries(ALL_REACTIONS.map((r) => [r.emoji, 0]))
  )
  const [reacted, setReacted] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [pickerOpen, setPickerOpen] = useState(false)

  useEffect(() => {
    setTimeout(() => setReacted(getReacted(slug)), 0)
    const timeout = setTimeout(() => setLoading(false), 3000)
    fetch(`/api/blog-reactions?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((data: { presets?: Counts; custom?: Counts }) => {
        setCounts((prev) => ({
          ...prev,
          ...(data.presets ?? {}),
          ...(data.custom ?? {}),
        }))
        setLoading(false)
      })
      .catch(() => setLoading(false))
      .finally(() => clearTimeout(timeout))
  }, [slug])

  async function handleToggle(emoji: string) {
    const already = reacted.has(emoji)
    const delta = already ? -1 : 1

    setCounts((prev) => ({ ...prev, [emoji]: Math.max(0, (prev[emoji] ?? 0) + delta) }))
    setReacted((prev) => {
      const next = new Set(prev)
      already ? next.delete(emoji) : next.add(emoji)
      saveReacted(slug, next)
      return next
    })

    try {
      const res = await fetch("/api/blog-reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, type: emoji, action: already ? "unreact" : "react" }),
      })
      if (!res.ok) throw new Error(String(res.status))
    } catch {
      setCounts((prev) => ({ ...prev, [emoji]: Math.max(0, (prev[emoji] ?? 0) - delta) }))
      setReacted((prev) => {
        const next = new Set(prev)
        already ? next.add(emoji) : next.delete(emoji)
        saveReacted(slug, next)
        return next
      })
    }
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  const extraReactions = ALL_REACTIONS.filter((r) => !PINNED.some((p) => p.emoji === r.emoji))

  const unnamed = Object.keys(counts)
    .filter((emoji) => (counts[emoji] ?? 0) > 0 && !ALL_REACTIONS.some((r) => r.emoji === emoji))
    .map((emoji) => ({ emoji, label: `Reaction ${emoji}` }))

  const usedExtras = [...extraReactions.filter((r) => (counts[r.emoji] ?? 0) > 0 || reacted.has(r.emoji)), ...unnamed]

  const pickerReactions = extraReactions.filter((r) => !usedExtras.some((u) => u.emoji === r.emoji))

  return (
    <div className={`flex flex-col items-center gap-3 transition-opacity ${loading ? "opacity-0" : "opacity-100"}`}>
      {total > 0 && (
        <p className="text-xs text-muted-foreground tabular-nums">
          {total} reaction{total !== 1 ? "s" : ""}
        </p>
      )}

      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        {PINNED.map(({ emoji, label }) => {
          const count = counts[emoji] ?? 0
          const hasReacted = reacted.has(emoji)
          return (
            <ReactionButton
              key={emoji}
              emoji={emoji}
              label={label}
              count={count}
              hasReacted={hasReacted}
              faded={count === 0 && !hasReacted}
              onToggle={() => handleToggle(emoji)}
            />
          )
        })}

        {usedExtras.map(({ emoji, label }) => (
          <ReactionButton
            key={emoji}
            emoji={emoji}
            label={label}
            count={counts[emoji] ?? 0}
            hasReacted={reacted.has(emoji)}
            faded={false}
            onToggle={() => handleToggle(emoji)}
          />
        ))}

        {pickerReactions.length > 0 && (
        <Popover open={pickerOpen} onOpenChange={setPickerOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              title="Add reaction"
              aria-label="Add a reaction"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border/50 p-1.5 text-muted-foreground transition-colors hover:border-border hover:text-foreground hover:bg-muted/30 select-none cursor-pointer"
            >
              <SmilePlus className="h-4 w-4" aria-hidden="true" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-2" align="center" side="top" sideOffset={8} collisionPadding={8}>
            <p className="text-xs text-muted-foreground mb-2 px-1">Pick your reaction</p>
            <div className="grid grid-cols-5 sm:grid-cols-7 gap-0.5">
              {pickerReactions.map(({ emoji, label }) => (
                <button
                  key={emoji}
                  type="button"
                  title={label}
                  aria-label={label}
                  onClick={() => { handleToggle(emoji); setPickerOpen(false) }}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded p-1.5 text-lg transition-colors hover:bg-muted/60 cursor-pointer"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        )}
      </div>
    </div>
  )
}

function ReactionButton({
  emoji, label, count, hasReacted, faded, onToggle,
}: {
  emoji: string; label: string; count: number; hasReacted: boolean; faded: boolean; onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      title={label}
      aria-label={`${label}${count ? `, ${count}` : ""}${hasReacted ? ", reacted. Remove" : ""}`}
      aria-pressed={hasReacted}
      className={`
        inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md border px-2 py-1 text-sm
        transition-colors select-none cursor-pointer
        ${hasReacted
          ? "border-primary/50 bg-primary/10 text-primary"
          : faded
            ? "border-border/30 bg-transparent text-muted-foreground hover:border-border/50 hover:text-muted-foreground hover:bg-muted/20"
            : "border-border/50 bg-transparent text-muted-foreground hover:border-border hover:text-foreground hover:bg-muted/30"
        }
      `}
    >
      <span className="text-base leading-none" aria-hidden="true">{emoji}</span>
      {hasReacted && <span className="text-xs font-semibold" aria-hidden="true">✓</span>}
      {count > 0 && (
        <span className="text-xs font-mono tabular-nums">{count}</span>
      )}
    </button>
  )
}
