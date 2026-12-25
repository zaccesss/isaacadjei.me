import type { ContentBlock } from "@/data/blog"
import { posts } from "@/data/blog"
import { tilEntries } from "@/data/til"
import { notePosts } from "@/data/notes"
import { videos, podcasts, books, articles, resources, others, MONTH_NUMBER, type Month } from "@/data/consumed"
import { isLiveFromHour } from "@/lib/time/schedule"

export const ISSUE_LIVE_HOUR = 8

export interface NewsletterIssueFile {
  kind?: "letter" | "outside" | "midweek"
  number: number
  id: string
  slug: string
  title: string
  subtitle: string
  tags: string[]
  date: string
  intro: ContentBlock[]
  outro?: ContentBlock[]
  outside?: { title: string; blocks: ContentBlock[] }
  greeting?: string
  signOff?: string
  skip?: string[]
  skipWorth?: boolean
  skipMidweek?: boolean
  published: boolean
}

export const EMAIL_FROM_DATE = "2026-10-16"

export const GREETINGS = ["Hi,", "Hello,", "Hi there,", "Hello again,"]
export const SIGN_OFFS = ["Speak soon,", "Until next time,", "Thanks for reading,", "Talk soon,", "All the best,"]
export const SIGN_OFF_NAME = "Zac"

export const SIGNATURE = {
  name: "Isaac Adjei",
  pronouns: "he/him",
  lines: ["Electronic Engineering and Computer Science, Aston University", "Founder and lead developer, Zacess and more"],
  logo: "/brand/png/ia-email-256.png",
  emailLogo: "https://raw.githubusercontent.com/zaccesss/isaacadjei.me/main/public/brand/png/ia-email-256.png",
  links: [
    { label: "isaacadjei.me", href: "https://isaacadjei.me" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/isaacadjei" },
    { label: "GitHub", href: "https://github.com/zaccesss" },
    { label: "Links", href: "https://isaacadjei.me/links" },
  ],
  booking: {
    label: "Book a call with me",
    href: "https://isaacadjei.me/book",
    emailIcon: "https://raw.githubusercontent.com/zaccesss/isaacadjei.me/main/public/brand/png/booking-icon-40.png",
  },
}

const FIRST_WINDOW_START = "2026-05-01"

export type GatheredKind = "blog" | "til" | "note"

export interface GatheredItem {
  kind: GatheredKind
  key: string
  title: string
  description: string
  href: string
  date: string
  image?: string
}

export interface WorthItem {
  kind: string
  title: string
  by: string
  url: string
  date: string
}

export interface Issue extends NewsletterIssueFile {
  greeting: string
  signOff: string
  worth: WorthItem[]
  midweek: { label: string; title: string; subtitle: string; slug: string }[]
  emailed: boolean
  items: GatheredItem[]
}

import _0 from "./issues/issue-00"
import _1 from "./issues/issue-01"
import _2 from "./issues/issue-02"
import _3 from "./issues/issue-03"
import _4 from "./issues/issue-04"
import _5 from "./issues/issue-05"
import _6 from "./issues/issue-06"
import _7 from "./issues/issue-07"
import _8 from "./issues/issue-08"
import _9 from "./issues/issue-09"
import _10 from "./issues/issue-10"
import _11 from "./issues/issue-11"
import _12 from "./issues/issue-12"
import _12_1 from "./issues/issue-12-1"
import _13 from "./issues/issue-13"
import _14 from "./issues/issue-14"
import _15 from "./issues/issue-15"
import _16 from "./issues/issue-16"
import _17 from "./issues/issue-17"
import _o1 from "./issues/outside-01"
import _o2 from "./issues/outside-02"
import _o3 from "./issues/outside-03"
import _o4 from "./issues/outside-04"
import _o5 from "./issues/outside-05"
import _o6 from "./issues/outside-06"
import _o7 from "./issues/outside-07"
import _o8 from "./issues/outside-08"
import _o9 from "./issues/outside-09"
import _o10 from "./issues/outside-10"
import _o11 from "./issues/outside-11"
import _o12 from "./issues/outside-12"
import _o13 from "./issues/outside-13"
import _o14 from "./issues/outside-14"
import _o15 from "./issues/outside-15"
import _o16 from "./issues/outside-16"
import _m1 from "./issues/midweek-01"
import _m2 from "./issues/midweek-02"
import _m3 from "./issues/midweek-03"
import _m4 from "./issues/midweek-04"
import _m5 from "./issues/midweek-05"
import _m6 from "./issues/midweek-06"
import _m7 from "./issues/midweek-07"
import _m8 from "./issues/midweek-08"
import _m9 from "./issues/midweek-09"
import _m10 from "./issues/midweek-10"
import _m11 from "./issues/midweek-11"
import _m12 from "./issues/midweek-12"
import _m13 from "./issues/midweek-13"
import _m14 from "./issues/midweek-14"
import _m15 from "./issues/midweek-15"
import _m16 from "./issues/midweek-16"

const files: NewsletterIssueFile[] = [_0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _12_1, _13, _14, _15, _16, _17, _o1, _o2, _o3, _o4, _o5, _o6, _o7, _o8, _o9, _o10, _o11, _o12, _o13, _o14, _o15, _o16, _m1, _m2, _m3, _m4, _m5, _m6, _m7, _m8, _m9, _m10, _m11, _m12, _m13, _m14, _m15, _m16]

function dayAfter(date: string): string {
  const [y, m, d] = date.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10)
}

