import { A, ASSETS, C, FONT, H2, LI, LIST, P, SITE, esc as escBase, signatureHtml, signatureText } from "@/lib/newsletter/newsletter-email"

export { C as EMAIL_COLOURS, FONT as EMAIL_FONT }

export type EmailTone = "info" | "good" | "warn" | "bad"

const DEFAULT_EYEBROW = "isaacadjei.me"
const DEFAULT_FOOTER = "Sent automatically by isaacadjei.me."

const LABEL = "#475569"
const TONE: Record<EmailTone, string> = { info: C.primary, good: "#15803d", warn: "#b45309", bad: "#b91c1c" }

const COLOUR_SCHEME = '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><style>:root{color-scheme:light;supported-color-schemes:light;}</style>'

export const esc = (s: string) => escBase(s).replace(/'/g, "&#39;")

const safeHref = (href: string | undefined): string | null => (href && /^https?:\/\/[^\s"<>]+$/i.test(href) ? href : null)

export type EmailStat = { label: string; value: string | number; tone?: EmailTone }
export type EmailRow = { label: string; value: string; href?: string; tone?: EmailTone }
export type EmailButton = { label: string; href: string }
export type EmailSection = {
  title: string
  intro?: string
  rows?: EmailRow[]
  lines?: string[]
  steps?: string[]
  link?: EmailButton
}

export type EmailParts = {
  preheader?: string
  eyebrow?: string
  title: string
  summary?: string
  note?: string
  stats?: EmailStat[]
  sections?: EmailSection[]
  quote?: { text: string; from?: string }
  button?: EmailButton
  signature?: boolean
  footer?: string
}

const statCell = (s: EmailStat, width: number) =>
  `<td width="${width}%" style="padding:14px 8px;text-align:center;vertical-align:top;">` +
  `<div style="font-size:26px;line-height:1.25;font-weight:700;color:${s.tone ? TONE[s.tone] : C.text};">${esc(String(s.value))}</div>` +
  `<div style="font-size:14px;line-height:1.4;color:${LABEL};">${esc(s.label)}</div></td>`

function statsBlock(stats: EmailStat[]): string {
  const rows: string[] = []
  for (let i = 0; i < stats.length; i += 3) {
    const group = stats.slice(i, i + 3)
    rows.push(`<tr>${group.map((s) => statCell(s, Math.floor(100 / group.length))).join("")}</tr>`)
  }
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px;background:${C.surface};border:1px solid ${C.border};border-radius:8px;">${rows.join("")}</table>`
}

function rowHtml(r: EmailRow): string {
  const href = safeHref(r.href)
  const label = href ? `<a href="${esc(href)}" style="${A}">${esc(r.label)}</a>` : esc(r.label)
  return `<tr><td style="padding:9px 12px 9px 0;font-size:16px;line-height:1.5;color:${C.text};border-top:1px solid ${C.border};vertical-align:top;">${label}</td>` +
    `<td align="right" style="padding:9px 0;font-size:16px;line-height:1.5;font-weight:600;color:${r.tone ? TONE[r.tone] : C.text};border-top:1px solid ${C.border};vertical-align:top;">${esc(r.value)}</td></tr>`
}

function sectionBlock(s: EmailSection): string {
  const href = safeHref(s.link?.href)
  return `<h2 style="${H2}">${esc(s.title)}</h2>` +
    (s.intro ? `<p style="${P}color:${LABEL};">${esc(s.intro)}</p>` : "") +
    (s.lines ?? []).map((l) => `<p style="${P}">${esc(l)}</p>`).join("") +
    (s.steps?.length ? `<ol style="${LIST}">${s.steps.map((i) => `<li style="${LI}">${esc(i)}</li>`).join("")}</ol>` : "") +
    (s.rows?.length ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px;border-bottom:1px solid ${C.border};">${s.rows.map(rowHtml).join("")}</table>` : "") +
    (href ? `<p style="${P}"><a href="${esc(href)}" style="${A}">${esc(s.link!.label)}</a></p>` : "")
}

export function emailHtml(p: EmailParts): string {
  const buttonHref = safeHref(p.button?.href)
  const button = buttonHref
    ? `<p style="margin:28px 0 8px;"><a href="${esc(buttonHref)}" style="display:inline-block;padding:14px 22px;background:${C.primary};color:#ffffff;border-radius:8px;font-weight:600;font-size:16px;line-height:20px;text-decoration:none;">${esc(p.button!.label)}</a></p>`
    : ""
  const quote = p.quote
    ? `<blockquote style="margin:0 0 16px;padding:4px 0 4px 16px;border-left:3px solid ${C.primary};color:${C.text};font-size:16px;line-height:1.65;">${esc(p.quote.text).replace(/\r?\n/g, "<br>")}${
        p.quote.from ? `<br><span style="font-size:14px;color:${LABEL};">${esc(p.quote.from)}</span>` : ""
      }</blockquote>`
    : ""
  return `<!doctype html>
<html lang="en-GB">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${COLOUR_SCHEME}<title>${esc(p.title)}</title></head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};">
${p.preheader ? `<div style="display:none;max-height:0;overflow:hidden;">${esc(p.preheader)}</div>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid ${C.border};border-radius:12px;">
<tr><td style="padding:24px 32px 0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td style="vertical-align:middle;"><a href="${SITE}"><img src="${ASSETS}/brand/png/script-mark-email.png" width="68" height="60" alt="Isaac Adjei" style="display:block;border:0;width:68px;height:60px;"></a></td>
    <td style="vertical-align:middle;text-align:right;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:${C.primary};font-family:Menlo,Consolas,monospace;">${esc(p.eyebrow ?? DEFAULT_EYEBROW)}</td>
  </tr></table>
</td></tr>
<tr><td style="padding:20px 32px 0;">
  <h1 style="margin:0 0 8px;font-size:26px;line-height:1.25;color:${C.text};">${esc(p.title)}</h1>
  ${p.summary ? `<p style="margin:0 0 20px;font-size:17px;line-height:1.55;color:${LABEL};">${esc(p.summary)}</p>` : ""}
  <hr style="border:none;border-top:1px solid ${C.border};margin:0 0 20px;">
  ${p.note ? `<p style="${P}padding:12px 14px;background:${C.surface};border:1px solid ${C.border};border-radius:8px;">${esc(p.note)}</p>` : ""}
  ${p.stats?.length ? statsBlock(p.stats) : ""}
  ${quote}
  ${(p.sections ?? []).map(sectionBlock).join("\n  ")}
  ${button}
  ${p.signature ? signatureHtml() : ""}
</td></tr>
<tr><td style="padding:24px 32px 28px;">
  <hr style="border:none;border-top:1px solid ${C.border};margin:0 0 16px;">
  <p style="margin:0;font-size:13px;line-height:1.6;color:${LABEL};">${esc(p.footer ?? DEFAULT_FOOTER)}</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`
}

export function emailText(p: EmailParts): string {
  const out = [(p.eyebrow ?? DEFAULT_EYEBROW).toUpperCase(), "", p.title]
  if (p.summary) out.push(p.summary)
  if (p.note) out.push("", p.note)
  if (p.stats?.length) out.push("", ...p.stats.map((s) => `${s.label}: ${s.value}`))
  if (p.quote) out.push("", ...p.quote.text.split(/\r?\n/).map((l) => `> ${l}`), ...(p.quote.from ? [`  ${p.quote.from}`] : []))
  for (const s of p.sections ?? []) {
    out.push("", s.title.toUpperCase())
    if (s.intro) out.push(s.intro)
    for (const l of s.lines ?? []) out.push(l)
    ;(s.steps ?? []).forEach((step, i) => out.push(`${i + 1}. ${step}`))
    for (const r of s.rows ?? []) out.push(`- ${r.label}: ${r.value}${safeHref(r.href) ? ` (${r.href})` : ""}`)
    if (safeHref(s.link?.href)) out.push(`${s.link!.label}: ${s.link!.href}`)
  }
  if (safeHref(p.button?.href)) out.push("", `${p.button!.label}: ${p.button!.href}`)
  if (p.signature) out.push("", signatureText())
  out.push("", p.footer ?? DEFAULT_FOOTER)
  return out.join("\n")
}

export async function sendSystemEmail(mail: { from: string; to: string[]; subject: string; parts: EmailParts; replyTo?: string; timeoutMs?: number }): Promise<{ ok: boolean; status?: number; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY is not set" }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from: mail.from, to: mail.to, subject: mail.subject, html: emailHtml(mail.parts), text: emailText(mail.parts),
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
    }),
    ...(mail.timeoutMs ? { signal: AbortSignal.timeout(mail.timeoutMs) } : {}),
  })
  if (res.ok) return { ok: true, status: res.status }
  return { ok: false, status: res.status, error: await res.text().catch(() => "") }
}
