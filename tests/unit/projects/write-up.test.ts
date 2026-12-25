import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import ProjectCard from "@/components/projects/ProjectCard"
import ProjectDetail from "@/components/projects/ProjectDetail"
import { projects } from "@/data/projects"
import { ratioLabel } from "@/lib/content/contrast"

const page = (id: string) => renderToStaticMarkup(createElement(ProjectDetail, { project: projects.find((p) => p.id === id)! }))
const pages = new Map(projects.map((p) => [p.id, page(p.id)]))
const text = (html: string) => html.split(/<[^>]*>/).join("").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(name) ? [path] : []
  })
}

describe("the write-up of a project", () => {
  it("puts something under every heading", () => {
    for (const p of projects) {
      const blocks = p.sections ?? []
      blocks.forEach((b, i) => {
        if (b.type === "h2") expect(blocks[i + 1]?.type ?? "nothing", `${p.id}: ${b.text}`).not.toMatch(/^(h2|nothing)$/)
      })
    }
  })

  it("makes a part of every main heading, in the order they were written", () => {
    for (const p of projects) {
      const written = (p.sections ?? []).flatMap((b) => (b.type === "h2" ? [b.text] : []))
      const shown = [...pages.get(p.id)!.matchAll(/<h2 id="[^"]+"[^>]*>(.*?)<\/h2>/g)].map((m) => text(m[1]).replace(/#$/, ""))
      expect(written.length, p.id).toBeGreaterThan(1)
      expect(shown.filter((h) => written.includes(h)), p.id).toEqual(written)
      expect(shown.slice(0, 2), p.id).toEqual(["Overview", "Key highlights"])
    }
  })

  it("lists every part in the contents, in page order, with an address that exists", () => {
    for (const [id, html] of pages) {
      const list = html.slice(html.indexOf('<nav'), html.indexOf("</nav>"))
      const entries = [...list.matchAll(/<a href="#([^"]+)"/g)].map((m) => m[1])
      const parts = [...html.matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1])
      expect(entries.filter((e) => parts.includes(e)), id).toEqual(parts)
      for (const e of entries) expect(html, `${id}: ${e}`).toContain(` id="${e}"`)
    }
  })

  it("folds nothing away", () => {
    for (const p of projects) {
      const html = pages.get(p.id)!
      const page = text(html)
      expect(html.match(/ hidden=""/g) ?? [], p.id).toHaveLength(1)
      expect(html, p.id).not.toMatch(/<details|aria-expanded="false"[^>]*aria-controls="[^"]*-section"/)
      for (const h of p.highlights) expect(page, p.id).toContain(h.split(/[[*`]/)[0])
      for (const b of p.sections ?? []) if (b.type === "p") expect(page, `${p.id}: ${b.text.slice(0, 40)}`).toContain(b.text.split(/[[*`]/)[0])
    }
  })

  it("shows the whole gallery", () => {
    for (const p of projects) {
      const html = pages.get(p.id)!
      const gallery = html.slice(html.indexOf('id="gallery"'))
      expect(gallery.slice(0, gallery.indexOf("</section>")).match(/<img /g) ?? [], p.id).toHaveLength(p.images.length)
    }
  })

  it("sends every clip with a player that works by itself", () => {
    let seen = 0
    for (const [id, html] of pages) {
      for (const [tag] of html.matchAll(/<video [^>]*>/g)) {
        expect(tag, id).toContain('controls=""')
        expect(tag, id).toMatch(/aria-label="[^"]{10,}"/)
        expect(tag, id).not.toMatch(/autoplay|loop/i)
        seen += 1
      }
      expect(html, id).not.toContain('aria-label="Play: ')
    }
    expect(seen).toBeGreaterThan(20)
  })

  it("shows a colour pair in its own colours with the ratio worked out", () => {
    const pairs = projects.flatMap((p) => (p.sections ?? []).flatMap((b) => (b.type === "swatches" ? b.items.map((s) => ({ id: p.id, ...s })) : [])))
    expect(pairs.length).toBeGreaterThan(0)
    for (const s of pairs) {
      expect(pages.get(s.id), s.name).toContain(`color:${s.text};background-color:${s.background}`)
      expect(text(pages.get(s.id)!), s.name).toContain(`${s.name}${ratioLabel(s.text, s.background)}${s.text} ${s.background}`)
    }
  })

  it("never gives two parts of a page the same address", () => {
    for (const [id, html] of pages) {
      const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
      expect(ids.filter((x, i) => ids.indexOf(x) !== i), id).toEqual([])
    }
  })

  it("still has every part that another page links to", () => {
    const links = ["app", "components", "data", "lib"].flatMap(files).flatMap((f) => [...readFileSync(f, "utf8").matchAll(/\/projects\/([a-z0-9-]+)#([a-z0-9-]+)/g)].map((m) => ({ f, id: m[1], part: m[2] })))
    expect(links.length).toBeGreaterThan(0)
    const boards = new Set(projects.flatMap((p) => (p.sections ?? []).flatMap((b) => (b.type === "models" ? b.models.map((m) => `${p.id}#${m.id}`) : []))))
    for (const { f, id, part } of links) {
      const found = boards.has(`${id}#${part}`) || (pages.get(id) ?? "").includes(` id="${part}"`)
      expect(found, `${f} links to /projects/${id}#${part}`).toBe(true)
    }
  })
})

describe("the head of a project page", () => {
  const head = (html: string) => html.slice(html.indexOf("<header"), html.indexOf("</header>"))

  it("has three links at most and one filled button", () => {
    let seen = 0
    for (const p of projects) {
      const links = [...head(pages.get(p.id)!).matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*class="([^"]*)"|<a [^>]*class="([^"]*)"[^>]*href="(https?:[^"]+)"/g)]
      expect(links.length, p.id).toBeLessThanOrEqual(3)
      expect(links.filter((m) => /\bbg-primary\b/.test(m[2] ?? m[3])).length, p.id).toBeLessThanOrEqual(1)
      seen += links.length
    }
    expect(seen).toBeGreaterThan(projects.length)
  })

  it("does not repeat a button's address in the list of links", () => {
    const bare = (u: string) => u.replace(/\/+$/, "").replace("://www.", "://")
    let seen = 0
    for (const p of projects) {
      const html = pages.get(p.id)!
      const at = html.search(/<h2 id="links(-section)?"/)
      if (at < 0) continue
      const listed = [...html.slice(at, html.indexOf("</section>", at)).matchAll(/ href="([^"#][^"]*)"/g)].map((m) => bare(m[1]))
      expect(listed.length, p.id).toBeGreaterThan(0)
      for (const u of [p.demo, p.website, p.github].filter((x): x is string => !!x)) expect(listed, p.id).not.toContain(bare(u))
      seen += 1
    }
    expect(seen).toBeGreaterThan(5)
  })

  it("names every tool once, before the write-up", () => {
    for (const p of projects) {
      const html = pages.get(p.id)!
      const at = html.indexOf(">Built with<")
      expect(html.split(">Built with<"), p.id).toHaveLength(2)
      expect(at, p.id).toBeGreaterThan(html.indexOf("</header>"))
      expect(at, p.id).toBeLessThan(html.indexOf('<h2 id="overview'))
      expect(text(html.slice(at, html.indexOf("</dd>", at))), p.id).toContain(p.technologies.join(", "))
    }
  })

  it("puts the word on the share button when it stands alone", () => {
    for (const p of projects) {
      const alone = !p.demo && !p.website && !p.github
      expect(head(pages.get(p.id)!), p.id).toContain(alone ? ">Share</span></button>" : 'aria-label="Share this page"')
    }
  })
})

describe("the card of a project", () => {
  it("is one link, with the picture kept quiet for a screen reader", () => {
    for (const project of projects) {
      const html = renderToStaticMarkup(createElement(ProjectCard, { project }))
      expect(html.match(/<a /g), project.id).toHaveLength(1)
      expect(html).toContain(`href="/projects/${project.id}"`)
      for (const [, alt] of html.matchAll(/<img [^>]*alt="([^"]*)"/g)) expect(alt).toBe("")
      expect(html).not.toMatch(/<button/)
    }
  })
})

describe("what a project page sends to the browser", () => {
  it("leaves the write-ups of the other projects behind", () => {
    const runsInBrowser = (f: string) => f.endsWith("ProjectCard.tsx") || /^(\s|\/\/[^\n]*\n)*"use client"/.test(readFileSync(f, "utf8"))
    const parts = ["app", "components"].flatMap(files).filter(runsInBrowser)
    expect(parts.length).toBeGreaterThan(100)
    for (const f of parts) expect(readFileSync(f, "utf8"), f).not.toMatch(/import (?!type\b)[^"]*from "@\/data\/projects"/)
  })

  it("fetches the studio, the boards, the charts and the simulations only where they are shown", () => {
    expect(readFileSync("components/projects/ProjectDetail.tsx", "utf8")).not.toMatch(/\bdynamic\(/)
    const lazy = readFileSync("components/projects/LazyParts.tsx", "utf8")
    expect(lazy.startsWith('"use client"')).toBe(true)
    expect(lazy.match(/= dynamic\(\(\) => import\(/g)).toHaveLength(5)
  })
})
