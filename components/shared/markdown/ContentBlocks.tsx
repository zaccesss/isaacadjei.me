import Image from "@/components/shared/media/MediaImage"
import { mediaSrc } from "@/lib/content/media"
import type { ContentBlock } from "@/data/blog"
import CodeBlock from "@/components/shared/markdown/CodeBlock"
import Callout from "@/components/shared/markdown/Callout"
import HeadingLink from "@/components/shared/markdown/HeadingLink"
import { Diagram } from "@/components/analytics/Diagram"
import { blockLook, shortColumns } from "@/lib/content/table-columns"
import { CODE_SPAN, readCode, readLink, splitLinks } from "@/lib/content/markdown-links"
import { cn } from "@/lib/utils"

const INLINE_CODE = "rounded border border-border bg-muted/60 px-1 py-0.5 font-mono text-[0.9em]"

const LONE_LINK = "max-sm:[&_a]:tap"

function renderCode(text: string): React.ReactNode {
  const parts = text.split(new RegExp(`(${CODE_SPAN})`, "g"))
  if (parts.length === 1) return text
  return parts.map((part, i) => {
    const code = readCode(part)
    return code === null ? part : <code key={i} className={INLINE_CODE}>{code}</code>
  })
}

export function renderInline(text: string): React.ReactNode {
  const parts = splitLinks(text, CODE_SPAN)
  if (parts.length === 1) return text
  return parts.map((part, i) => {
    const link = readLink(part)
    if (link) {
      const isExternal = link.href.startsWith("http")
      return (
        <a
          key={i}
          href={link.href}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="body-link"
        >
          {renderCode(link.text)}
        </a>
      )
    }
    const code = readCode(part)
    return code === null ? part : <code key={i} className={INLINE_CODE}>{code}</code>
  })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
}

export function buildHeadingIds(content: readonly { type: string; text?: string }[]): Map<number, string> {
  const counts = new Map<string, number>()
  const ids = new Map<number, string>()
  content.forEach((block, i) => {
    if (block.type !== "h2" && block.type !== "h3") return
    const base = slugify(block.text ?? "")
    const count = counts.get(base) ?? 0
    ids.set(i, count === 0 ? base : `${base}-${count}`)
    counts.set(base, count + 1)
  })
  return ids
}

