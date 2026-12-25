import type { Project } from "../index"

const _isaacadjei_me: Project = {
    id: "isaacadjei-me",
    title: "isaacadjei.me: This Site",
    description:
      "My personal site, built in Next.js: projects, a blog, short notes, an interactive Lab terminal, live status cards, public stats, a newsletter and a guestbook.",
    longDescription:
      "isaacadjei.me is where all of my work lives in one place: projects, a blog, Today I Learned entries, notes, research, a monthly log of what I read, watched and listened to, a newsletter and a guestbook. It is also a place to show live data, from the song playing now to years of coding and music history.\n\nIt is one Next.js application in TypeScript, deployed on Vercel behind Cloudflare. Accessibility is a first-class requirement rather than polish.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Framer Motion",
      "Supabase",
      "PostgreSQL",
      "Upstash Redis",
      "Vercel",
      "Cloudflare",
      "Cloudflare Workers",
      "Recharts",
      "MapLibre GL",
      "three.js",
      "Resend",
      "Sentry",
      "Vitest",
      "GitHub Actions",
    ],
    category: "web",
    featured: false,
    images: [
      "/images/projects/isaacadjei-me/projects-light-v2.webp",
      "/images/projects/isaacadjei-me/projects-audio-amplifier-dark-v2.webp",
      "/images/projects/isaacadjei-me/blog-light-v2.webp",
      "/images/projects/isaacadjei-me/lab-dark-v2.webp",
      "/images/projects/isaacadjei-me/stats-light-v2.webp",
      "/images/projects/isaacadjei-me/now-light-v2.webp",
      "/images/projects/isaacadjei-me/til-dark-v2.webp",
      "/images/projects/isaacadjei-me/consumed-light-v2.webp",
      "/images/projects/isaacadjei-me/guestbook-dark-v2.webp",
      "/images/projects/isaacadjei-me/search-dark-v2.webp",
      "/images/projects/isaacadjei-me/uses-light-v2.webp",
      "/images/projects/isaacadjei-me/colophon-dark-v2.webp",
      "/images/projects/isaacadjei-me/about-light-v2.webp",
      "/images/projects/isaacadjei-me/experience-dark-v2.webp",
      "/images/projects/isaacadjei-me/links-light-v2.webp",
      "/images/projects/isaacadjei-me/home-light-v2.webp",
      "/images/projects/isaacadjei-me/home-dark-v2.webp",
    ],
    github: "https://github.com/zaccesss/isaacadjei.me",
    getInvolved: {},
    demo: "https://isaacadjei.me",
    demoLabel: "Homepage",
    date: "2025",
    highlights: [
      "Content as typed TypeScript files rather than a CMS, checked before every release",
      "Live cards for Spotify, gaming and coding that never break a page when their data store is down",
      "Public stats for GitHub, coding, music, gaming and writing, built from one cached aggregate so a visit runs no function",
      "An interactive Lab terminal, full-text search across every content type and a command menu on Ctrl+I or Cmd+I",
      "A blog, notes, a consumed log, a newsletter that lives on the site, Atom feeds and a moderated guestbook",
      "A skip link, one heading outline per page, labelled icon buttons and motion that respects reduced motion",
    ],
    cover: "/images/projects/isaacadjei-me/home-light-v2.webp",
    coverDark: "/images/projects/isaacadjei-me/home-dark-v2.webp",
    order: 8,
    status: "live",
    links: [
      { label: "Colophon", url: "https://isaacadjei.me/colophon" },
      { label: "Accessibility statement", url: "https://isaacadjei.me/accessibility" },
      { label: "Changelog", url: "https://isaacadjei.me/changelog" },
    ],
    clips: [
      {
        src: "/videos/projects/isaacadjei-me/writing-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/writing-v2.webp",
        alt: "The blog with its filters opened and closed, a post about drone flight logs scrolled down to its code, then the list of notes and one note scrolled through",
        caption: "The blog, a post and the notes",
      },
      {
        src: "/videos/projects/isaacadjei-me/live-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/live-v2.webp",
        alt: "The now page with its local time and cards for music, devices and coding, then the stats hub with its charts and the consumed log",
        caption: "The now page with sample data in its live cards, the public stats and the consumed log",
      },
    ],
    sections: [
      { type: "h2", text: "See it work" },
      {
        type: "clip",
        src: "/videos/projects/isaacadjei-me/tour-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/tour-v2.webp",
        alt: "The home page scrolled from the introduction to the projects and the writing list, then the Zacess page opened from its card and an entry of its contents list pressed to reach What it opens",
        caption: "A short tour of the site",
      },
      { type: "h2", text: "What it is" },
      {
        type: "p",
        text: "I wanted one site that could hold everything I make, from a PCB to a blog post. I also wanted to keep adding to it without fighting it. Every page is built from data I control. A new project, post or TIL entry is one typed file and a pull request. The public code is published as a separate showcase repository after every production deploy.",
      },
      { type: "h2", text: "Content as code" },
      {
        type: "p",
        text: "Blog posts, TIL entries, notes, projects and publications are one TypeScript file per entry, indexed by each folder's index file. A post is a list of typed content blocks (paragraphs, headings, code, tables, Mermaid diagrams, clips and callouts). The same renderer draws a blog post and a project page like this one. Type checking catches a broken entry before it ships. The CV is one YAML file and every download is built from it.",
      },
      {
        type: "clip",
        src: "/videos/projects/isaacadjei-me/projects-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/projects-v2.webp",
        alt: "Drone is typed into the search on the projects page until one project is left. The search is cleared and the PHAEMOS page opened, where the contents list leads to a circuit board that is turned in 3D and then to the Architecture section",
        caption: "The projects page and one of the projects",
      },
      { type: "h2", text: "How the data flows" },
      {
        type: "diagram",
        code: `flowchart TB
    Files["TypeScript and YAML<br/>data files"] --> Build["Next.js build<br/>on Vercel"]
    Build --> Pages["Static and cached pages"]
    Visitor["Visitor"] --> CF["Cloudflare<br/>DNS, CDN, Turnstile"]
    CF --> Pages
    CF --> API["Route handlers"]
    API --> Redis[("Upstash Redis<br/>live status, rate limits")]
    API --> SB[("Supabase<br/>PostgreSQL")]
    Worker["Cloudflare Worker<br/>console presence"] --> Redis
    Devices["Device scripts"] --> Redis
    Crons["Vercel crons"] --> API
    Jobs["Scheduled sync jobs"] --> SB
    SB --> Stats["Public stats aggregate<br/>rebuilt hourly"]
    Stats --> Pages`,
        caption: "Content is built from files, while live and historical data come from Redis and Supabase",
      },
      {
        type: "p",
        text: "Supabase holds the history behind the stats pages, accessed only on the server. Upstash Redis holds the short-lived live status payloads, the rate limits and the maintenance flag. Every Redis call fails open. A Redis outage never breaks a public page. Vercel crons handle daily syncs and content revalidation, while heavier scheduled jobs run on GitHub Actions and write to the same database. Cloudflare sits in front for DNS, caching rules and Turnstile on the contact form and guestbook.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Vercel and GitHub cron run in UTC and ignore British Summer Time. Every time-pinned job is registered twice, one hour apart. The route only acts when it is really the right hour in London. A small ledger table stops a job firing twice in one window.",
      },
      {
        type: "p",
        text: "It runs on Next.js 16 with the App Router, React 19 and Tailwind CSS 4. The live cards are fed by Upstash Redis, a Cloudflare Worker and small device scripts.",
      },
      { type: "h2", text: "The Lab and live status" },
      {
        type: "p",
        text: "The Lab is a playground: a terminal that answers commands such as about, projects, blog and help, with live panels for coding time and music. The live cards show what is playing on Spotify, what is running on my PlayStation and gaming PC and what I am coding. A Lanyard socket pushes the moment a Spotify track changes. The now playing card updates almost at once, with a slower poll kept as a safety net.",
      },
      {
        type: "clip",
        src: "/videos/projects/isaacadjei-me/lab-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/lab-v2.webp",
        alt: "A visitor signs in to the Lab terminal, lists the tech stack, changes the colours to two Zacess themes, plays the harbour scene and opens an editor with three panes",
        caption: "A short session in the Lab terminal",
      },
      { type: "h2", text: "Public stats" },
      {
        type: "p",
        text: "The stats section has a page each for coding time, GitHub contributions, music, gaming, applications, writing and projects, research and releases. Each page publishes only data that is already public or a fully anonymised aggregate. Applications show counts by city on a map, never a company, role or date. Every stats page reads one cached aggregate with an hourly rebuild. A visit runs no function and a traffic spike costs nothing.",
      },
      {
        type: "image",
        src: "/images/projects/isaacadjei-me/stats-light-v2.webp",
        alt: "The public stats hub with a page for each area and six headline numbers",
        caption: "The stats hub",
      },
      { type: "h2", text: "Finding things" },
      {
        type: "p",
        text: "Search covers the blog, TIL, projects, publications, notes, the newsletter and the consumed log. The command menu opens with Ctrl+I or Cmd+I and reaches every page from the keyboard, with shortcuts for navigation and a theme toggle. Anything typed there can also search the whole site. An All Pages directory lists every public page in plain text for anyone who prefers it.",
      },
      {
        type: "clip",
        src: "/videos/projects/isaacadjei-me/command-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/command-v2.webp",
        alt: "On the home page the command menu opens from the keyboard, amplifier is typed and Enter searches the whole site. The menu opens again over the results, the arrow keys move down its list and a shortcut opens the Uses page",
        caption: "The command menu opens with Cmd+I on a Mac or Ctrl+I elsewhere. It searches the site and jumps to any page",
      },
      { type: "h2", text: "Community pages" },
      {
        type: "p",
        text: "The guestbook takes messages behind the same spam protection as the contact form and shows each one only after I approve it. The now page follows the nownownow idea of saying what I am focused on at the moment. The newsletter is part of the site rather than a separate platform. On Fridays a letter gathers what I published since the last one with a short note from me. On Wednesdays a shorter issue goes out. One week it is a Midweek issue on something beyond engineering and the next it is an Outside issue on one thing beyond my own work. Each issue is a file in the repository: it goes live on the morning of its date, when it is emailed through Resend, once, to subscribers who confirmed by email. Issues have their own pages with reactions and comments, plus a feed.",
      },
      { type: "h2", text: "Accessibility" },
      {
        type: "p",
        text: "Accessibility matters to me personally. Contrast and predictable layouts are practical needs rather than polish. Every page declares its language and has one heading outline. A skip link is the first thing the keyboard reaches. The theme follows the system setting with a toggle in the header. Animation in the header and the favicon stops when the system asks for reduced motion. Link text says where a link goes, images carry alt text and colour never carries a meaning on its own.",
      },
      {
        type: "clip",
        src: "/videos/projects/isaacadjei-me/theme-v2.mp4",
        poster: "/videos/projects/isaacadjei-me/theme-v2.webp",
        alt: "The home page switching from light to dark as a circle spreads out from the theme toggle, then back to light further down the page",
        caption: "The theme switch, which is instant when reduced motion is on",
      },
      { type: "h2", text: "Engineering notes" },
      {
        type: "ul",
        items: [
          "A strict content security policy is set in the Next.js config, with permanent redirects for every renamed route",
          "Middleware stays at the edge and only checks for a cookie, which keeps the auth secret away from public pages",
          "Sentry loads on the Node runtime only, as the edge SDK is larger than Vercel's edge function limit",
          "CDN cache headers are set explicitly because Next.js strips s-maxage from dynamic route handlers",
          "Every change goes through an issue, a branch, a pull request with CI and a squash merge, recorded in a public changelog",
        ],
      },
    ],
    references: [
      { title: "Next.js documentation", url: "https://nextjs.org/docs", note: "The App Router framework the site is built on" },
      { title: "nownownow.com", url: "https://nownownow.com/about", note: "The idea behind the now page" },
      { title: "Web Content Accessibility Guidelines (WCAG) 2.2", url: "https://www.w3.org/TR/WCAG22/", note: "The accessibility standard the site is built against" },
    ],
  }

export default _isaacadjei_me