export function gatherBetween(start: string, end: string, skip: string[] = []): GatheredItem[] {
  const inWindow = (date: string) => date.slice(0, 10) >= start && date.slice(0, 10) <= end
  const items: GatheredItem[] = [
    ...posts
      .filter((p) => p.published && inWindow(p.date))
      .map((p) => ({
        kind: "blog" as const,
        key: `blog:${p.slug}`,
        title: p.title,
        description: p.description,
        href: `/blog/${p.slug}`,
        date: p.date,
        image: p.cover_image,
      })),
    ...tilEntries
      .filter((t) => t.published && inWindow(t.date))
      .map((t) => ({
        kind: "til" as const,
        key: `til:${t.id}`,
        title: t.title,
        description: t.body,
        href: `/til/${t.id}`,
        date: t.date,
      })),
    ...notePosts
      .filter((n) => n.published && inWindow(n.date))
      .map((n) => ({
        kind: "note" as const,
        key: `note:${n.slug}`,
        title: n.title,
        description: n.description,
        href: `/notes/${n.slug}`,
        date: n.date,
      })),
  ]
  return items.filter((i) => !skip.includes(i.key)).sort((a, b) => b.date.localeCompare(a.date))
}

const pad = (n: number) => String(n).padStart(2, "0")
const consumedDate = (e: { year: number; month: Month; day?: number }) =>
  e.day ? `${e.year}-${pad(MONTH_NUMBER[e.month] + 1)}-${pad(e.day)}` : null

export function worthBetween(start: string, end: string): WorthItem[] {
  const all: (Omit<WorthItem, "date"> & { date: string | null })[] = [
    ...books.map((b) => ({ kind: "Book", title: b.title, by: b.author, url: b.link ?? "https://isaacadjei.me/consumed/books", date: consumedDate(b) })),
    ...articles.map((a) => ({ kind: "Article", title: a.title, by: a.source, url: a.url, date: consumedDate(a) })),
    ...videos.map((v) => ({
      kind: "Video",
      title: v.title,
      by: v.channel,
      url: v.isPlaylist ? `https://www.youtube.com/playlist?list=${v.id}` : `https://www.youtube.com/watch?v=${v.id}`,
      date: consumedDate(v),
    })),
    ...podcasts.map((p) => ({ kind: "Podcast", title: p.title, by: p.show, url: `https://open.spotify.com/${p.embedType}/${p.spotifyId}`, date: consumedDate(p) })),
    ...resources.map((r) => ({ kind: "Resource", title: r.title, by: r.category, url: r.url, date: consumedDate(r) })),
    ...others.map((o) => ({ kind: "Link", title: o.title, by: o.source, url: o.url, date: consumedDate(o) })),
  ]
  return all
    .filter((w): w is WorthItem => w.date !== null && w.date >= start && w.date <= end)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
}

export function issueLabel(issue: Pick<NewsletterIssueFile, "kind">): string {
  return issue.kind === "outside" ? "Outside" : issue.kind === "midweek" ? "Midweek" : "Letter"
}

export function allIssues(): Issue[] {
  const sorted = [...files].sort((a, b) => a.date.localeCompare(b.date))
  const letters = sorted.filter((f) => f.kind !== "outside" && f.kind !== "midweek")
  return sorted.map((file) => {
    if (file.kind === "outside" || file.kind === "midweek") {
      return {
        ...file,
        emailed: file.date >= EMAIL_FROM_DATE,
        midweek: [],
        items: [],
        worth: [],
        greeting: file.greeting ?? GREETINGS[Math.floor(file.number) % GREETINGS.length],
        signOff: file.signOff ?? SIGN_OFFS[Math.floor(file.number) % SIGN_OFFS.length],
      }
    }
    const earlier = letters.filter((l) => l.date < file.date)
    const start = earlier.length === 0 ? FIRST_WINDOW_START : dayAfter(earlier[earlier.length - 1].date)
    return {
      ...file,
      emailed: file.date >= EMAIL_FROM_DATE,
      items: gatherBetween(start, file.date, file.skip),
      worth: file.skipWorth ? [] : worthBetween(start, file.date),
      midweek: file.skipMidweek
        ? []
        : sorted
            .filter((f) => (f.kind === "outside" || f.kind === "midweek") && f.published && f.date >= start && f.date <= file.date)
            .map((f) => ({ label: issueLabel(f), title: f.title, subtitle: f.subtitle, slug: f.slug })),
      greeting: file.greeting ?? GREETINGS[Math.floor(file.number) % GREETINGS.length],
      signOff: file.signOff ?? SIGN_OFFS[Math.floor(file.number) % SIGN_OFFS.length],
    }
  })
}

export function getPublishedIssues(now: Date = new Date()): Issue[] {
  const all = allIssues()
  const pool = process.env.NODE_ENV === "development" ? all : all.filter((i) => i.published && isLiveFromHour(i.date, ISSUE_LIVE_HOUR, now))
  return [...pool].reverse()
}

export function getIssueBySlug(slug: string): Issue | undefined {
  return getPublishedIssues().find((i) => i.slug === slug)
}

export function getIssueById(id: string): Issue | undefined {
  return getPublishedIssues().find((i) => i.id === id)
}

export function issuesForDate(date: string): Issue[] {
  return allIssues()
    .filter((i) => i.published && i.date === date)
    .sort((a, b) => a.number - b.number)
}