export function renderBlock(
  block: ContentBlock,
  i: number,
  headingIds?: Map<number, string>,
  prevBlock?: ContentBlock,
  highlighted?: Record<number, string>,
): React.ReactNode {
  const afterAcknowledgements = prevBlock?.type === "h2" && prevBlock?.text === "Acknowledgements"
  switch (block.type) {
    case "p":
      return (
        <p key={i} className={`text-lg leading-[1.7] ${afterAcknowledgements ? "text-primary/90" : "text-foreground/90"}`}>
          {renderInline(block.text)}
        </p>
      )
    case "h2":
      return (
        <h2
          key={i}
          id={headingIds?.get(i)}
          className={`text-[1.625rem] leading-tight font-semibold tracking-tight mt-12 mb-3 scroll-mt-24 ${
            block.text === "Acknowledgements" ? "text-primary" : ""
          }`}
        >
          <HeadingLink id={headingIds?.get(i)}>{block.text}</HeadingLink>
        </h2>
      )
    case "h3":
      return (
        <h3 key={i} id={headingIds?.get(i)} className="text-xl font-semibold tracking-tight mt-8 mb-2 scroll-mt-24">
          <HeadingLink id={headingIds?.get(i)}>{block.text}</HeadingLink>
        </h3>
      )
    case "ul":
      return (
        <ul key={i} className="space-y-2 list-none pl-0">
          {block.items.map((item, j) => (
            <li key={j} className={cn("flex gap-3 text-lg leading-[1.7] text-foreground/90", readLink(item) && [LONE_LINK, "max-sm:not-last:mb-3.5"])}>
              <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
              <span className="min-w-0">{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      )
    case "ol":
      return (
        <ol key={i} className="space-y-2 list-none pl-0">
          {block.items.map((item, j) => (
            <li key={j} className="flex gap-3 text-lg leading-[1.7] text-foreground/90">
              <span className="w-6 shrink-0 text-right tabular-nums text-muted-foreground">
                {j + 1}.
              </span>
              <span className="min-w-0">{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      )
    case "code":
      return <CodeBlock key={i} lang={block.lang} text={block.text} html={highlighted?.[i]} />
    case "quote":
      return (
        <blockquote key={i} className="border-l-2 border-primary pl-5 py-1 space-y-1">
          <p className="text-base italic text-foreground/80">{block.text}</p>
          {block.source && (
            <p className="text-xs font-mono text-muted-foreground">- {block.source}</p>
          )}
        </blockquote>
      )
    case "ol-links":
      return (
        <ol key={i} className="space-y-2 list-none pl-0 max-sm:space-y-0">
          {block.items.map((item, j) => (
            <li key={j} className="flex gap-3 text-sm text-foreground/90 max-sm:*:py-2.75">
              <span className="shrink-0 font-mono text-sm text-primary">
                {String(j + 1).padStart(2, "0")}.
              </span>
              <span className="min-w-0">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="body-link max-sm:-my-2.75 max-sm:inline-block max-sm:py-2.75"
                  >
                    {item.text}
                  </a>
                ) : (
                  item.text
                )}
              </span>
            </li>
          ))}
        </ol>
      )
    case "image":
      return (
        <figure key={i} className="space-y-2 my-2">
          <Image
            src={block.src}
            alt={block.alt}
            width={900}
            height={500}
            sizes="(max-width: 768px) 100vw, 900px"
            className="rounded-lg border border-border/60 w-full h-auto"
          />
          {block.caption && (
            <figcaption className="text-xs text-center text-muted-foreground italic">
              {renderInline(block.caption)}
            </figcaption>
          )}
        </figure>
      )
    case "video":
      return (
        <figure key={i} className="space-y-2 my-4">
          <div className="relative aspect-video rounded-lg overflow-hidden border border-border/60">
            <iframe
              src={`https://www.youtube.com/embed/${block.youtubeId}`}
              title={block.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
          {block.description && (
            <figcaption className="text-xs text-center text-muted-foreground italic">
              {block.description}
            </figcaption>
          )}
        </figure>
      )
    case "spotify":
      return (
        <figure key={i} className="space-y-2 my-4">
          <iframe
            src={`https://open.spotify.com/embed/episode/${block.episodeId}`}
            title={block.title}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full h-[152px] rounded-xl"
          />
          {block.description && (
            <figcaption className="text-xs text-center text-muted-foreground italic">
              {block.description}
            </figcaption>
          )}
        </figure>
      )
    case "diagram":
      return (
        <figure key={i} className="space-y-2 my-4 rounded-lg border border-border/60 p-4">
          <Diagram code={block.code} label={block.caption} readable="phone" />
          {block.caption && (
            <figcaption className="text-sm text-center text-foreground/80">{block.caption}</figcaption>
          )}
        </figure>
      )
    case "table": {
      const short = shortColumns(block.headers, block.rows)
      return (
        <figure key={i} className="my-4 space-y-2">
          <div role="region" aria-label={block.caption || block.headers.join(", ")} tabIndex={0} className="overflow-x-auto rounded-lg border border-border/60 focus-visible:outline-2 focus-visible:outline-primary">
            <table data-blocks={blockLook(block.headers, block.rows)} className="w-full text-sm">
              <thead className="bg-muted/40">
                <tr>
                  {block.headers.map((h, j) => (
                    <th key={j} scope="col" data-short={short.has(j) || undefined} className="px-3 py-2 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} className="border-t border-border/40">
                    {row.map((cell, c) => (
                      <td key={c} data-head={block.headers[c]} data-short={short.has(c) || undefined} className={cn("px-3 py-2 align-top text-foreground/90", readLink(cell) && LONE_LINK)}>{renderInline(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="text-xs text-center text-muted-foreground italic">{block.caption}</figcaption>
          )}
        </figure>
      )
    }
    case "callout":
      return (
        <Callout key={i} kind={block.tone}>
          {renderInline(block.text)}
        </Callout>
      )
    case "clip":
      return (
        <figure key={i} className="space-y-2 my-4">
          <video controls playsInline preload="none" poster={mediaSrc(block.poster)} aria-label={block.alt} className="aspect-[auto_16/10] w-full rounded-lg border border-border/60">
            <source src={mediaSrc(block.src)} type="video/mp4" />
            {block.captions && <track kind="captions" src={block.captions} srcLang="en" label="English" default />}
          </video>
          {block.caption && (
            <figcaption className="text-xs text-center text-muted-foreground italic">{block.caption}</figcaption>
          )}
        </figure>
      )
    case "divider":
      return <hr key={i} className="border-border/40" />
    default:
      return null
  }
}

