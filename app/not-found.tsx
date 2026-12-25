"use client"

import { useEffect, useRef, useState } from "react"
import Link from "@/components/shared/IntentLink"
import { useRouter } from "next/navigation"
import ConstellationMark from "@/components/shared/marks/ConstellationMark"

const BOOT_LINES = [
  { text: "isaacadjei-lab v2.0.0", delay: 0 },
  { text: "resolving path...", delay: 60 },
  { text: "error: 404: page not found", delay: 150, error: true },
  { text: "", delay: 210 },
  { text: "$ ls /pages", delay: 270, cmd: true },
  {
    text: "about  blog  changelog  contact  experience  lab  links  newsletter  now  projects  skills  uses",
    delay: 390,
    muted: true,
  },
  { text: "", delay: 430 },
  { text: "# click a shortcut below or type a command (try 'help')", delay: 490, tip: true },
  { text: "# go <page>  •  help  •  ls  •  whoami  •  clear", delay: 560, tip: true },
]

const PAGES = [
  { label: "home", href: "/" },
  { label: "blog", href: "/blog" },
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "skills", href: "/skills" },
  { label: "about", href: "/about" },
  { label: "contact", href: "/contact" },
  { label: "lab", href: "/lab" },
  { label: "changelog", href: "/changelog" },
  { label: "newsletter", href: "/newsletter" },
  { label: "now", href: "/now" },
  { label: "uses", href: "/uses" },
  { label: "links", href: "/links" },
]

type HistoryLine = { text: string; error?: boolean; muted?: boolean; cmd?: boolean; tip?: boolean }

export default function NotFound() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const [booted, setBooted] = useState(0)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<HistoryLine[]>([])
  const reduceRef = useRef(false)

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timers = reduceRef.current
      ? [setTimeout(() => setBooted(BOOT_LINES.length), 0)]
      : BOOT_LINES.map((line, i) => setTimeout(() => setBooted(i + 1), line.delay))
    return () => timers.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reduceRef.current ? "auto" : "smooth", block: "nearest" })
  }, [history, booted])

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    const echo: HistoryLine = { text: raw.trim(), cmd: true }

    const page = PAGES.find(
      (p) =>
        cmd === `go ${p.label}` ||
        cmd === p.label ||
        cmd === p.href ||
        cmd === p.href.replace("/", "")
    )

    if (page) {
      setHistory((h) => [...h, echo, { text: `navigating to ${page.href}...`, muted: true }])
      setTimeout(() => router.push(page.href), 350)
      return
    }

    if (cmd === "help") {
      setHistory((h) => [
        ...h,
        echo,
        { text: "available commands:", tip: true },
        { text: "  go <page>   navigate to a page  (e.g. go blog, go projects)", muted: true },
        { text: "  ls          list all available pages", muted: true },
        { text: "  whoami      find out who you are", muted: true },
        { text: "  clear       clear terminal history", muted: true },
        { text: "", muted: true },
        { text: "shortcut links above are also clickable: just click 'go home', 'go blog', etc.", tip: true },
      ])
      return
    }

    if (cmd === "ls" || cmd === "ls /pages" || cmd === "ls pages") {
      setHistory((h) => [
        ...h,
        echo,
        {
          text: "about  blog  changelog  contact  experience  lab  links  newsletter  now  projects  skills  uses",
          muted: true,
        },
      ])
      return
    }

    if (cmd === "whoami") {
      setHistory((h) => [...h, echo, { text: "visitor", muted: true }])
      return
    }

    if (cmd === "clear") {
      setHistory([])
      return
    }

    setHistory((h) => [
      ...h,
      echo,
      { text: `command not found: ${cmd}`, error: true },
      { text: "try 'help' to see available commands or click one of the shortcuts above", tip: true },
    ])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    runCommand(input)
    setInput("")
  }

  const ready = booted >= BOOT_LINES.length

  const lineClass = (line: { error?: boolean; muted?: boolean; cmd?: boolean; tip?: boolean; text: string }, i: number) => {
    if (line.error) return "text-red-400"
    if (line.text === "") return "h-3"
    if (line.cmd) return "text-emerald-400"
    if (line.tip) return "text-amber-400/80"
    if (line.muted) return "text-zinc-400 pl-4"
    if (i < 2) return "text-zinc-400"
    return "text-zinc-300"
  }

  return (
    <div className="container max-w-2xl py-32">
      <title>Page not found | Isaac Adjei</title>
      <div className="flex justify-center mb-8">
        <ConstellationMark size={64} className="text-zinc-300" />
      </div>
      <div
        className="rounded-lg border border-border/60 bg-zinc-950 dark:bg-zinc-950 overflow-hidden font-mono cursor-text"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center gap-1.5 px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 select-none">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-auto text-xs text-zinc-400">isaacadjei@portfolio: not-found</span>
        </div>

        <div className="px-6 pt-6 pb-2 space-y-1 text-sm max-xs:px-4">
          {BOOT_LINES.slice(0, booted).map((line, i) => (
            <p key={i} className={lineClass(line, i)}>
              {line.cmd ? (
                <>
                  <span className="text-emerald-400 mr-2">$</span>
                  {line.text}
                </>
              ) : (
                line.text
              )}
            </p>
          ))}

          {ready && (
            <div className="pt-3 pb-1 space-y-0.5 max-sm:space-y-0">
              {PAGES.slice(0, 8).map((page) => (
                <div key={page.href} className="flex items-center gap-2">
                  <span className="text-emerald-400 select-none">$</span>
                  <button
                    type="button"
                    onClick={() => router.push(page.href)}
                    className="text-cyan-400 hover:text-cyan-200 hover:underline transition-colors font-mono whitespace-nowrap max-sm:min-h-11 max-sm:min-w-11 pointer-coarse:min-h-11 pointer-coarse:min-w-11 text-left"
                  >
                    go {page.label}
                  </button>
                  <span className="text-zinc-400 text-xs">{page.href}</span>
                </div>
              ))}
            </div>
          )}

          {history.map((line, i) => (
            <p
              key={`h-${i}`}
              className={lineClass(line, i)}
            >
              {line.cmd ? (
                <>
                  <span className="text-emerald-400 mr-2">$</span>
                  {line.text}
                </>
              ) : (
                line.text
              )}
            </p>
          ))}

          {ready && (
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2 pb-4">
              <span className="text-emerald-400 select-none">$</span>
              <input
                ref={inputRef}
                autoFocus
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm text-zinc-100 placeholder:text-zinc-400 outline-hidden caret-amber-400 max-sm:min-h-11 max-sm:text-base"
                placeholder="go blog, ls or help"
                aria-label="Type a command"
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
              />
              <span className="text-zinc-400 text-xs select-none shrink-0 max-sm:hidden">press enter ↵</span>
            </form>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-muted-foreground space-y-1 max-sm:space-y-5.5">
        <p>
          Lost?{" "}
          <Link href="/" className="body-link tap">
            Go home
          </Link>
        </p>
        <p>
          If this page should exist,{" "}
          <Link href="/contact" className="body-link tap">
            let me know
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
