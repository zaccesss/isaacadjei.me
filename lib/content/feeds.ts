import type { BlogPost } from "@/data/blog"
import type { ChangeEntry } from "@/data/changelog/releases"
import { liveReleases, publishedGroups } from "@/lib/content/archive"
import { SITE_URL } from "@/lib/constants"
import { postTypeLabel } from "@/data/blog/meta"
import type { NotePost } from "@/data/notes"
import type { TILEntry } from "@/data/til"
import type { NewsletterIssue } from "@/lib/newsletter/newsletter"
import { escapeXml, type RssChannel, type RssItem } from "@/lib/content/rss"
import { mediaEmailSrc } from "@/lib/content/media"
import { replaceLinks, stripCode, stripLinks } from "@/lib/content/markdown-links"

export interface FeedInfo {
  id: "blog" | "til" | "notes" | "newsletter" | "changelog" | "all"
  title: string
  description: string
  href: string
}

export const changelogChannel: RssChannel = {
  title: "Isaac Adjei: Changelog",
  path: "/changelog",
  feedPath: "/changelog/feed.xml",
  description: "New features and fixes on this site, with a link to the full notes for each version.",
  sectionLabel: "Browse the changelog",
  noun: "releases",
}

export const FEEDS: FeedInfo[] = [
  { id: "all", title: "All writing", description: "Blog posts, newsletter issues, TILs and notes in one feed.", href: "/feed.xml" },
  { id: "blog", title: "Blog", description: "New writing: tutorials, project write-ups and essays.", href: "/blog/feed.xml" },
  { id: "newsletter", title: "Newsletter", description: "Every newsletter issue, as it goes out.", href: "/newsletter/feed.xml" },
  { id: "til", title: "TIL", description: "Short things I learned while building and studying.", href: "/til/feed.xml" },
  { id: "notes", title: "Notes", description: "Dated notes from my public notebook.", href: "/notes/feed.xml" },
  { id: "changelog", title: "Changelog", description: "New features and fixes on isaacadjei.me.", href: changelogChannel.feedPath },
]

export function feedAlternates(...ids: FeedInfo["id"][]) {
  return {
    "application/atom+xml": FEEDS.filter((f) => ids.includes(f.id)).map((f) => ({
      url: f.href,
      title: `Isaac Adjei: ${f.title}`,
    })),
  }
}

export const blogChannel: RssChannel = {
  title: "Isaac Adjei: Blog",
  path: "/blog",
  feedPath: "/blog/feed.xml",
  description: "Engineering and tech write-ups, project breakdowns, explainers and journal entries.",
  sectionLabel: "Browse the blog",
  noun: "posts",
}

export const tilChannel: RssChannel = {
  title: "Isaac Adjei: TIL",
  path: "/til",
  feedPath: "/til/feed.xml",
  description: "Short notes on things I discover while coding, building and learning.",
  sectionLabel: "Browse TIL",
  noun: "entries",
}

export const newsletterChannel: RssChannel = {
  title: "Isaac Adjei: Newsletter",
  path: "/newsletter",
  feedPath: "/newsletter/feed.xml",
  description: "Every Letter, Midweek and Outside issue as it goes out.",
  sectionLabel: "Browse the newsletter",
  noun: "issues",
}

export const notesChannel: RssChannel = {
  title: "Isaac Adjei: Notes",
  path: "/notes",
  feedPath: "/notes/feed.xml",
  description: "A public notebook of what I am building, thinking about and planning.",
  sectionLabel: "Browse the notes",
  noun: "notes",
}

export const allChannel: RssChannel = {
  title: "Isaac Adjei: All writing",
  path: "/feeds",
  feedPath: "/feed.xml",
  description: "Every blog post, TIL, note and newsletter issue I publish, in one feed.",
  sectionLabel: "Every feed",
  noun: "posts, TILs, notes and issues",
}

export const postTypeName = postTypeLabel

export function changelogItems(releases: ChangeEntry[], today?: string): RssItem[] {
  return liveReleases(releases, today).flatMap((release) => {
    const groups = publishedGroups(release)
    if (!groups.length) return []

    const label = release.label === "Behind the scenes" ? undefined : release.label
    return [{
      title: label ? `${release.version} (${label})` : release.version,
      id: `${SITE_URL.replace(/\/$/, "")}/changelog/${release.version}`,
      url: `/changelog/${release.version}`,
      groups,
      section: "Changelog",
      date: release.date,
      description: groups[0].lines[0],
      tags: groups.map((group) => group.label),
      get contentHtml() { return groups.map(({ label, lines }) =>
        `<h2>${label}</h2><ul>${lines.map((line) => `<li>${escapeXml(line)}</li>`).join("")}</ul>`
      ).join("") },
    }]
  })
}

function stripMarkdown(text: string) {
  return stripCode(stripLinks(text))
}

export function blogItems(posts: BlogPost[]): RssItem[] {
  return posts.map((p) => ({
    title: p.title,
    url: `/blog/${p.slug}`,
    date: p.date,
    description: p.description,
    tags: p.tags,
    section: "Blog",
    sublabel: postTypeName(p.type),
    image: p.cover_image ? (mediaEmailSrc(p.cover_image) ?? p.cover_image) : undefined,
    imageAlt: p.cover_image ? p.cover_alt : undefined,
    discussion: "comments",
  }))
}

function tilContentHtml(body: string) {
  const linked = replaceLinks(escapeXml(body), (words, href) => `<a href="${href}">${words}</a>`, true)
  return `<p>${linked.replace(/`([^`\n]+)`/g, "<code>$1</code>")}</p>`
}

export function tilItems(entries: TILEntry[]): RssItem[] {
  return entries.map((e) => ({
    title: e.title,
    url: `/til/${e.id}`,
    date: e.date,
    description: stripMarkdown(e.body),
    tags: e.tags,
    section: "TIL",
    sublabel: e.category,
    contentHtml: tilContentHtml(e.body),
    source: e.source,
    discussion: "reply",
  }))
}

export function noteItems(posts: NotePost[]): RssItem[] {
  return posts.map((p) => ({
    title: p.title,
    url: `/notes/${p.slug}`,
    date: p.date,
    description: p.description,
    tags: p.tags,
    section: "Notes",
    discussion: "comments",
  }))
}

export function newsletterItems(issues: NewsletterIssue[]): RssItem[] {
  return issues.map((i) => ({
    id: i.webUrl,
    title: i.title,
    url: i.href,
    date: i.publishDate,
    description: i.subtitle ?? "",
    section: "Newsletter",
    sublabel: i.label,
    image: i.thumbnailUrl ?? undefined,
    discussion: "comments",
  }))
}
