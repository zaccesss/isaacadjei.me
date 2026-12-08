import type { EmailParts } from "@/lib/email/shell"

export function contactParts(m: { name: string; email: string; subject: string; message: string }): EmailParts {
  return {
    preheader: `${m.name}: ${m.subject}`,
    eyebrow: "Contact form",
    title: m.subject,
    summary: `A message from ${m.name} through the contact form.`,
    quote: { text: m.message, from: m.name },
    sections: [{ title: "From", rows: [{ label: "Name", value: m.name }, { label: "Email", value: m.email }] }],
    footer: "Reply to this email to answer them directly. Sent by the contact form on isaacadjei.me.",
  }
}
