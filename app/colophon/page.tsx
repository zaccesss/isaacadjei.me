import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Separator } from "@/components/ui/separator"
import { Code2, Server, Palette, Cpu, Layers, ArrowUpRight, FileCode2, Accessibility } from "lucide-react"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "Colophon",
  description: "How isaacadjei.me is built: the stack, the decisions and the details.",
  alternates: {
    canonical: "https://isaacadjei.me/colophon",
  },
}, { image: pageCard("/colophon") })

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="body-link"
    >
      {children}
    </a>
  )
}

type ColophonItem = { name: string; detail: React.ReactNode }

const sections: { icon: React.ComponentType<{ className?: string }>; heading: string; items: ColophonItem[] }[] = [
  {
    icon: Code2,
    heading: "Frontend",
    items: [
      {
        name: "Next.js 16 and React 19 (App Router)",
        detail: <>The entire site is a <A href="https://nextjs.org">Next.js</A> application: a framework that handles both the user-facing pages and the server-side logic in one codebase. I use the App Router, which lets me choose on a per-page basis whether content is built on the server (faster initial load, better for SEO) or in the browser (needed for anything interactive like the live status widget). Most pages are server-rendered and sent to you pre-built. Underneath it is <A href="https://react.dev">React</A> 19.</>,
      },
      {
        name: "TypeScript 6",
        detail: <><A href="https://www.typescriptlang.org">TypeScript</A> is JavaScript with a strict type system layered on top. Every piece of data in this site has a defined shape: blog posts, project entries, API responses, all of it. This means the editor can catch mistakes before the code even runs, which matters when a lot of things are interconnected. Strict mode throughout with no exceptions.</>,
      },
      {
        name: "Tailwind CSS 4",
        detail: <><A href="https://tailwindcss.com">Tailwind CSS</A> is a utility-first CSS framework. Instead of writing separate stylesheet files, styles are applied directly as class names in the HTML. It keeps styling co-located with the component it applies to, which makes maintenance straightforward. I combine it with <A href="https://ui.shadcn.com">shadcn/ui</A> (see below) for more complex interactive components.</>,
      },
      {
        name: "shadcn/ui",
        detail: <><A href="https://ui.shadcn.com">shadcn/ui</A> is a collection of pre-built, accessible UI components that I own the code for: dialogs, dropdowns, tooltips, badges, the command palette. Unlike a traditional component library where you import a package you cannot change, shadcn/ui components live directly in the codebase and can be modified freely. Built on <A href="https://www.radix-ui.com">Radix UI</A> primitives, which handle the tricky accessibility behaviour (keyboard navigation, focus trapping, ARIA attributes).</>,
      },
      {
        name: "Lucide React and React Icons",
        detail: <>All icons across the site. <A href="https://lucide.dev">Lucide React</A> for UI icons (arrows, checks, chevrons, status indicators and so on). <A href="https://react-icons.github.io/react-icons/">React Icons</A> for brand logos where Lucide does not have an official one, such as GitHub, LinkedIn, Spotify and Discord. The logos on /skills and /uses come mostly from <A href="https://github.com/devicons/devicon">Devicon</A> and <A href="https://simpleicons.org">Simple Icons</A>, with the animated ones from <A href="https://github.com/qkrdmstlr3/techstack-generator">techstack-generator</A> served at a fixed commit so they cannot change under the page.</>,
      },
      {
        name: "IBM Plex Sans, Geist and Geist Mono",
        detail: <>Headings use <A href="https://github.com/IBM/plex">IBM Plex Sans</A> on every device, in the two weights they need (semibold for section headings and bold for page titles), as hinted files under the SIL Open Font License. For body text an Apple device keeps its system typeface, the look the site was designed around and one Apple only licenses for its own platforms. Everywhere else it uses <A href="https://vercel.com/font">Geist</A>, the typeface designed by Vercel as the closest match: Geist Sans for body text and UI labels, served as hinted static weights so it stays crisp on Windows and Linux, which rely on hinting where macOS does not. Geist Mono for timestamps, file paths, code snippets and technical labels where fixed-width spacing matters. All three are bundled with the site in lib/fonts in only the weights it uses. Next.js font optimisation serves them from the site itself, so they are never fetched from an external CDN and the text does not jump when they arrive. The theme also takes over what the operating system would otherwise draw: thin scrollbars in the theme colours, the accent colour on checkboxes and sliders and a themed text selection.</>,
      },
      {
        name: "next-themes",
        detail: <><A href="https://github.com/pacocoursey/next-themes">next-themes</A> manages the light and dark mode toggle. It stores your preference in localStorage so the site remembers which theme you chose across visits. On a first visit it follows your device setting rather than picking a theme for you. No flash of the wrong theme on page load.</>,
      },
      {
        name: "The colour system",
        detail: "Every colour on the site is a CSS custom property: background, foreground, card, muted, border, the blue primary and the focus ring. The light set lives on :root and the dark set on a .dark class that next-themes adds to the page, so a component never hard-codes a colour and switching theme is just a different set of values. In both themes body text and the grey used for secondary text stay above 7 to 1 against the page.",
      },
      {
        name: "Recharts, Apache ECharts, visx, MapLibre and react-three-fiber",
        detail: <>Most charts on the stats pages are drawn with <A href="https://recharts.org">Recharts</A>. The heatmaps, the radial listening clock and the shaded country chart use <A href="https://echarts.apache.org">Apache ECharts</A> and the word clouds use <A href="https://github.com/airbnb/visx">visx</A>. Every chart takes its colours from one palette of eight colours and a neutral grey, each at 3 to 1 or better against the page in its theme. Most charts sit in a frame with a title and their unit. Every chart is drawn in place rather than growing in on load. The map on the applications stats page is drawn by <A href="https://maplibre.org">MapLibre GL</A> with styles from <A href="https://openfreemap.org">OpenFreeMap</A>, so it needs no API key. The 3D boards and cases on the project pages and the 3D contribution calendar on the GitHub stats use <A href="https://r3f.docs.pmnd.rs">react-three-fiber</A> with helpers from <A href="https://github.com/pmndrs/drei">drei</A>, both loaded only on the page that needs them.</>,
      },
      {
        name: "Giscus",
        detail: <>The comment system on blog posts, notes and newsletter issues, powered by <A href="https://giscus.app">Giscus</A> and backed by <A href="https://docs.github.com/en/discussions">GitHub Discussions</A>. When you leave a comment it is stored as a GitHub Discussion on the public repo. There is no separate database and no third-party ad-funded platform. Giscus loads the discussion thread that belongs to each page. You need a GitHub account to comment. The widget respects the site theme and switches between light and dark automatically.</>,
      },
    ],
  },
  {
    icon: Server,
    heading: "Backend and data",
    items: [
      {
        name: "Vercel",
        detail: <><A href="https://vercel.com">Vercel</A> is where the site is hosted and deployed. Every time a change that touches the site is merged to the main branch on GitHub, Vercel automatically builds and deploys the new version within about a minute. Other branches are not built, because every kept build counts against the free plan&apos;s deployment storage. When I want to check a visual change on another device before it merges, I name that one branch for a preview build. The domain and SSL certificate are managed here too.</>,
      },
      {
        name: "Cloudflare R2",
        detail: <>Every photo, cover and demo clip loads from media.isaacadjei.me, a bucket in <A href="https://developers.cloudflare.com/r2/">Cloudflare R2</A>. A script resizes each image ahead of time into seven widths from 96 to 2,400 pixels as WebP, plus one JPEG sized for email, so nothing is resized while you wait and there is no monthly resizing allowance to run out of. Each file name carries a fingerprint of the image, so it can be cached for a year without ever going stale. An image not uploaded yet falls back to Vercel&apos;s own image optimisation, so a missed upload makes a page heavier but never breaks it.</>,
      },
      {
        name: "Upstash Redis",
        detail: <>Redis is a data store that keeps everything in memory rather than on disk, which makes reads and writes extremely fast. I use <A href="https://upstash.com">Upstash</A>&apos;s serverless version for anything that changes frequently and needs to be retrieved quickly: live device status from the daemons, the last Spotify track I played (a fallback shown when nothing is on), blog post reaction counts and rate limiting on the contact form. Redis is not a traditional database: it is a short-term, high-speed cache.</>,
      },
      {
        name: "Next.js API routes",
        detail: <>All the server-side logic lives in route handlers inside the <A href="https://nextjs.org">Next.js</A> app. When the live status widget asks &apos;is the PS5 online?&apos;, it is calling one of these routes, which in turn reads from Redis. The Spotify now-playing card, the GitHub activity strip, the contact form submission and blog reactions are each a separate server-side function that runs on demand. None of this logic runs in your browser.</>,
      },
      {
        name: "Content data",
        detail: <>All content on this site is stored as typed TypeScript files. Blog posts live in data/blog/, TIL entries in data/til/, project listings in data/projects/items/ (one file per project), research publications in data/respub/ and consumed media in per-category files under data/consumed/ (videos, podcasts, books, music, articles, resources, others and themed collections). There is no external CMS and no third-party content API. Everything is written directly as code, versioned in Git alongside everything else and renders with no database round-trip. Blog posts and TIL entries share the same block-based structure: each is an array of explicitly typed blocks (heading, paragraph, list, code, image, quote, callout, table, diagram, video, embed) rendered by a shared component. This gives complete control over how every element looks with full type safety throughout.</>,
      },
      {
        name: "PostgreSQL",
        detail: <>The numbers on <A href="/stats">/stats</A> and the guestbook entries live in a <A href="https://www.postgresql.org">PostgreSQL</A> database. The stats pages are built from one cached read of it and rebuilt at most once an hour, so a visit never queries the database. Only totals, hours and shares ever reach those pages.</>,
      },
      {
        name: "Atom feeds",
        detail: <>Every section has an Atom 1.0 feed, which any RSS or Atom reader understands: blog posts at <A href="/blog/feed.xml">/blog/feed.xml</A>, TIL entries at <A href="/til/feed.xml">/til/feed.xml</A>, notes at <A href="/notes/feed.xml">/notes/feed.xml</A>, newsletter issues at <A href="/newsletter/feed.xml">/newsletter/feed.xml</A> and all of my writing together at <A href="/feed.xml">/feed.xml</A>. Changes to the site have their own feed at <A href="/changelog/feed.xml">/changelog/feed.xml</A>. All of them are listed on <A href="/feeds">/feeds</A>. Open a feed in a browser and you get a designed page with colour-coded labels, tags and covers. It has a button that copies the feed address and a short note for anyone new to feeds. A feed reader gets the XML. Append ?raw to any feed URL to see the XML yourself.</>,
      },
      {
        name: "Resend",
        detail: <>Email delivery for the contact form, handled by <A href="https://resend.com">Resend</A>. When you submit a message, the name, email and content are sent to a server-side route which calls the Resend API to forward it to my inbox. Nothing is stored in a database: the email is sent and that is it. Submissions are also rate-limited via Redis to prevent the form being used for spam.</>,
      },
      {
        name: "Newsletter",
        detail: <>The newsletter is part of this site. Each issue is a file in the repository with a short letter. The site gathers the posts, TILs and notes from the weeks before underneath it. Signing up sends a confirmation link first, then <A href="https://resend.com">Resend</A> keeps the subscriber list, sends each issue as a broadcast at 08:00 on its date and handles one-click unsubscribes. The page for each issue appears on the site at the same moment, so every link in the email opens a live page. Email clients run no scripts, so a flowchart in an issue is drawn once to a PNG for the email, while the site draws the live version. Photos in an issue carry a caption with their credit.</>,
      },
      {
        name: "GitHub Actions",
        detail: <><A href="https://github.com/features/actions">GitHub Actions</A> runs automated workflows whenever code changes. They type check, lint and build every change, scan every push for leaked secrets and handle jobs such as publishing each release. Nothing reaches the live site without passing them first.</>,
      },
      {
        name: "Sentry",
        detail: <><A href="https://sentry.io">Sentry</A> reports errors from the browser and the server, so a page that breaks for a visitor reaches me instead of going unnoticed. It records errors only: no performance tracing, no session replay and no personal data. Each report is tied to the deploy it came from and uploaded source maps point its stack trace at the real line of code.</>,
      },
      {
        name: "Cloudflare Turnstile",
        detail: <><A href="https://www.cloudflare.com/products/turnstile/">Cloudflare Turnstile</A> is the bot protection on the contact form. Unlike traditional CAPTCHAs that make you identify traffic lights or buses, Turnstile works silently in the background and only challenges when it suspects bot activity. Server-side verification happens before any email is sent. If the Turnstile check fails, the request is rejected. Free tier, no tracking pixels, no fingerprinting.</>,
      },
    ],
  },
  {
    icon: Palette,
    heading: "Design decisions",
    items: [
      {
        name: "Your device decides first",
        detail: "On a first visit the site follows your device's light or dark setting, so it never fights the rest of your screen. The toggle cycles light, dark and system and remembers your choice from then on. Both themes use the same component code; only the CSS custom property values change between them. Switching uses the browser's View Transitions API: the new theme spreads out in a circle from the toggle in under half a second, with the whole page changing as one picture, so no colour, logo or chart lags behind the rest. With reduced motion turned on the theme switches instantly. It does the same in a browser without view transitions.",
      },
      {
        name: "Very little motion",
        detail: "Motion is kept to a minimum because it adds visual noise, can cause nausea for people sensitive to motion and makes a page feel slower even when it is not. No content fades in or waits for a scroll to appear and the numbers on /stats show their final value straight away. The ia signature in the header signs itself each time a page loads, not again as you move between pages. In Chrome and Firefox the favicon breathes for about six seconds, then holds still. When a visit starts on the homepage, a faint drawing plays behind the page and fades away after about ten seconds. Opening a project grows its card image into the project page's cover and project images zoom slightly on hover. While a song is playing, the album art on /now turns and the visualiser moves with it. Everything else just loads. Every animation the site draws follows your device's reduce motion setting and stops when it is on.",
      },
      {
        name: "No city, ever",
        detail: "The live status widget shows my current country and timezone but never the city. Only the country code is ever stored. This is a hard privacy line: knowing I am in the UK is useful context for the clock; knowing where exactly is not.",
      },
      {
        name: "Structured data, not markdown",
        detail: "Most developer sites use MDX: markdown files with embedded React components. I went a different route: each blog post and TIL entry is a typed TypeScript object with a content array of explicit block types (heading, paragraph, code, list, quote, image, callout, table, diagram, video, embed). A shared block renderer turns these into HTML. The trade-off is more verbose authoring, but the payoff is full control over how every element renders, no MDX compilation step and complete type safety throughout. Because both blog posts and TIL entries use the same block types, the renderer is shared between them.",
      },
      {
        name: "Tags, chips and labels",
        detail: "There is one tag style across the public site and no pill-shaped capsules. A tag is a small square-cornered chip with a soft fill, no outline and a muted # in front, so it reads as quiet metadata rather than a button. Plain items such as skills use the same chip without the #. Categories and post types (Blog, Embedded, IoT) are not chips at all: they are a short word in the secondary text colour, told apart from tags by shape. None of them has a colour of its own, so the word alone carries the meaning and the one accent colour stays free for actions and status. Every tag and label clears 4.5:1 in both themes.",
      },
      {
        name: "Filters and pages that live in the URL",
        detail: "Every public list (blog, notes, projects, TIL, newsletter, the changelog and each Consumed page) shares one set of controls: a search box, a Filters button and the active filters shown as removable chips with a live result count. The panel is a popover on larger screens and a bottom sheet on phones; it traps focus while open and Escape closes it. Search, filters, sort and page are kept in the URL query, so Back, Forward, a refresh and a shared link all restore exactly the same view. One panel session adds a single history entry so Back undoes it in one step. The pager is shared too: Previous and Next with text labels, the first and last page with a window around the current one, a \"Showing 13 to 24 of 61\" line and an optional per page picker. On phones the numbers collapse to \"Page 3 of 12\" and every target is at least 44px. The month filter only offers months that have something in the chosen year. It reads a date as it is written, so a post from 1 November is in November wherever you are reading from.",
      },
      {
        name: "Command palette",
        detail: <>Cmd+I (or Ctrl+I on Windows) opens a site-wide command palette powered by <A href="https://github.com/dip/cmdk">cmdk</A>. You can jump to any page or search the whole site without touching the mouse. Pages sit in the same eight groups as /all-pages and every page has one key: the first two groups use Cmd or Ctrl plus a letter and the rest use Shift plus a letter. The shortcut is I for Isaac rather than K (the more common convention): a small personal touch.</>,
      },
      {
        name: "Share feature",
        detail: "Blog posts, TILs, notes, newsletter issues, project pages and other content pages have a share button. Where the browser has a native share sheet, as most phones do, it opens that so you can send the link through any app. Otherwise it copies the page URL to the clipboard and shows a brief confirmation. The button is deliberately only present on shareable content pages, not on utility pages like Skills or About.",
      },
      {
        name: "Responsive but desktop-first content",
        detail: "The site is fully responsive and works on any screen size, but the richer content (the live status cards, the lab terminal and the project galleries) is designed with a larger screen in mind.",
      },
      {
        name: "Google Analytics (GA4)",
        detail: <>Privacy-conscious page-view analytics via <A href="https://marketingplatform.google.com/about/analytics/">Google Analytics</A>. Fully anonymised: no individual visitor is identified or tracked across other websites. I can see which pages are read most and which content is landing well, which helps me decide what to write next. Nothing personal is collected.</>,
      },
      {
        name: "Vercel and Cloudflare Web Analytics",
        detail: <><A href="https://vercel.com/docs/analytics">Vercel Web Analytics</A> and <A href="https://www.cloudflare.com/web-analytics/">Cloudflare Web Analytics</A> count page views without cookies, which gives me a second view of which pages are read alongside Google Analytics. Neither identifies an individual visitor.</>,
      },
    ],
  },
  {
    icon: FileCode2,
    heading: "Content rendering",
    items: [
      {
        name: "Code blocks with Shiki",
        detail: <>Code is highlighted on the server by <A href="https://shiki.style">Shiki</A>, so it arrives as coloured HTML and no grammar ships to your browser. The colours are <A href="https://code.visualstudio.com">VS Code</A>&apos;s Light Modern and Dark Modern themes, with the few token colours that fell below <A href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG AA</A> (4.5:1) on those backgrounds nudged until they pass. Both palettes are in the page at once and CSS picks one from the site theme, so switching theme recolours code instantly with no flash. Around 37 languages are supported, from C, C++, Rust and Python to VHDL, Verilog, SystemVerilog, assembly, Bash, PowerShell, SQL, PHP, Blade and LaTeX, with common short names (ts, sh, py, yml) mapped to the right grammar. Every block has a header with its language and a Copy button whose screen reader label names the language and announces when it has copied. A block wider than the screen can be scrolled from the keyboard: Tab to it and use the arrow keys.</>,
      },
      {
        name: "Callouts",
        detail: "Posts, write-ups, TIL entries and pages such as this site's policies can carry five kinds of labelled callout: Note, Tip, Important, Warning and Caution. Each pairs an icon with its label word and a coloured edge on a soft tint, so the meaning never rests on colour alone. Light mode uses deeper shades so the label clears 6:1 on its tint and dark mode uses brighter ones that clear 5:1.",
      },
      {
        name: "Diagrams with Mermaid",
        detail: <>Flowcharts, sequence, class, state, entity relationship, Gantt and architecture diagrams are written as text and drawn by <A href="https://mermaid.js.org">Mermaid</A>. It is a large library, so it only loads when a diagram first appears on screen. Diagrams redraw when the theme changes so their colours follow light and dark. They run in strict mode so a label can never execute script or HTML.</>,
      },
      {
        name: "avr8js",
        detail: <>The goods lift and CNC pages run the real firmware of each machine in your browser. <A href="https://github.com/wokwi/avr8js">avr8js</A> carries out the machine code of an Arduino Uno in a web worker, which leaves the page free to scroll. The circuit under each machine shows the levels on the chip&apos;s pins and its buttons can be pressed. The board, display and small parts are drawings from <A href="https://github.com/wokwi/wokwi-elements">Wokwi Elements</A>. The breadboard, the motor and the switches are my own. Nothing loads until you press a button.</>,
      },
      {
        name: "Demo clips",
        detail: "Short screen recordings are H.264 MP4 files, which play in every modern browser, each with a WebP poster frame. A clip never autoplays: it shows the still until you press play, loads nothing until then and has an accessible label describing what it shows. That also means it respects reduced motion without any extra setting.",
      },
      {
        name: "Images",
        detail: "Images are made in advance at seven widths and served from Cloudflare R2 (see Backend and data). Your browser picks the width that matches your screen and its pixel density, so a photo stays sharp on a high density laptop or phone without downloading more than it needs. Where a project has a light and a dark screenshot, both are in the page and CSS shows the one that matches the site theme, so the cover follows the theme instantly and a screen reader hears its alt text only once. Every image has alt text.",
      },
    ],
  },
  {
    icon: Accessibility,
    heading: "Accessibility",
    items: [
      {
        name: "Reduced motion",
        detail: "If your device asks for reduced motion, the things that move stop moving. The lab terminal prints its output at once instead of line by line. The header signature shows already signed and the favicon keeps its still icon. The music visualiser and the spinning album art hold their place. Charts draw without animating, project images do not zoom on hover, the 3D board does not turn by itself, the lift and mill simulations move in steps, the dot on the changelog timeline is not drawn and the faint drawing behind the homepage is not drawn either. The theme changes in one step, a project's card image does not grow into its page cover and the pager jumps to the top of a list rather than scrolling smoothly. Clips never autoplay in the first place.",
      },
      {
        name: "Text size and targets",
        detail: "Nothing on the site is smaller than 13px. Long-form writing is set at 18px in a column of about 68 characters, so a line stays easy to follow. Buttons, links and filter controls are at least 44 by 44 pixels to press, with padding or an invisible hit area where the visible control is smaller.",
      },
      {
        name: "Charts in words",
        detail: "Most charts carry the same figures in a table that screen readers can read. A donut lists its parts beside the ring with each figure and share, a gauge writes its figure and a band word such as On track and the 24 hour clocks write the busiest hour under the face. The main reading never depends on hovering or on telling colours apart.",
      },
      {
        name: "Focus rings",
        detail: "Buttons, pager links, filter controls and copy buttons show a clear focus ring in the primary colour when you reach them with the keyboard, offset from the element so it never blends into its border. Mouse clicks do not trigger it, so it only appears when it is actually useful. A Skip to content link is the first thing the keyboard reaches on every page.",
      },
      {
        name: "Screen reader labels",
        detail: "Icon-only controls carry a label that says what they do, decorative icons are hidden from screen readers and changes such as a copied citation or code block are announced through polite live regions. Each pager is a named navigation landmark, so it is clear which list it belongs to. The current page is marked for assistive technology.",
      },
      {
        name: "Contrast and colour",
        detail: <>Body text, labels, tags, callouts and code colours are all checked against <A href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG AA</A> in both themes. Colour is never the only signal: links in running text are always underlined, tags have a # marker, categories are words, statuses pair a dot with a word and callouts pair an icon with a label. I have monocular vision, so contrast and predictable layouts are practical needs for me rather than polish.</>,
      },
    ],
  },
  {
    icon: Layers,
    heading: "Notable pages and features",
    items: [
      {
        name: "/lab: interactive terminal",
        detail: "An in-browser terminal with 30+ commands spanning navigation, content, live stats and personality. Its colours are the same high-contrast palette I use in my real terminal: a white background in light mode and a vivid near-black set in dark mode, normal ANSI colours with bold for emphasis and never the bright variants. Several commands animate theatrically line by line; under reduced motion they print all at once. The 3D board that used to turn under it now lives on the audio amplifier's project page, beside the boards and cases of the other hardware projects: each is the real model (GLB through react-three-fiber and drei) with angle presets, wireframe mode, auto-rotate and a grid. A viewer only loads once you scroll near it and only the model you pick is fetched.",
      },
      {
        name: "/stats: coding, GitHub, music, gaming and more",
        detail: "The live panels that used to sit on /lab are on /stats now. The hub opens on an Overview tab, with a tab each for coding, GitHub, music, gaming, job applications, writing and projects, research, the site's own releases and open source. Each area also has a page of its own, such as /stats/coding. The open tab is kept in the address so it can be linked. A live panel loads only when its tab opens. Coding has the WakaTime panel with its daily trend and weekday by hour heatmap. Music has my top tracks, artists and genres, with genres from Last.fm (Spotify retired its artist genre data in 2025). Gaming has the PS5 and Gaming PC panel, which reads the same cached snapshot as the cards on /now.",
      },
      {
        name: "/blog: block-based post renderer",
        detail: "Blog posts are authored as typed TypeScript objects rather than markdown files. A shared block renderer handles every block type: headings, paragraphs, code with syntax highlighting, numbered and bulleted lists, pull quotes, images with captions and reference links (numbered superscript links that compile into a references section at the bottom). Each post also has an emoji reaction bar backed by Redis. The listing page uses the shared search, filter panel and pager, with post types (Blog, Journal, Research, Notes, Report, Article, Resources) as one of the filters.",
      },
      {
        name: "Diagrams, tables, callouts and clips",
        detail: "The same block renderer draws diagrams, real tables, labelled callouts and short screen recordings. Each of these has its own entry under Content rendering above.",
      },
      {
        name: "/projects: full write-ups",
        detail: "Every project has a cover, a gallery, short clips and a full write-up built from the same blocks as the blog, plus the team on group projects and a references list. Projects are ordered by hand and paginated twelve to a page. Opening a project from its card grows the card's image into the cover of the project page with a view transition, so you can see where the page came from. Nothing else on the card moves and under reduced motion the page simply opens.",
      },
      {
        name: "/til: Today I Learned",
        detail: <>Short, structured notes on things I discover while working. Each entry has a category, date, a lead paragraph and optional detail blocks using the same typed block system as blog posts, so a TIL entry can contain syntax-highlighted code examples, section headings, note callouts, embeds and source links. The listing page uses the shared search, filter panel and pager, with categories derived from the entries actually present (no empty categories ever appear). Each entry has its own permalink at /til/[slug] where the full detail, tags and prev/next navigation are shown. There is a subscribe-in-your-reader RSS feed at <A href="/til/feed.xml">/til/feed.xml</A>. Entries span a wide range: embedded systems and firmware, algorithms and data structures, TypeScript and Next.js, Linux internals, Git internals, security concepts, hardware design, music and piano practice, fitness, Ghanaian cooking and culture and faith.</>,
      },
      {
        name: "/publications and /research",
        detail: <>Two pages that were one. /publications lists finished work: papers, technical notes, hardware designs and software, each archived on <A href="https://zenodo.org">Zenodo</A> with a DOI so it can be found, cited or built on. A dropdown gives the citation in seven styles (APA 7, Harvard, IEEE, MLA 9, Chicago, BibTeX and RIS) and copying one is confirmed through a polite live region, so a screen reader hears it without losing focus. One row links my academic profiles (<A href="https://orcid.org">ORCID</A>, <A href="https://scholar.google.com">Google Scholar</A>, <A href="https://www.researchgate.net">ResearchGate</A> and <A href="https://www.zotero.org">Zotero</A>), each with its name beside the icon. Detail pages carry the <A href="https://scholar.google.com/intl/en/scholar/inclusion.html">Google Scholar citation meta tags</A> so indexers can pick a record up correctly, plus live view and download counts from the <A href="https://developers.zenodo.org">Zenodo API</A>, fetched on the server and cached for a day. If Zenodo is slow or down the counts simply do not show. /research holds the work in progress: each line&apos;s question, method and findings so far, the papers behind it and the open materials. A line shows its stage as a dot and a word (In simulation, Hardware phase, In use), so the word carries the meaning. The old /respub address redirects. Data lives in data/respub/ alongside the other content files. No external academic CMS.</>,
      },
      {
        name: "/links: social hub",
        detail: <>A single page linking out to every platform I am active on, grouped by category: <A href="https://github.com/zaccesss">GitHub</A>, <A href="https://linkedin.com">LinkedIn</A>, <A href="https://open.spotify.com">Spotify</A>, <A href="https://youtube.com">YouTube</A>, <A href="https://orcid.org">ORCID</A>, <A href="https://bsky.app">Bluesky</A> and more. Each platform has its icon and a short description of what you will find there. All link data lives in data/links.ts alongside the other content files.</>,
      },
      {
        name: "/consumed: media tracking",
        detail: <>A public log of everything watched, listened to and read across the year, split into dedicated subpages: Videos, Audio, Books, Music, Articles, Resources and Others, plus themed collections. The hub opens with the year in numbers, a Start here set of the strongest picks and the collections. An entry can link to the projects and posts it led to. Each subpage uses the shared search, filter panel and pager. Every card has a picture: book covers come from the <A href="https://openlibrary.org/dev/docs/api/covers">Open Library Covers API</A> by ISBN, videos use their YouTube thumbnail and articles and resources show the page&apos;s own preview image. A missing or broken image swaps to a quiet tile with the site&apos;s icon and name, never a broken image icon. All data lives in per-category TypeScript files under data/consumed/, the same versioned-in-Git approach as the rest of the site. The main /consumed page has tabs that lead to each subpage, then lists everything newest first, 30 to a page, grouped by month and kind. Video entries support both single videos and playlists via inline YouTube embeds. Audio entries embed Spotify via the Spotify oEmbed API.</>,
      },
      {
        name: "/contact: contact form",
        detail: <>The contact form at <A href="/contact">/contact</A> uses <A href="https://resend.com">Resend</A> for email delivery and <A href="https://www.cloudflare.com/products/turnstile/">Cloudflare Turnstile</A> for silent bot protection. Submissions are rate-limited via Redis. Nothing is stored: the message goes straight to my inbox and that is it. You can also reach me directly at <A href="mailto:contact@isaacadjei.me">contact@isaacadjei.me</A>.</>,
      },
      {
        name: "/changelog: public release history",
        detail: "Every meaningful change to the site is logged here as a versioned entry. Written by hand as a typed release list and rendered as a timeline grouped by month, with a dot that follows your place as you scroll. It has the same search box, filters and pager as the blog, so a release can be found by its version or by words in its notes and narrowed to a kind of change, a year or a month. Each version also has a page of its own with its full notes and links to the releases either side. The page is built once when the site deploys and the searching happens in your browser, so it costs the server nothing. Site search finds releases too. A release with nothing a visitor would notice is one quiet line. It is a habit I picked up from open-source projects and I find it useful for tracking how the site has evolved over time.",
      },
      {
        name: "OG image generation",
        detail: <>Every page has an Open Graph image, so a link shared on LinkedIn, X, WhatsApp, iMessage or any app that shows a preview card gets a picture. A project or post with a cover shares that picture, cropped to 1200 by 630 and saved as a JPEG, since some apps cannot read the WebP the site uses. A TIL entry, note, newsletter issue or publication shares a card with its title, drawn with <A href="https://vercel.com/docs/og-image-generation">Vercel&apos;s OG image library</A> (next/og in Next.js). Every other page shares the site&apos;s own card. Each one is made once and then served as a plain file, so a preview never waits for it to be drawn.</>,
      },
    ],
  },
  {
    icon: Cpu,
    heading: "The live status system",
    items: [
      {
        name: "How it works",
        detail: <>The live status cards on /now show real data from my devices in near real-time and the gaming panel on /stats reads the same snapshot. Background services (daemons) run on each machine and push data to <A href="https://upstash.com">Upstash Redis</A> every 60 to 120 seconds. The site reads them back through short-lived cached endpoints when you load the page, so however many people are viewing, the data is fetched once and shared rather than re-read per visitor. If a device goes offline, Redis keys expire after a short window and the card shows the last known state with a timestamp.</>,
      },
      {
        name: "MacBook daemon",
        detail: <>A Python script managed by launchd on macOS. It runs in the background at all times and writes to Redis every 120 seconds: that it is running, the local timezone and the current weather. Weather comes from <A href="https://open-meteo.com">Open-Meteo</A>, a free European meteorological API with no API key required that uses the ECMWF model, which is more accurate for UK weather than most commercial alternatives. The timezone is worked out on the machine itself and only the country code and timezone are stored.</>,
      },
      {
        name: "Lenovo and Gaming PC daemons",
        detail: <>Python scripts managed by <A href="https://nssm.cc">NSSM (Non-Sucking Service Manager)</A> as proper Windows services: they start on boot, restart on crash and run without a visible terminal. On the ThinkPad&apos;s Fedora side the same daemon runs under systemd. The Gaming PC daemon also reads GPU utilisation via <A href="https://pypi.org/project/pynvml/">pynvml</A> (NVIDIA&apos;s Python library) and detects the currently running game through five escalating tiers: a hardcoded map of known games, the <A href="https://developer.valvesoftware.com/wiki/Steam_Web_API">Steam Web API</A>, Epic Games local manifest files, EA App manifest files and finally process-name fuzzy matching against <A href="https://www.igdb.com">IGDB</A>&apos;s game database. Cover art is fetched from IGDB on first detection and cached for the session. The card it feeds mirrors the PS5 one: CPU and GPU as small live graphs built from the polls, the current game while I play and the last game I played once the PC goes offline.</>,
      },
      {
        name: "Spotify",
        detail: <>A Next.js API route fetches the currently playing track from the <A href="https://developer.spotify.com/documentation/web-api">Spotify Web API</A> on demand. The OAuth access token (which expires every hour) is refreshed server-side and held in memory. The now-playing response is cached at the CDN edge for 15 seconds. However many tabs are open, Spotify is polled at most once every 15 seconds per region rather than once per tab. Redis is not touched on this path at all. Spotify retired its audio-features and audio-analysis APIs in November 2024 and the visualiser cannot follow the sound itself. <A href="https://reccobeats.com">ReccoBeats</A> knows the tempo of about half of what I play and the bars move at that speed when it does. The visualiser extracts the dominant colours from the album art and renders a sine wave above a bouncy equaliser, both tinted from the cover, on a device-pixel-ratio canvas animated on delta-time and tuned for light and dark mode. Bar peaks darken as they rise like a real meter and the wave swings wider and darkens in step with the bar beneath each point. Genre tags come from <A href="https://www.last.fm/api">Last.fm</A> (Spotify retired artist genres in 2025). The progress bar moves forward in the browser between polls. The cards poll two small edge-cached endpoints only while they are on screen in a visible tab: the Spotify one every 15 seconds and a combined snapshot for the devices, GitHub and Discord every minute. Both slow down once you have been idle for a few minutes and many open tabs share one cached response instead of each holding a connection open. Track changes also arrive through Lanyard&apos;s socket and a new song shows almost at once and the Spotify poll drops to once a minute while the socket is connected. When nothing is playing, the last played track is shown in a greyed-out state from a separate Redis key.</>,
      },
      {
        name: "PS5",
        detail: <>A <A href="https://workers.cloudflare.com">Cloudflare Worker</A> runs every 2 minutes and polls the <A href="https://www.playstation.com">PlayStation Network</A> presence API using a custom OAuth v2 flow written from scratch, with no third-party libraries. Sony&apos;s session cookie (NPSSO) is exchanged for a short-lived access token and a long-lived refresh token on first run. The refresh token is stored in <A href="https://developers.cloudflare.com/kv/">Cloudflare Workers KV</A> and rotated on each use, so the session stays valid for around 60 days before needing a new NPSSO. Game cover art is fetched from <A href="https://www.igdb.com">IGDB</A> on each run. The result (online status, game name, cover art, last seen timestamp) is written to Upstash Redis.</>,
      },
      {
        name: "Discord",
        detail: <>The Discord presence card uses <A href="https://github.com/Phineas/lanyard">Lanyard</A>, a free open-source API that exposes Discord rich presence data for opted-in users. It shows online status (online, idle, do not disturb, offline), current activity (game being played, VS Code workspace, Spotify playback via Discord) and elapsed time. On /now the card always shows, even offline. Multiple simultaneous activities stack with type labels.</>,
      },
      {
        name: "GitHub activity",
        detail: <>The GitHub strip uses the <A href="https://docs.github.com/en/rest">GitHub REST API</A> to show the last repository I pushed to and when. It is fetched server-side and cached in Redis for 5 minutes. My profile repo is excluded so the strip always shows real project activity rather than profile README updates.</>,
      },
    ],
  },
]

