import type { ShareImage } from "@/lib/content/share-image"

export const PAGE_CARDS = {
  "/about": { title: "About Isaac Adjei", description: "My story, education and involvement." },
  "/accessibility": { title: "Accessibility", description: "What I do so this site and my projects can be read and used by as many people as possible." },
  "/ai": { title: "How I use AI", description: "What I use AI for, what I keep for myself and what I check." },
  "/ai-policy": { title: "AI Policy", description: "How AI may and may not be used in contributions to my projects." },
  "/all-pages": { title: "All Pages", description: "Every public page on isaacadjei.me in one place." },
  "/bio": { title: "Bio and headshot", description: "Wording and a photo for programmes, publications and introductions." },
  "/blog": { title: "Blog", description: "Writing on embedded systems, software engineering, electronics and life." },
  "/blog/archive": { title: "Blog archive", description: "Older posts from the blog, kept at their original addresses." },
  "/book": { title: "Book a call", description: "Book a 30 minute video call with me at a time that suits you." },
  "/changelog": { title: "Changelog", description: "What has changed on isaacadjei.me, from the first commit to the latest update." },
  "/code-of-conduct": { title: "Code of Conduct", description: "The standard I hold for taking part anywhere I build." },
  "/colophon": { title: "Colophon", description: "How isaacadjei.me is built: the stack, the decisions and the details." },
  "/consumed": { title: "Consumed 2026", description: "Videos, podcasts, books and music Isaac Adjei consumed in 2026." },
  "/consumed/articles": { title: "Articles | Consumed", description: "Essays and long-form writing worth reading." },
  "/consumed/books": { title: "Books | Consumed", description: "Books read or worked through this year across engineering, software and life." },
  "/consumed/music": { title: "Music | Consumed", description: "Artists and genres on heavy rotation this year." },
  "/consumed/others": { title: "Others | Consumed", description: "Tools, repos and miscellaneous finds that do not fit neatly into any other category." },
  "/consumed/podcasts": { title: "Audio | Consumed", description: "Podcast episodes and shows listened to this year." },
  "/consumed/resources": { title: "Resources | Consumed", description: "Websites, tools and learning platforms worth returning to." },
  "/consumed/videos": { title: "Videos | Consumed", description: "YouTube videos and playlists watched throughout the year." },
  "/contact": { title: "Contact", description: "Get in touch with Isaac Adjei." },
  "/contribute": { title: "Contributing", description: "How to report a bug, suggest an idea or open a pull request on my projects." },
  "/copyright": { title: "Copyright", description: "Who owns the content here, the licence for the site's code and the third-party material it uses." },
  "/disclaimer": { title: "Disclaimer", description: "Personal views, information rather than advice and live data that can lag." },
  "/experience": { title: "Experience", description: "My work experience, leadership roles, ventures and volunteering." },
  "/feeds": { title: "Feeds", description: "Follow my writing or the site changelog in your RSS or Atom reader." },
  "/friends": { title: "Friends", description: "Personal websites of people I know online." },
  "/guestbook": { title: "Guestbook", description: "Leave me a message and read what other visitors have written." },
  "/hall-of-fame": { title: "Hall of Fame", description: "The people I am most grateful for and the security researchers who have helped improve this site." },
  "/install": { title: "Install", description: "Every tool I publish and how to install it." },
  "/lab": { title: "Lab", description: "An interactive terminal explorer. Try typing help." },
  "/links": { title: "Links", description: "All my social profiles, coding platforms and professional links in one place." },
  "/newsletter": { title: "Newsletter", description: "Engineering write-ups, project breakdowns and things I am building." },
  "/notes": { title: "Notes", description: "A public notebook. What I am building, thinking about and planning." },
  "/now": { title: "Now", description: "What I am studying, building and thinking about right now." },
  "/open-source": { title: "Open Source", description: "My contributions to open source projects." },
  "/privacy": { title: "Privacy Policy", description: "How this site handles data, cookies and analytics." },
  "/projects": { title: "Projects", description: "My engineering projects across hardware, software and accessibility tools." },
  "/projects/map": { title: "Project map", description: "How my projects led to one another." },
  "/publications": { title: "Publications", description: "Citable work by Isaac Adjei, each archived with a DOI." },
  "/releases": { title: "Recent releases", description: "The newest releases across the tools and projects I publish." },
  "/research": { title: "Research", description: "The questions I am working on, how and what they have shown so far." },
  "/search": { title: "Search", description: "Search across blog posts, TIL entries, projects and more." },
  "/security-policy": { title: "Security Policy", description: "How to responsibly disclose security vulnerabilities on isaacadjei.me." },
  "/skills": { title: "Skills", description: "Languages, frameworks, tools and hardware platforms in my stack." },
  "/stats": { title: "Stats", description: "Live and historical stats from isaacadjei.me." },
  "/stats/applications": { title: "Application Geography", description: "Where my job search has reached, one pin per city." },
  "/stats/coding": { title: "Coding Stats", description: "My WakaTime coding stats: languages, projects, editors and when I actually code." },
  "/stats/gaming": { title: "Gaming Status", description: "Live PS5 and gaming PC status." },
  "/stats/github": { title: "GitHub Stats", description: "My GitHub contribution history, top languages and top repos." },
  "/stats/music": { title: "Music Stats", description: "My top tracks and artists, plus a year of listening history." },
  "/stats/releases": { title: "Releases", description: "How this site has been released, in numbers." },
  "/stats/research": { title: "Research", description: "Publications and research in numbers." },
  "/stats/writing": { title: "Writing and Projects", description: "Numbers about what I publish." },
  "/support": { title: "Support", description: "Where to get help on my projects and this website." },
  "/tags": { title: "Tags", description: "Browse all topics across blog posts, TIL entries, notes, projects, publications and consumed items." },
  "/til": { title: "TIL: Today I Learned", description: "Short notes on things I discover while coding and building." },
  "/uses": { title: "Uses", description: "The hardware, software and tools Isaac Adjei uses day to day." },
} as const satisfies Record<string, { title: string; description: string }>

export type CardPage = keyof typeof PAGE_CARDS

export const cardSlug = (page: CardPage) => page.slice(1).replace(/\//g, "-")

export const cardForSlug = (slug: string) =>
  (Object.keys(PAGE_CARDS) as CardPage[]).find((page) => cardSlug(page) === slug)

export function pageCard(page: CardPage): ShareImage {
  const { title, description } = PAGE_CARDS[page]
  return { url: `/share-cards/${cardSlug(page)}/opengraph-image`, alt: `${title}. ${description}`, width: 1200, height: 630, type: "image/png" }
}
