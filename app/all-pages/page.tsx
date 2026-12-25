import { Fragment } from "react"
import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { ArrowRight } from "lucide-react"
import { CommandShortcut } from "@/components/shared/command/CommandShortcut"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "All Pages",
  description: "Every public page on isaacadjei.me in one place.",
  alternates: {
    canonical: "https://isaacadjei.me/all-pages",
  },
}, { image: pageCard("/all-pages") })

const PAGE_GROUPS = [
  {
    heading: "Start here",
    pages: [
      { href: "/", label: "Home", description: "Start here" },
      { href: "/about", label: "About", description: "Who I am" },
      { href: "/bio", label: "Bio and headshot", description: "Wording and a photo for programmes, publications and introductions" },
      { href: "/experience", label: "Experience", description: "Where I have worked" },
      { href: "/projects", label: "Projects", description: "Things I have built" },
      { href: "/skills", label: "Skills", description: "What I can do" },
      { href: "/contact", label: "Contact", description: "Get in touch" },
      { href: "/book", label: "Book a call", description: "Pick a time for a 30 minute video call" },
      { href: "/links", label: "Links", description: "Profiles and external links" },
    ],
  },
  {
    heading: "Writing",
    pages: [
      { href: "/blog", label: "Blog", description: "Writing" },
      { href: "/til", label: "TIL", description: "Short notes on things I discover while coding and building" },
      { href: "/notes", label: "Notes", description: "What I am thinking" },
      { href: "/newsletter", label: "Newsletter", description: "Subscribe for updates" },
      { href: "/feeds", label: "Feeds", description: "Follow the blog, TIL, notes, newsletter and changelog in a feed reader" },
    ],
  },
  {
    heading: "Work",
    pages: [
      { href: "/research", label: "Research", description: "The questions I am working on, how and what they have shown so far" },
      { href: "/publications", label: "Publications", description: "Finished work archived with a DOI, with a citation in the style you need" },
      { href: "/open-source", label: "Open source", description: "My contributions to open source projects" },
      { href: "/install", label: "Install", description: "Every tool I publish and how to install it" },
      { href: "/releases", label: "Recent releases", description: "The newest releases across the tools and projects I publish" },
      { href: "/projects/map", label: "Project map", description: "How my projects led to one another" },
    ],
  },
  {
    heading: "Explore",
    pages: [
      { href: "/now", label: "Now", description: "What I am doing right now" },
      { href: "/lab", label: "Lab", description: "Interactive terminal and hardware experiments" },
      { href: "/stats", label: "Stats", description: "GitHub, coding, music, applications and gaming stats" },
      { href: "/uses", label: "Uses", description: "Hardware, software and tools I use" },
      { href: "/consumed", label: "Consumed", description: "Books, videos and podcasts I am working through" },
    ],
  },
  {
    heading: "Community",
    pages: [
      { href: "/guestbook", label: "Guestbook", description: "Leave a message, a signature or a drawing and read what other visitors have written" },
      { href: "/friends", label: "Friends", description: "Personal websites of people I know online, part of the /friends project, with a form to ask to be friends or pen pals" },
      { href: "/hall-of-fame", label: "Hall of Fame", description: "Acknowledgements and security researchers" },
    ],
  },
  {
    heading: "Find things",
    pages: [
      { href: "/search", label: "Search", description: "Search across everything on the site" },
      { href: "/tags", label: "Tags", description: "Browse all topics across blog posts, TIL entries and projects" },
    ],
  },
  {
    heading: "About the site",
    pages: [
      { href: "/colophon", label: "Colophon", description: "How this site is built" },
      { href: "/changelog", label: "Changelog", description: "Full history of changes to this site" },
      { href: "/accessibility", label: "Accessibility", description: "What I do so this site and my projects can be read and used by everyone" },
      { href: "https://status.isaacadjei.me", label: "Status", description: "Live uptime and incident history" },
    ],
  },
  {
    heading: "Policies and help",
    pages: [
      { href: "/privacy", label: "Privacy Policy", description: "How I handle your data" },
      { href: "/security-policy", label: "Security Policy", description: "Vulnerability disclosure and responsible reporting" },
      { href: "/disclaimer", label: "Disclaimer", description: "Personal views, information rather than advice and live data that can lag" },
      { href: "/copyright", label: "Copyright", description: "Who owns the content here and the licences for the code and third-party material" },
      { href: "/code-of-conduct", label: "Code of Conduct", description: "The standard I hold for taking part on my projects" },
      { href: "/ai-policy", label: "AI Policy", description: "How AI may and may not be used in contributions to my projects" },
      { href: "/ai", label: "How I use AI", description: "How I use AI and what I check for myself" },
      { href: "/contribute", label: "Contributing", description: "How to report a bug, suggest an idea or open a pull request" },
      { href: "/support", label: "Support", description: "Where to get help across my projects and this site" },
    ],
  },
]

export default function AllPagesPage() {
  return (
    <div className="container max-w-2xl py-24 space-y-14">
      <PageHeader
        title="All Pages"
        description={
          <>
            Every public page on this site. Use the search button at the top{" "}
            <span className="max-sm:hidden">or <CommandShortcut />{" "}</span>
            to find one from anywhere. Typing{" "}
            <Link href="/lab" className="rounded bg-primary/10 px-1.5 py-0.5 text-xs font-mono text-primary hover:bg-primary/20 transition-colors">pages</Link>{" "}
            in the lab terminal lists them too.
          </>
        }
      />

      <div className="space-y-12">
        {PAGE_GROUPS.map(({ heading, pages }) => (
          <section key={heading} className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight">
              {heading}
            </h2>
            <ul className="space-y-1">
              {pages.map(({ href, label, description }) => (
                <li key={href}>
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-md px-3 py-2.5 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4 max-xs:flex-col max-xs:items-start max-xs:gap-0.5">
                      <span className="w-28 shrink-0 wrap-break-word font-mono text-xs text-muted-foreground max-xs:w-auto sm:w-44">
                        {href.replace(/^https:\/\//, "").split(/(?<=\.)/).map((part) => <Fragment key={part}>{part}<wbr /></Fragment>)}
                      </span>
                      <div>
                        <p className="text-sm font-medium group-hover:text-primary transition-colors">
                          {label}
                        </p>
                        <p className="text-xs text-muted-foreground">{description}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