export default function ColophonPage() {
  return (
    <div className="container max-w-2xl py-24 space-y-14">
      <PageHeader
        title="Colophon"
        description={
          <>
            How this site is built. I like sites that are open about their stack and decisions,
            so here is mine.
          </>
        }
      >
        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground flex-wrap">
          <span>
            Source:{" "}
            <a
              href="https://github.com/zaccesss/isaacadjei.me"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link inline-flex items-center gap-0.5"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </span>
          <span>
            Deployed on{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link inline-flex items-center gap-0.5"
            >
              Vercel
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </span>
          <span>
            DNS via{" "}
            <a
              href="https://cloudflare.com"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link inline-flex items-center gap-0.5"
            >
              Cloudflare
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </span>
        </div>
      </PageHeader>

      {sections.map(({ icon: Icon, heading, items }, si) => (
        <div key={heading}>
          {si > 0 && <Separator className="mb-14" />}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 text-primary shrink-0" />
              <h2 className="text-base font-semibold">{heading}</h2>
            </div>
            <ul className="space-y-5">
              {items.map(({ name, detail }) => (
                <li key={name} className="space-y-1">
                  <p className="text-sm font-medium text-foreground">{name}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ))}

      <Separator />

      <p className="text-xs text-muted-foreground font-mono leading-relaxed">
        Something interesting or something broken?{" "}
        <Link
          href="/contact"
          className="body-link"
        >
          Let me know.
        </Link>
      </p>
    </div>
  )
}
