import type { Project } from "../index"

const IMG = "/images/projects/zacess"
const VID = "/videos/projects/zacess"

const _zacess: Project = {
    id: "zacess",
    title: "Zacess: Make Every Page Accessible",
    description:
      "A free, open-source reader that turns PDFs, slides, scans, web pages and lecture projectors into notes in your own reading profile, plus an accessibility profile for every terminal, editor and web page, code themes, terminal scenes and games, all from one contrast-checked palette.",
    longDescription:
      "Zacess (said like success, from the Latin cēdō, the root of both access and success) is a reader I am building for people who find standard documents hard to read. You open a PDF, a photo of a handout, a Word file or a web page and it comes back as notes in a reading profile you set once: font, size up to 96 points, line and letter spacing, column width, a contrast theme and a reading ruler. It can read the page aloud with the voices already on the device and export clean HTML or EPUB 3.\n\nI read with one eye, so contrast, size and spacing are practical needs for me. Much of what I study arrives as slides, PDFs with no text layer and photos of whiteboards, which are the formats that are hardest to read. The tools that help are scattered and some keep your files on someone else's server. Zacess is the single tool I wanted: it does the work in the browser, never uploads a file, needs no account and tracks nothing.\n\nThe heart of it is a core written in Rust and compiled to WebAssembly, which lays out text, finds the reading order, marks every doubtful word and writes the document. The same code runs in the browser version at app.zacess.com now and will run inside the desktop and mobile apps later. pdf.js reads PDFs, Tesseract recognises pictures on the device and mammoth turns Word files into HTML before the core takes over. Since December, Rust readers in their own WebAssembly modules open PowerPoint, OpenDocument, RTF, EPUB and spreadsheets and read QR codes, chart values and equations. Eight releases later the browser version works offline and has a library, study cards, audio recording and a lecture mode that reads slides from the projector through the camera. The latest is 0.8.0 on 22 December 2026. The interface is React with shadcn/ui on Radix. It is checked with axe and on WebKit as well as Chromium so it works by touch on phones and tablets.\n\nThe contrast themes also became ten code themes for ten editors and eight terminals. Eight of them keep every code colour at 7 to 1 on the background and the gentler Warm pair keeps 4.5 to 1. The same themes colour two terminal products: Zacess Scenes, calm animated scenes that show how a Rust build stands, plus Zacess Games, fourteen original games built on Scenes. Zacess Profile carries the same idea to terminals and editors: you state your needs once in a small file and the zprf command writes a palette for seven apps, checked against WCAG 2.2 and under simulated colour vision deficiencies.",
    technologies: [
      "Rust",
      "WebAssembly",
      "wasm-bindgen",
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "shadcn/ui",
      "pdf.js",
      "Tesseract.js",
      "mammoth",
      "Astro",
      "Shiki",
      "Lua",
      "bacon",
      "Node.js",
      "Cloudflare Workers",
      "Vitest",
      "Playwright",
      "axe-core",
      "GitHub Actions",
      "JSZip",
      "IndexedDB",
      "MathML",
      "rxing",
      "calamine",
      "lopdf",
      "ONNX Runtime Web",
      "Oxlint",
      "WebExtensions",
    ],
    category: "software",
    featured: false,
    cover: `${IMG}/cover.webp`,
    coverDark: `${IMG}/cover-dark.webp`,
    order: 2,
    status: "live",
    ongoing: true,
    images: [
      `${IMG}/app-light.webp`,
      `${IMG}/app-dark.webp`,
      `${IMG}/reading-profile.webp`,
      `${IMG}/scan-doubtful.webp`,
      `${IMG}/links-list.webp`,
      `${IMG}/phone.webp`,
      `${IMG}/site-home.webp`,
      `${IMG}/site-how-it-works.webp`,
      `${IMG}/themes/ten-themes.webp`,
      `${IMG}/scenes/watch-pass-v2.webp`,
      `${IMG}/scenes/koi-pond-v2.webp`,
      `${IMG}/games/menu.webp`,
      `${IMG}/games/learn-to-code-v2.webp`,
    ],
    video: `${VID}/read-aloud.mp4`,
    videoCaptions: `${VID}/read-aloud.en.vtt`,
    videoCaption: "Turn the sound on: each sentence is highlighted as the voice on the device reads it, with captions",
    github: "https://github.com/zacesshq/zacess",
    website: "https://zacess.com",
    demo: "https://app.zacess.com",
    getInvolved: {},
    date: "2026",
    highlights: [
      "One reading profile: presets for low vision, dyslexia, less visual clutter and screen readers, with size, spacing, column width, colours and a reading ruler kept in your browser",
      "Text recognition on the device, with a confidence for every word and the doubtful ones marked so you can check them",
      "Read aloud that starts from a tap, so it works on iPhone and iPad, using on-device voices unless online ones are switched on",
      "Links inside documents become real links with a list of them. No address is ever fetched",
      "A Rust core compiled to WebAssembly (884 KB, 346 KB compressed), shared by the browser version and the apps to come, with each extra reader loaded only when a file needs it",
      "Lecture mode: point the camera at the projector and each new slide or step is read once and saved as a page, with the pictures kept on the device",
      "Works offline after one visit, with a library, study cards that export to Anki and Notion, recording that saves as it goes and translations side by side",
      "Zero axe violations at WCAG 2.2 A and AA, 44 pixel touch targets and checks on WebKit as well as Chromium",
      "Ten code themes for ten editors and eight terminals, generated from one palette with every code colour at 7 to 1 or more on the background (4.5 to 1 in the gentler Warm pair), in the VS Code, Open VSX, JetBrains, Zed and Obsidian stores and as Chrome and Firefox themes",
      "A selection, current line and find match that always stand out, measured by the same check as the colours",
      "Zacess Scenes: 65 terminal scenes drawn in pixel art in all ten themes that never flash, with a watch mode for Rust builds and a follow mode that reacts to every command, installed with Homebrew, Cargo or winget",
      "Zacess Games: fourteen original terminal games with their own sound and music, including 287 Learn to Code levels across fifteen tracks that you edit in place and move between, plus a recording of real play for every game",
      "Zacess Profile: needs stated once and written as checked settings for seven apps (Ghostty, kitty, WezTerm, Alacritty, tmux, Neovim and VS Code), with each of the ten starter profiles measuring 224 colour pairs, plus a browser extension in the Chrome, Firefox and Edge stores",
    ],
    releaseRepos: [
      { name: "Zacess reader", repo: "zacesshq/zacess" },
      { name: "Zacess Themes", repo: "zacesshq/themes" },
      { name: "Zacess Profile", repo: "zacesshq/profile" },
      { name: "Zacess Scenes", repo: "zacesshq/scenes" },
      { name: "Zacess Games", repo: "zacesshq/games" },
    ],
    links: [
      { label: "Install every Zacess tool", url: "/install" },
      { label: "Reader releases", url: "https://github.com/zacesshq/zacess/releases" },
      { label: "Reader changelog", url: "https://github.com/zacesshq/zacess/blob/main/CHANGELOG.md" },
      { label: "Code themes", url: "https://zacess.com/themes/" },
      { label: "Zacess Themes on the VS Code Marketplace", url: "https://marketplace.visualstudio.com/items?itemName=zacess.zacess-themes" },
      { label: "Zacess Scenes", url: "https://zacess.com/scenes/" },
      { label: "Zacess Games", url: "https://zacess.com/games/" },
      { label: "Zacess Profile", url: "https://zacess.com/profile/" },
      { label: "Discussions", url: "https://github.com/orgs/zacesshq/discussions" },
    ],
    sections: [
      { type: "h2", text: "Why I built it" },
      {
        type: "p",
        text: "A lot of study material arrives in the formats that are hardest to read: slides on a projector, PDFs with no text layer and photos of whiteboards. A screen magnifier does one job, a video magnifier another and a service for disabled students costs money and holds your files on someone else's server. I wanted one tool that lets me set the page the way my eyes need it, reads it aloud and never asks me to hand over the file. There is a [blog post](/blog/building-zacess-a-reader-that-respects-the-file) with the story and short demos.",
      },
      { type: "h2", text: "What it opens today" },
      {
        type: "table",
        headers: ["Input", "How it is read", "State"],
        rows: [
          ["PDF with a text layer", "pdf.js gives each page's positioned text and link annotations to the core", "Works"],
          ["PDF page with no text", "Drawn to a canvas and recognised with Tesseract", "Works"],
          ["Photo or scan", "Tesseract in a worker, with the photo's rotation respected and large images capped at 12 million pixels", "Works"],
          ["Word file (.docx)", "mammoth turns it into HTML and the core reads that", "Works"],
          ["PowerPoint, OpenDocument text and slides", "A Rust reader for Office and OpenDocument packages, with SmartArt read as nested lists and chart values as tables", "Works"],
          ["RTF and EPUB", "Rust readers that keep headings, lists and bold text", "Works"],
          ["Spreadsheets, CSV and TSV", "Excel and OpenDocument sheets open as tables with captions and column headers", "Works"],
          ["QR codes and barcodes", "Read in images, PDFs and slide pictures. The contents are shown and the address is never followed", "Works"],
          ["Equations", "From Word, PowerPoint, OpenDocument, EPUB, web pages and Markdown, shown as real mathematics and read aloud. Printed equations in photos are read on the device after a one-off download of about 134 MB", "Works"],
          ["Moodle and Common Cartridge course files", "A course outline with each page inside", "Works"],
          ["A lecture projector", "The camera spots a new slide or step and reads it once", "Works"],
          ["PDF accessibility check", "Tags, title, language, text, heading levels and reading order, with page references and repair steps", "Works"],
          ["Web page, Markdown, text and pasted text", "Read directly by the core. Paste text reads the clipboard in one press", "Works"],
          ["HTML and EPUB 3 export", "Written by the core in the current reading profile, with a translation beside the original if you have one", "Works"],
          ["Braille-ready export", "Exists in the core and needs liblouis built for WebAssembly", "Not in the browser yet"],
        ],
        caption: "What the browser version opens and writes",
      },
      { type: "h2", text: "How it is put together" },
      {
        type: "p",
        text: "A file never goes to a server. The browser readers turn it into positioned text or recognised words, the Rust core in WebAssembly builds the document and the interface draws it in your profile. Everything that crosses the boundary between the interface and the core is a documented JSON form, so the browser and the apps will speak the same language.",
      },
      {
        type: "diagram",
        code: `flowchart LR
    F["A file, a photo, the camera or pasted text"] --> R["Readers in the browser<br/>pdf.js, Tesseract, mammoth<br/>and Rust readers in WebAssembly"]
    R --> C["Zacess core<br/>Rust compiled to WebAssembly"]
    C --> D["Document<br/>blocks, runs and confidence"]
    P["Your reading profile"] --> V["Reading view"]
    D --> V
    D --> E["HTML and EPUB 3 export"]
    D --> A["Read aloud, sentence by sentence"]`,
        caption: "From a file to a page you can read, all in the browser",
      },
      { type: "h2", text: "The document model" },
      {
        type: "p",
        text: "Every importer produces one Zacess document and every view and export reads one. A document has pages and blocks in reading order. Text sits in runs. Each run keeps its origin on the page so the reading view can always be traced back to the original. The model carries a schema version: adding an optional field needs no new version, changing a field does, a newer file is refused rather than misread and an older one is upgraded when it is read.",
      },
      {
        type: "diagram",
        code: `erDiagram
    DOCUMENT ||--o{ PAGE : has
    DOCUMENT ||--o{ BLOCK : "has in reading order"
    BLOCK ||--o{ RUN : "holds text as"
    BLOCK ||--|| ORIGIN : "comes from"
    RUN ||--o| ORIGIN : "comes from"
    DOCUMENT {
        int schema_version
        string title
        string source_format
    }
    BLOCK {
        int id
        string type
    }
    RUN {
        string text
        float confidence
        string status
        string original_text
        string link
    }
    ORIGIN {
        int page
        object region
    }`,
        caption: "The Zacess document model",
      },
      {
        type: "table",
        headers: ["Block type", "What it carries"],
        rows: [
          ["heading", "A level from 1 to 6 and its runs"],
          ["paragraph", "Runs and a role: body, quote or code (code keeps its spacing and line breaks)"],
          ["list", "Ordered or not, with items that can nest"],
          ["table", "Rows of cells with header, column span and row span plus an optional caption"],
          ["image", "An optional description, where a missing one means it still needs one"],
          ["equation", "The recognised text, optional LaTeX and MathML and whether it is displayed on its own line"],
          ["page_break", "Nothing"],
        ],
        caption: "The block types",
      },
      {
        type: "table",
        headers: ["Run field", "Meaning"],
        rows: [
          ["text", "The text as it now reads"],
          ["confidence", "How sure the recogniser was, from 0 to 1 with 1 for native text"],
          ["status", "recognised, confirmed once checked or corrected once changed"],
          ["original_text", "The recognised text before a correction, so the original stays one step away"],
          ["origin", "The page and the region of the page the text sits in"],
          ["script", "Superscript or subscript, such as an exponent"],
          ["link", "The address the text links to, which is never fetched"],
        ],
        caption: "What a run of text remembers",
      },
      { type: "h2", text: "The reading profile" },
      {
        type: "p",
        text: "A reading profile is a small JSON document with a version, validated by the core, so a profile can be saved, shared and checked the same way everywhere. The five presets are starting points and every field can be changed.",
      },
      {
        type: "table",
        headers: ["Preset", "Font", "Size", "Line spacing", "Theme"],
        rows: [
          ["Low Vision", "Atkinson Hyperlegible", "24 pt", "1.6", "Yellow on black, with a reading ruler"],
          ["Dyslexia-Friendly", "Lexend, falling back to the system font for now", "16 pt", "1.75", "Black on cream"],
          ["Reduced Visual Clutter", "System", "14 pt", "1.5", "Dark on light, decoration hidden"],
          ["Screen Reader", "System", "14 pt", "1.5", "Dark on light, no ruler"],
          ["Gentle Warm", "System", "14 pt", "1.6", "Warm dark, no ruler"],
        ],
        caption: "The presets",
      },
      {
        type: "table",
        headers: ["Field", "Range"],
        rows: [
          ["font_size_pt", "6 to 96"],
          ["line_spacing", "1 to 3 times the font size"],
          ["paragraph_spacing", "0 to 5 times the font size"],
          ["character_spacing", "0 to 0.5 times the font size"],
          ["column_width", "20 to 150 average character widths"],
          ["contrast", "dark_on_light, light_on_dark, yellow_on_black, black_on_cream, high_contrast_dark, high_contrast_light, deep_contrast_dark, deep_contrast_light, warm_dark or warm_light"],
          ["reading_ruler", "Enabled, position from 0 to 1 and 1 to 5 lines"],
        ],
        caption: "The main reading profile fields",
      },
      {
        type: "table",
        headers: ["Contrast theme", "Text", "Background", "Ratio"],
        rows: [
          ["dark_on_light", "#111111", "#ffffff", "18.9 to 1"],
          ["light_on_dark", "#f5f5f5", "#121212", "17.2 to 1"],
          ["yellow_on_black", "#ffeb3b", "#000000", "17.2 to 1"],
          ["black_on_cream", "#000000", "#fdf6e3", "19.5 to 1"],
          ["high_contrast_dark", "#ffffff", "#000000", "21 to 1"],
          ["high_contrast_light", "#000000", "#ffffff", "21 to 1"],
          ["deep_contrast_dark", "#ffffff", "#000000", "21 to 1"],
          ["deep_contrast_light", "#000000", "#ffffff", "21 to 1"],
          ["warm_dark", "#e5d5b6", "#211b17", "11.7 to 1"],
          ["warm_light", "#342410", "#f4ead5", "12.5 to 1"],
        ],
        caption: "The themes are chosen by ratio, well above the 7 to 1 that WCAG AAA asks for",
      },
      { type: "h2", text: "Reading aloud" },
      {
        type: "p",
        text: "Read aloud uses only voices that run on the device unless online voices are switched on in a clearly labelled setting, because an online voice sends the text it reads to the company that provides the voice. It has play, pause, stop, previous and next sentence and a speed control, highlights the sentence being read and starts from the paragraph last clicked or selected. A link is spoken as its text followed by the word link. The address is read only when a setting asks for it.",
      },
      {
        type: "diagram",
        code: `sequenceDiagram
    actor You
    participant App as Zacess app
    participant Voice as Voice on your device
    You->>App: Tap Play
    App->>Voice: Speak sentence 1
    Voice-->>App: Started
    App->>You: Sentence 1 highlighted
    Voice-->>App: Finished
    App->>Voice: Speak sentence 2
    You->>App: Change the speed
    App->>Voice: Next sentence at the new speed
    You->>App: Pause
    App->>Voice: Pause`,
        caption: "Read aloud, one sentence at a time, from a tap",
      },
      { type: "h2", text: "What stays in the browser" },
      {
        type: "table",
        headers: ["What", "Where it lives", "Leaves the device"],
        rows: [
          ["The file you open", "In memory while the page is open", "Never"],
          ["Recognised text and the document", "In memory while the page is open. In this browser's IndexedDB once you save it to the library", "Never"],
          ["Recordings, study cards and lecture slides", "This browser's IndexedDB, saved a few seconds at a time", "Never, unless you export a backup yourself"],
          ["Reading profile", "This browser's local storage under zacess.profile", "Never"],
          ["Colour mode and panel choice", "Local storage under zacess.theme and zacess.panel", "Never"],
          ["Voices", "The ones already on the device", "Only if online voices are switched on and then only the text being read"],
        ],
        caption: "Where each piece of data lives",
      },
      {
        type: "p",
        text: "The page's content security policy lets it connect only to its own origin. The recogniser, the PDF reader, the equation model and every font are served from the app itself and the equation model is checked against a fixed checksum before it runs. The app has no account, cookie or analytics. The host sends the policy with HSTS and a Permissions-Policy that allows only the camera, the microphone and the screen wake lock for the app itself. A backup or a Word file built to unpack to far more than its size is refused before it can fill the device's memory.",
      },
      { type: "h2", text: "Where it runs" },
      {
        type: "diagram",
        code: `flowchart LR
    V["Your browser"] --> CF["Cloudflare<br/>zacess.com and app.zacess.com"]
    CF --> S["Static files only<br/>page, WebAssembly core, recogniser data, fonts"]
    V --> L["Your files stay here<br/>settings kept in local storage"]`,
        caption: "Static hosting: no server code runs and no file is sent anywhere",
      },
      {
        type: "diagram",
        code: `flowchart LR
    M["zacess<br/>public monorepo under AGPL-3.0"] -- "split workflow" --> C["core<br/>read-only copy"]
    M --> Q["quality<br/>read-only copy"]
    M --> A["app<br/>read-only copy"]
    M --> W["apps/web<br/>app.zacess.com"]
    S["website<br/>zacess.com"]`,
        caption: "One public monorepo, with each part also published as a read-only copy",
      },
      { type: "h2", text: "Beyond the reader" },
      {
        type: "p",
        text: "The contrast themes worked so well in the reader that I wanted them where I spend the rest of my day: in the editor and the terminal. That grew into four more products in the same family. Each one has a full page on zacess.com that updates with every release, so here each gets a short card.",
      },
      {
        type: "p",
        text: "The studio below puts the family on one screen. Pick one of the ten themes, then a scene, a game, a code sample or a starter profile. My scenes are the eight Lua scenes I wrote for my own terminal, which only appear here.",
      },
      { type: "studio" },
      {
        type: "product",
        heading: "Code themes",
        text: "Ten code themes for ten editors and eight terminals, generated from one palette. Eight keep every code colour at 7 to 1 or more on the background. Zacess Warm Dark and Zacess Warm Light are the gentler pair for anyone who finds high contrast too intense: cream on warm brown and dark brown on warm paper with earthy amber, rust, olive and teal, held to 4.5 to 1 instead.",
        href: "https://zacess.com/themes/",
      },
      {
        type: "product",
        heading: "Terminal scenes",
        text: "Zacess Scenes draws 65 calm pixel art scenes in the terminal in the colours of the active Zacess theme and shows how a Rust build stands while you work. Every frame goes through its flash meter, so nothing flashes.",
        href: "https://zacess.com/scenes/",
      },
      {
        type: "product",
        heading: "Terminal games",
        text: "Zacess Games is fourteen original terminal games built on Scenes, with their own sound and music. They include a touch typing trainer and 287 Learn to Code levels across fifteen tracks. Every game is recorded at each release and each frame passes through the same flash meter as Scenes.",
        href: "https://zacess.com/games/",
      },
      { type: "h2", text: "One accessibility profile for every app" },
      {
        type: "p",
        text: "Zacess Profile is the newest part of the family. It is the `zprf` command and a browser extension that read one open file format. A profile states needs rather than colours: a contrast floor, a font and size, reduced motion, a cursor size, a focus ring, line spacing and a line length. `zprf` fills in any colour the profile leaves out, checks every foreground and background pair against WCAG 2.2, checks that neighbouring colours stay apart under simulated protanopia, deuteranopia and tritanopia and writes settings for Ghostty, kitty, WezTerm, Alacritty, tmux, Neovim and VS Code. A profile that fails a pair is never written.",
      },
      {
        type: "p",
        text: "It ties the family together. The ten code themes ship as its starter profiles and its colour vision checks use the same rules as the themes. Its format shares fields with the reader's reading profile, so font, size, spacing, column width, cursor size and reduced motion mean the same thing in both.",
      },
      {
        type: "p",
        text: "It installs with `brew install zacesshq/tap/zacess-profile`, with `cargo install zacess-profile`, with `winget install Zacess.Profile` or from the release binaries for macOS, Linux and Windows. The browser extension applies the same profile to every web page and is in the Chrome Web Store, Firefox Add-ons and Microsoft Edge Add-ons. The code themes are in the Chrome and Firefox stores too. Every tool and every place it installs from is on the [Install](/install) page.",
      },
      { type: "h2", text: "The hard problems" },
      {
        type: "p",
        text: "Contrast on the background was only half the job. Once every theme colour passed, I noticed how often I lost my place. In most themes, mine included, the selection, the line the cursor is on and the current search match were barely lighter than the background. In my dark themes a selection sat at 1.2 to 1.4 to 1, so it could pass for the background. Versions 0.5.0 and 0.6.0 of the themes fixed each one and taught the check to measure them.",
      },
      {
        type: "p",
        text: "Colour blindness needed its own check. The check script simulates protanopia, deuteranopia and tritanopia and fails if two kinds of code, such as functions and types, look the same. When I made Yellow on Black use fewer greens, the first lavender I tried for types failed that check against the blue functions, so I picked a lighter one.",
      },
      {
        type: "p",
        text: "The scenes had to say that a build failed without anything that flashes. A fail scene reads as something gone wrong but moves slowly and then holds. A flash meter checks every scene in all ten themes at four sizes and six motion settings and allows no more than three large changes of brightness in any second.",
      },
      { type: "h2", text: "What I learned" },
      {
        type: "ul",
        items: [
          "Contrast on the background is not enough. The selection, the current line and the find match need measuring too.",
          "A rule only holds when a check enforces it. Every colour comes from one palette file and nothing ships until the checks pass, so a fix lands in every editor at once.",
          "Calm can still be clear. Every state is written on screen as well as shown, so colour or sound is never the only signal.",
          "Automated checks cannot tell me whether the reader is pleasant to use. That needs people who rely on screen readers every day.",
        ],
      },
      { type: "h2", text: "How it is checked" },
      {
        type: "table",
        headers: ["Check", "What it covers"],
        rows: [
          ["Rust tests", "566 across the core, the readers, the WebAssembly functions and the command line"],
          ["Browser app tests", "611 tests in 55 files with Vitest, Testing Library and axe"],
          ["Browser extension", "30 tests of its hand-over to the reader"],
          ["Browser checks", "Playwright in Chromium and WebKit, covering lecture mode, recording, offline use, equations in photos, 400 percent zoom and nothing moving with reduced motion"],
          ["Accessibility", "Zero axe violations at WCAG 2.2 A and AA on every screen plus AAA contrast in the reading view"],
          ["Touch and layout", "15 device profiles on WebKit and Chromium, in light and dark, with no control under 44 pixels and no sideways scroll at 320 pixels or at 200 percent zoom"],
          ["Document quality", "A fixed set of documents is scored on every change for characters, numbers, reading order, headings, line spacing, equations and codes, so a change can never quietly make a document harder to read"],
          ["Supply chain", "Every workflow action pinned to a commit, a dependency review on every pull request and a Rust advisory audit"],
        ],
        caption: "What runs on every change. Counts from the 0.8.0 tree on 22 December 2026",
      },
      { type: "h2", text: "The demos" },
      {
        type: "clip",
        src: `${VID}/open.mp4`,
        poster: `${VID}/open.webp`,
        alt: "A two page PDF of lecture notes is chosen and opens as a reading view with a heading, paragraphs, a list and a table",
        caption: "Opening a PDF: the structure comes back as real headings, lists and tables",
      },
      {
        type: "clip",
        src: `${VID}/scan.mp4`,
        poster: `${VID}/scan.webp`,
        alt: "A photo of a printed handout is chosen, the text recogniser loads and the recognised text appears with a few doubtful words highlighted",
        caption: "A photographed handout: text recognised on the device, doubtful words highlighted",
      },
      {
        type: "clip",
        src: `${VID}/profile.mp4`,
        poster: `${VID}/profile.webp`,
        alt: "The Low Vision preset is chosen, then Dyslexia-Friendly, the text size and line spacing are increased, dark mode is switched on and the settings panel is hidden so the page fills the screen",
        caption: "Presets, text size, dark mode and a hidden panel for focus",
      },
      {
        type: "clip",
        src: `${VID}/read-aloud.mp4`,
        poster: `${VID}/read-aloud.webp`,
        captions: `${VID}/read-aloud.en.vtt`,
        alt: "The Play button is pressed and each sentence is highlighted as a voice reads it, then the speed is raised and playback is paused",
        caption: "Turn the sound on for this one: each sentence is highlighted as it is spoken",
      },
      {
        type: "clip",
        src: `${VID}/links-export.mp4`,
        poster: `${VID}/links-export.webp`,
        alt: "A PDF with two links is opened, the list of links in the document is shown, an address appears on focus and an EPUB is downloaded",
        caption: "The links list and an EPUB download",
      },
      {
        type: "clip",
        src: `${VID}/phone.mp4`,
        poster: `${VID}/phone.webp`,
        alt: "On an iPhone sized screen a photo is taken, the text is recognised, the document opens and the settings panel is hidden",
        caption: "On a phone: Take a photo, read it, hide the panel",
      },
      {
        type: "clip",
        src: `${VID}/site-tour.mp4`,
        poster: `${VID}/site-tour.webp`,
        alt: "The Zacess website home page with the tagline highlighted word by word, the colour mode menu set to dark and the How it works page",
        caption: "The website at zacess.com",
      },
      {
        type: "clip",
        src: `${VID}/themes.mp4`,
        poster: `${VID}/themes.webp`,
        alt: "The code themes page at zacess.com as it was with the original four themes: the theme menu switches between Zacess Light, Dark, Yellow on Black and Cream, the language menu switches between TypeScript, Python, Rust and HTML, then the page scrolls to the four-theme grid and the install cards",
        caption: "The code themes page with the original four themes, each on each language",
      },
      {
        type: "image",
        src: `${IMG}/themes/ten-themes.webp`,
        alt: "The ten Zacess code themes on the same TypeScript and Python sample, in five rows of two: Light and Dark, Yellow on Black and Cream, High Contrast Dark and Light, Deep Contrast Dark and Light, then Warm Dark and Warm Light. Each panel is headed with the theme's name",
        caption: "All ten code themes today, each on the same sample",
      },
      { type: "h2", text: "How it has grown" },
      {
        type: "table",
        headers: ["When", "What arrived"],
        rows: [
          ["11 October 2026", "The zacesshq organisation, the name and the brand"],
          ["13 October 2026", "zacess.com, the browser version at app.zacess.com and the first release of the code themes"],
          ["28 October 2026", "Zacess Scenes 0.1.0, calm scenes for the terminal in the same palette"],
          ["29 October 2026", "Code themes 0.6.1 with eight themes in six stores and Zacess Games 0.1.0 and 0.2.0"],
          ["30 October 2026", "Scenes 0.5.0 with a follow mode that reacts to every command in a shell"],
          ["1 November 2026", "Scenes 0.5.1, which keeps follow mode running on Windows when a long log is emptied"],
          ["3 November 2026", "Scenes 0.6.0 on crates.io, Homebrew and winget; Games 0.3.0 with Learn to Code levels edited in place; the reader's first tagged release, 0.1.0, with the Deep Contrast reading themes"],
          ["4 November 2026", "Games 0.4.0 with the Homebrew and winget packages kept at each release"],
          ["5 November 2026", "Zacess Profile 0.1.0 to 0.2.1, one accessibility profile for terminals, editors and the browser"],
          ["6 November 2026", "Profile 0.2.2 with the browser extension in the Chrome, Firefox and Edge stores"],
          ["8 November 2026", "The reader 0.2.0 with the Warm reading themes. Code themes 1.0.0 with the Warm pair, which took the family to ten, plus all ten as Chrome and Firefox themes. Scenes 1.0.0 in solid pixel art with 26 new scenes, 65 in all. Games 1.0.0 with pixel art boards. Profile 1.0.0 with ten starter profiles"],
          ["6 and 7 December 2026", "Code themes 1.1.0 to 1.3.0: every theme passing an independent colour vision audit, Obsidian accent variables and a status bar button in VS Code that switches theme. Scenes and Games 1.1.1 in the new colours"],
          ["15 December 2026", "The reader 0.3.0 with PowerPoint, OpenDocument, RTF, EPUB, spreadsheets, QR codes, chart tables, 14 document languages and a PDF accessibility check. Code themes 1.4.0 with Zellij"],
          ["16 December 2026", "The reader 0.4.0 to 0.6.0 with a browser extension, the library, study cards, recording, equations, translations side by side and offline reading"],
          ["22 December 2026", "The reader 0.7.0 with lecture mode, one-press paste and a security and accessibility audit, then 0.8.0 with equations read from photos and course files and SmartArt in the browser"],
        ],
        caption: "Dates from each repository's releases",
      },
      { type: "h2", text: "What is next" },
      {
        type: "p",
        text: "Much of the first two phases now works in the browser: lecture mode, recording, the extension, study cards, translations side by side, QR codes and equations. What is left of them needs real devices: a projector in a real lecture theatre, recording that survives a phone's screen lock and the apps. The core also has questions answered only from your own material and a local-first sync engine, which still need interfaces. The roadmap works through it all in phases, each useful on its own and each tested with people who have different access needs before it ships.",
      },
      {
        type: "table",
        headers: ["Phase", "What it brings"],
        rows: [
          ["v0", "A two-week test build on real devices, used by people who rely on screen readers every day"],
          ["v1", "Lecture mode and lecture audio on the device. Both work in the browser and wait for testing in real lectures and on phones"],
          ["v2", "Universal capture with a browser extension, study and bilingual reading, QR codes, maths and more file formats. The browser parts shipped in December and the apps are left"],
          ["v3", "Lecturer mode with a live slide feed for every student, accessible collaboration and connections to learning platforms and storage"],
          ["v4", "Optional helpers that describe a diagram or explain a block more simply, always labelled and kept affordable with batching and prompt caching"],
        ],
        caption: "The phases come from the roadmap issues in the repository",
      },
      {
        type: "p",
        text: "Alongside the phases come the apps for Windows, macOS, Linux, iOS and Android on the same core, an interface ready for translation (English is the only interface language for now) and research into a Zacess typeface for low vision. The roadmap lives in the issues of the repository and anyone is welcome to join in. Beside the reader, [Zacess Games](https://zacess.com/games/) takes ideas for new games through a game idea form in its repository and extra Trace, Relay and Learn to Code levels can be written in Lua without building anything.",
      },
    ],
}

export default _zacess
