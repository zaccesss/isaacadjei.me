import type { Project } from "../index"

const IMG = "/images/projects/zacess"
const VID = "/videos/projects/zacess"

const _zacess: Project = {
    id: "zacess",
    title: "Zacess: Make Every Page Accessible",
    description:
      "A free, open-source app that turns PDFs, letters, slides, photos and web pages into clear text in your own reading profile and reads them aloud. Your files never leave your device.",
    longDescription:
      "Zacess (said like success, from the Latin cēdō, the root of both access and success) is for anyone who finds standard documents hard to read. Open a PDF, a photo of a letter, a Word file or a web page and it comes back as clear text, set the way your eyes need it. It reads the page aloud, records sound and reads slides, boards and pages through the camera.\n\nI read with one eye. Contrast, size and spacing are practical needs for me. The tools that help are scattered and some keep your files on someone else's server. Zacess is the single tool I wanted: it does the work in the browser, never uploads a file, needs no account and tracks nothing.\n\nThe same checked colours grew into a family of tools: code themes, an accessibility profile, a contrast checker, terminal scenes and terminal games.",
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
    cover: `${IMG}/cover-v3.webp`,
    coverDark: `${IMG}/cover-dark-v3.webp`,
    order: 2,
    status: "live",
    ongoing: true,
    images: [
      `${IMG}/app-home.webp`,
      `${IMG}/app-light-v2.webp`,
      `${IMG}/app-dark-v2.webp`,
      `${IMG}/reading-profile-v2.webp`,
      `${IMG}/scan-doubtful-v2.webp`,
      `${IMG}/links-list-v2.webp`,
      `${IMG}/capture.webp`,
      `${IMG}/phone-v2.webp`,
      `${IMG}/site-home-v2.webp`,
      `${IMG}/site-studio.webp`,
      `${IMG}/themes/ten-themes-v2.webp`,
      `${IMG}/contrast/report.webp`,
      `${IMG}/scenes/watch-pass-v3.webp`,
      `${IMG}/scenes/koi-pond-v3.webp`,
      `${IMG}/games/menu-v2.webp`,
      `${IMG}/games/learn-to-code-v3.webp`,
    ],
    github: "https://github.com/zacesshq/zacess",
    website: "https://zacess.com",
    demo: "https://app.zacess.com",
    demoLabel: "Open the app",
    getInvolved: {},
    date: "2026",
    highlights: [
      "One reading profile for every page: font, size, spacing, column width, colours and a ruler, with five presets to start from",
      "Text recognition on the device, with the doubtful words marked so you can check them",
      "Read aloud from a tap, one highlighted sentence at a time, with the voices already on the device",
      "Capture: point the camera at a screen, a board or a page and each new slide is straightened, read once and kept",
      "Works offline after one visit, with a library, cards to remember things, recording and translations side by side",
      "Zero axe violations at WCAG 2.2 A and AA, with no control smaller than 44 pixels",
    ],
    releaseRepos: [
      { name: "Zacess app", repo: "zacesshq/zacess" },
      { name: "Zacess Themes", repo: "zacesshq/themes" },
      { name: "Zacess Profile", repo: "zacesshq/profile" },
      { name: "Zacess Contrast", repo: "zacesshq/contrast" },
      { name: "Zacess Scenes", repo: "zacesshq/scenes" },
      { name: "Zacess Games", repo: "zacesshq/games" },
    ],
    links: [
      { label: "Install every Zacess tool", url: "/install" },
      { label: "Documentation", url: "https://zacess.com/docs/" },
      { label: "Discussions", url: "https://github.com/orgs/zacesshq/discussions" },
    ],
    clips: [
      {
        src: `${VID}/read-aloud-v2.mp4`,
        poster: `${VID}/read-aloud-v2.webp`,
        captions: `${VID}/read-aloud-v2.en.vtt`,
        alt: "The Play button is pressed and each sentence of a letter is highlighted as a voice reads it, then the speed is raised and playback is paused",
        caption: "Turn the sound on for this one: each sentence is highlighted as it is spoken",
      },
      {
        src: `${VID}/scan-v2.mp4`,
        poster: `${VID}/scan-v2.webp`,
        alt: "A photo of a printed letter about a meter reading is shown, then opened. The recognised text appears with six pieces to check, such as the meter number and the account number, highlighted with a dotted underline",
        caption: "A photographed letter: text recognised on the device, doubtful numbers marked for checking",
      },
      {
        src: `${VID}/capture-v2.mp4`,
        poster: `${VID}/capture-v2.webp`,
        alt: "On the Capture page the camera is started in front of three slides on a wall. Each slide is read once as it appears, the camera is stopped, the capture is saved to the library and all three slides open as one document",
        caption: "Capture: three slides on a wall read as they appear and saved as one document",
      },
      {
        src: `${VID}/profile-v2.mp4`,
        poster: `${VID}/profile-v2.webp`,
        alt: "The Text panel is opened. The page changes to the Low Vision, Dyslexia-Friendly and Gentle Warm presets in turn, the text is made larger three times and the panel is closed so the page fills the space",
        caption: "Presets and text size, changing the page as you choose",
      },
      {
        src: `${VID}/links-export-v2.mp4`,
        poster: `${VID}/links-export-v2.webp`,
        alt: "In an open PDF a link shows its address when it is pointed at, the list of five links in the document is opened and an EPUB is downloaded",
        caption: "The links list and an EPUB download",
      },
      {
        src: `${VID}/phone-v2.mp4`,
        poster: `${VID}/phone-v2.webp`,
        alt: "On a phone screen Take a photo opens the camera, a printed letter from a library is photographed and checked, then opened as a document with its text ready to read or play",
        caption: "On a phone: photograph a letter and read it",
      },
      {
        src: `${VID}/site-tour-v2.mp4`,
        poster: `${VID}/site-tour-v2.webp`,
        alt: "The Zacess website: the home page, the studio playing two terminal scenes in Zacess Warm Dark, what the app does, how it works, the newest versions and the same page in dark mode",
        caption: "The website at zacess.com",
      },
      {
        src: `${VID}/themes-v2.mp4`,
        poster: `${VID}/themes-v2.webp`,
        alt: "The code themes page at zacess.com: one code sample in five themes, then in Python and Rust, the table of which theme suits whom and a recording of the VS Code status bar button switching from dark to light",
        caption: "The code themes page, with the status bar button in VS Code",
      },
    ],
    sections: [
      { type: "h2", text: "See it work" },
      {
        type: "clip",
        src: `${VID}/open-v2.mp4`,
        poster: `${VID}/open-v2.webp`,
        alt: "Choose a file is pressed and a two page PDF newsletter opens as a reading view with headings, a bulleted list, a table and a numbered list. The Contents panel then jumps to the dates",
        caption: "Opening a PDF: the structure comes back as real headings, lists and tables",
      },
      { type: "h2", text: "Why I built it" },
      {
        type: "p",
        text: "It began with my own lecture slides. The same problem turns up in letters, forms and meeting notes: they arrive in the formats that are hardest to read, such as print on paper, slides on a screen, PDFs with no text layer and photos of whiteboards. A screen magnifier does one job, a video magnifier another and a service for disabled students costs money and holds your files on someone else's server. I wanted one tool that lets me set the page the way my eyes need it, reads it aloud and never asks me to hand over the file. It is for anyone who reads, records or takes notes. There is a [blog post](/blog/building-zacess-a-reader-that-respects-the-file) with the story of the first version, shown as it looked in October.",
      },
      { type: "h2", text: "What it opens" },
      {
        type: "table",
        headers: ["Input", "How it is read"],
        rows: [
          ["PDF with a text layer", "pdf.js gives each page's positioned text and link annotations to the core"],
          ["PDF page with no text", "Drawn to a canvas and recognised with Tesseract"],
          ["Photo or scan", "Tesseract in a worker, with the photo's rotation respected and large images capped at 12 million pixels"],
          ["A photo taken in the app", "Take a photo uses the camera of a phone or a computer. Check each photo, take it again or add more, then open them as the pages of one document"],
          ["Word file (.docx)", "mammoth turns it into HTML and the core reads that"],
          ["PowerPoint, OpenDocument text and slides", "A Rust reader for Office and OpenDocument packages, with SmartArt read as nested lists and chart values as tables"],
          ["RTF and EPUB", "Rust readers that keep headings, lists and bold text"],
          ["Spreadsheets, CSV and TSV", "Excel and OpenDocument sheets open as tables with captions and column headers"],
          ["QR codes and barcodes", "Read in images, PDFs and slide pictures. The contents are shown and the address is never followed"],
          ["Equations", "From Word, PowerPoint, OpenDocument, EPUB, web pages and Markdown, shown as real mathematics and read aloud. Printed equations in photos are read on the device after a one-off download of about 134 MB"],
          ["Moodle and Common Cartridge course files", "A course outline with each page inside"],
          ["A screen, a board or a page seen through the camera", "Capture finds the slide in the picture, straightens it and reads each new one once"],
          ["PDF accessibility check", "Tags, title, language, text, heading levels and reading order, with page references and repair steps"],
          ["Web page, Markdown, text and pasted text", "Read directly by the core. Paste text reads the clipboard in one press"],
          ["HTML and EPUB 3 export", "Written by the core in the current reading profile, with a translation beside the original if you have one"],
        ],
        caption: "What the browser version opens and writes",
      },
      {
        type: "p",
        text: "Links inside a document become real links with a list of them. No address is ever fetched. Saved documents go in a library and cards export to Anki and Notion. A braille-ready export exists in the core and waits for liblouis to be built for WebAssembly.",
      },
      { type: "h2", text: "How it is put together" },
      {
        type: "p",
        text: "A file never goes to a server. The browser readers turn it into positioned text or recognised words, the Rust core in WebAssembly builds the document and the interface draws it in your profile. Everything that crosses the boundary between the interface and the core is a documented JSON form. The browser and the apps will speak the same language.",
      },
      {
        type: "diagram",
        code: `flowchart TB
    F["A file, a photo, the camera or pasted text"] --> R["Readers in the browser<br/>pdf.js, Tesseract, mammoth<br/>and Rust readers in WebAssembly"]
    R --> C["Zacess core<br/>Rust compiled to WebAssembly"]
    C --> D["Document<br/>blocks, runs and confidence"]
    P["Your reading profile"] --> V["Reading view"]
    D --> V
    D --> E["HTML and EPUB 3 export"]
    D --> A["Read aloud,<br/>sentence by sentence"]`,
        caption: "From a file to a page you can read, all in the browser",
      },
      {
        type: "p",
        text: "The core is written in Rust and compiled to WebAssembly (952 KB, 375 KB compressed). It lays out text, finds the reading order, marks every doubtful word and writes the document. The same code runs in the browser now and will run inside the desktop and mobile apps later. pdf.js reads PDFs, Tesseract recognises pictures and mammoth turns Word files into HTML before the core takes over. Rust readers in modules of their own open PowerPoint, OpenDocument, RTF, EPUB and spreadsheets and read QR codes, chart values and equations. Each one loads only when a file needs it. The interface is React with shadcn/ui on Radix.",
      },
      { type: "h3", text: "The document model" },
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
        type: "p",
        text: "A block is a heading, a paragraph, a list, a table, an image, an equation or a page break. A paragraph can also be a quotation or a piece of code, which keeps its spacing and line breaks. An image with no description is marked as still needing one. Each run of text carries what is known about it:",
      },
      {
        type: "table",
        headers: ["Field", "What it keeps"],
        rows: [
          ["Text", "The words as they now read"],
          ["Confidence", "How sure the recogniser was, from 0 to 1. Text that was never a picture counts as 1"],
          ["Status", "Recognised, confirmed once checked or corrected once changed"],
          ["Original text", "What was recognised before a correction. The original stays one step away"],
          ["Origin", "The page and the region of the page the text sits in"],
          ["Script", "Whether the text is raised or lowered, such as an exponent"],
          ["Link", "The address the text links to, which is never fetched"],
          ["LaTeX", "The equation the text stands for, beside the same equation in plain words"],
        ],
        caption: "What a run of text remembers",
      },
      {
        type: "p",
        text: "The full list is in the [document model guide](https://zacess.com/docs/reader/document-model/).",
      },
      { type: "h3", text: "Where it runs" },
      {
        type: "diagram",
        code: `flowchart LR
    V["Your browser"] --> CF["Cloudflare<br/>zacess.com and<br/>app.zacess.com"]
    CF --> S["Static files only<br/>page, WebAssembly<br/>core, recogniser<br/>data and fonts"]
    V --> L["Your files stay here<br/>settings kept in<br/>local storage"]`,
        caption: "Static hosting: no server code runs and no file is sent anywhere",
      },
      {
        type: "diagram",
        code: `flowchart LR
    M["zacess<br/>public monorepo<br/>under AGPL-3.0"] --> C["core<br/>read-only copy"]
    M --> Q["quality<br/>read-only copy"]
    M --> A["app<br/>read-only copy"]
    M --> W["apps/web<br/>app.zacess.com"]
    S["website<br/>zacess.com"]`,
        caption: "One public monorepo, with a split workflow that also publishes each part as a read-only copy",
      },
      { type: "h2", text: "The reading profile" },
      {
        type: "p",
        text: "A reading profile is a small JSON document with a version, validated by the core. It can be saved, shared and checked the same way everywhere. The five presets are starting points and every field can be changed.",
      },
      {
        type: "table",
        headers: ["Preset", "Font", "Size", "Line spacing", "Theme"],
        rows: [
          ["Low Vision", "Atkinson Hyperlegible", "24\u00a0pt", "1.6", "Yellow on black, with a reading ruler"],
          ["Dyslexia-Friendly", "Lexend, falling back to the system font for now", "16\u00a0pt", "1.75", "Black on cream"],
          ["Reduced Visual Clutter", "System", "14\u00a0pt", "1.5", "Dark on light, decoration hidden"],
          ["Screen Reader", "System", "14\u00a0pt", "1.5", "Dark on light, no ruler"],
          ["Gentle Warm", "System", "14\u00a0pt", "1.6", "Warm dark, no ruler"],
        ],
        caption: "The presets",
      },
      {
        type: "table",
        headers: ["Setting", "Range"],
        rows: [
          ["Text size", "6 to 96\u00a0pt"],
          ["Line spacing", "1 to 3 times the text size"],
          ["Space after a paragraph", "0 to 5 times the text size"],
          ["Space between letters", "0 to 0.5 times the text size"],
          ["Column width", "20 to 150 average characters"],
          ["Reading ruler", "On or off and 1 to 5 lines tall. It follows the pointer, the keyboard and the sentence being read"],
        ],
        caption: "How far each setting goes",
      },
      {
        type: "p",
        text: "The colours come as ten contrast themes. I chose them by ratio: the lowest is 11.7 to 1, well above the 7 to 1 that WCAG AAA asks for. High Contrast and Deep Contrast are both plain black and white. They differ in their links, focus outline and ruler.",
      },
      {
        type: "swatches",
        items: [
          { name: "Dark text on white", text: "#111111", background: "#ffffff" },
          { name: "Black text on cream", text: "#000000", background: "#fdf6e3" },
          { name: "High Contrast Light", text: "#000000", background: "#ffffff" },
          { name: "Deep Contrast Light", text: "#000000", background: "#ffffff" },
          { name: "Warm Light", text: "#342410", background: "#f4ead5" },
          { name: "Light text on near black", text: "#f5f5f5", background: "#121212" },
          { name: "Yellow text on black", text: "#ffeb3b", background: "#000000" },
          { name: "High Contrast Dark", text: "#ffffff", background: "#000000" },
          { name: "Deep Contrast Dark", text: "#ffffff", background: "#000000" },
          { name: "Warm Dark", text: "#e5d5b6", background: "#211b17" },
        ],
        caption: "The ten contrast themes in their own colours, with the ratio of text to background",
      },
      {
        type: "p",
        text: "The [reading profiles guide](https://zacess.com/docs/reader/reading-profiles/) explains every setting.",
      },
      { type: "h2", text: "Reading aloud" },
      {
        type: "p",
        text: "Read aloud starts from a tap, which lets it work on iPhone and iPad. It uses only voices that run on the device unless online voices are switched on in a clearly labelled setting. An online voice sends the text it reads to the company that provides it. It has play, pause, stop, previous and next sentence and a speed control, highlights the sentence being read and starts from the paragraph last clicked or selected. A link is spoken as its text followed by the word link. The address is read only when a setting asks for it.",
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
          ["Recordings, cards and captures", "This browser's IndexedDB. A recording or a capture is saved as it goes", "Never, unless you export a backup yourself"],
          ["Reading profile", "This browser's local storage under zacess.profile", "Never"],
          ["Colour mode, languages and voice choices", "This browser's local storage, each under a name that starts with zacess.", "Never"],
          ["Voices", "The ones already on the device", "Only if online voices are switched on and then only the text being read"],
        ],
        caption: "Where each piece of data lives",
      },
      {
        type: "p",
        text: "The page's content security policy lets it connect only to its own origin. The recogniser, the PDF reader, the equation model and every font are served from the app itself and the equation model is checked against a fixed checksum before it runs. The app has no account, cookie or analytics. The host sends the policy with HSTS and a Permissions-Policy that allows only the camera, the microphone and the screen wake lock for the app itself. A backup or a Word file built to unpack to far more than its size is refused before it can fill the device's memory.",
      },
      { type: "h2", text: "Beyond the app" },
      {
        type: "p",
        text: "The contrast themes worked so well in the app that I wanted them where I spend the rest of my day: in the editor and the terminal. That grew into five more tools in the same colours.",
      },
      {
        type: "ul",
        items: [
          "[Code themes](https://zacess.com/themes/): ten themes for ten editors and eight terminals, with every code colour measured",
          "[Terminal scenes](https://zacess.com/scenes/): 65 calm pixel art scenes that show how a Rust build stands and never flash",
          "[Terminal games](https://zacess.com/games/): fourteen original games, with a touch typing trainer and 287 Learn to Code levels among them",
          "[Accessibility profile](https://zacess.com/profile/): your needs stated once, then written as settings for seven apps and every web page",
          "[Contrast checker](https://github.com/zacesshq/contrast): measures any terminal theme on the surfaces a terminal really draws",
        ],
      },
      {
        type: "p",
        text: "The studio puts the family on one screen. Pick one of the ten themes, then a scene, a game, a code sample or a starter profile. My scenes are the eight Lua scenes I wrote for my own terminal, which only appear here.",
      },
      { type: "studio" },
      { type: "h2", text: "Code themes, scenes and games" },
      {
        type: "p",
        text: "Ten code themes for ten editors and eight terminals come from one palette. Eight keep every code colour at 7 to 1 or more on the background. Zacess Warm Dark and Zacess Warm Light are the gentler pair for anyone who finds high contrast too intense: cream on warm brown and dark brown on warm paper with earthy amber, rust, olive and teal, held to 4.5 to 1 instead. The selection, the current line and the find match always stand out, measured by the same check as the colours.",
      },
      {
        type: "image",
        src: `${IMG}/themes/ten-themes-v2.webp`,
        alt: "The ten Zacess code themes on the same TypeScript and Python sample, in five rows with a light theme beside its dark partner: Light and Dark, Cream and Yellow on Black, High Contrast, Deep Contrast and Warm. Each panel is headed with the theme's name",
        caption: "All ten code themes in their light and dark pairs, each on the same sample",
      },
      {
        type: "p",
        text: "They are in the [VS Code](https://marketplace.visualstudio.com/items?itemName=zacess.zacess-themes), Open VSX, JetBrains, Zed and Obsidian stores and there are Chrome and Firefox themes too. A button in the VS Code status bar switches between the light and the dark of a pair.",
      },
      { type: "h3", text: "Zacess Scenes" },
      {
        type: "p",
        text: "Scenes draws 65 calm pixel art scenes in the terminal in the colours of the active Zacess theme. Its watch mode shows how a Rust build stands while you work and its follow mode reacts to every command. Every frame goes through a flash meter and nothing flashes. It installs with Homebrew or Cargo.",
      },
      { type: "h3", text: "Zacess Games" },
      {
        type: "p",
        text: "Games is fourteen original terminal games built on Scenes, with their own sound and music. They include a touch typing trainer and 287 Learn to Code levels across fifteen tracks that you edit in place and move between. Real play of every game is recorded at each release and each frame passes through the same flash meter as Scenes.",
      },
      { type: "h2", text: "One accessibility profile for every app" },
      {
        type: "p",
        text: "Zacess Profile is the `zprf` command and a browser extension that read one open file format. A profile states needs rather than colours: a contrast floor, a font and size, reduced motion, a cursor size, a focus ring, line spacing and a line length. `zprf` fills in any colour the profile leaves out, checks every foreground and background pair against WCAG 2.2, checks that neighbouring colours stay apart under simulated protanopia, deuteranopia and tritanopia and writes settings for Ghostty, kitty, WezTerm, Alacritty, tmux, Neovim and VS Code. A profile that fails a pair is never written.",
      },
      {
        type: "p",
        text: "It ties the family together. The ten code themes ship as its starter profiles, each measured on 224 colour pairs. Its colour vision checks use the same rules as the themes. Its format shares fields with the app's reading profile. Font, size, spacing, column width, cursor size and reduced motion mean the same thing in both.",
      },
      {
        type: "p",
        text: "It installs with `brew install zacesshq/tap/zacess-profile`, with `cargo install zacess-profile`, with `winget install Zacess.Profile` or from the release binaries for macOS, Linux and Windows. The browser extension applies the same profile to every web page and is in the Chrome Web Store, Firefox Add-ons and Microsoft Edge Add-ons. The code themes are in the Chrome and Firefox stores too. Every tool and every place it installs from is on the [Install](/install) page.",
      },
      { type: "h2", text: "A contrast check for any terminal theme" },
      {
        type: "p",
        text: "Zacess Contrast is the newest part of the family. Themes are shared with no word on whether their colours can be read. `zacess-contrast` reads the theme file itself, from Windows Terminal, iTerm2, Alacritty, kitty, Ghostty or WezTerm or as a Base16 or Base24 palette. It measures every colour on the surface the terminal really draws it on: selected text on the selection, cursor text on the cursor and a translucent colour on what shows through it. A colour the file leaves out is reported as not checked and never guessed.",
      },
      {
        type: "p",
        text: "The floor is the 4.5 to 1 that WCAG 2.2 asks for at level AA. With `--level aaa` it is 7 to 1. Two signal colours that may look alike under simulated protanopia, deuteranopia or tritanopia are listed as advice. The report is a table in plain words, JSON with a published schema or SARIF for GitHub code scanning. It exits with the same codes as Profile, which lets a build refuse a theme that fails.",
      },
      {
        type: "table",
        headers: ["Result", "Pair", "Measured", "Floor"],
        rows: [
          ["Fail", "Selected text on the selection", "1.89 to 1", "4.5 to 1"],
          ["Fail", "Blue on the background", "2.75 to 1", "4.5 to 1"],
          ["Advisory", "Black on the background, a slot that programs often use as a background", "1 to 1", "4.5 to 1"],
          ["Advisory", "Red and green, too close under deuteranopia", "0.039", "0.04"],
          ["Advisory", "Bright red and bright green, too close under deuteranopia", "0.034", "0.04"],
          ["Advisory", "Bright blue and bright magenta, too close under protanopia", "0.038", "0.04"],
        ],
        caption: "What it reports for a sample theme with two faults, with the 20 passing pairs left out. The last three are a distance between two colours",
      },
      {
        type: "p",
        text: "It installs with `cargo install zacess-contrast`, runs through Node with `npx zacess-contrast theme.toml` and has release binaries for macOS, Linux and Windows. The code is under Apache-2.0 on [GitHub](https://github.com/zacesshq/contrast).",
      },
      { type: "h2", text: "The hard problems and what I learned" },
      {
        type: "p",
        text: "Contrast on the background was only half the job. Once every theme colour passed, I noticed how often I lost my place. In most themes, mine included, the selection, the line the cursor is on and the current search match were barely lighter than the background. In my dark themes a selection sat at 1.2 to 1.4 to 1, which could pass for the background. Versions 0.5.0 and 0.6.0 of the themes fixed each one and taught the check to measure them.",
      },
      {
        type: "p",
        text: "Colour blindness needed its own check. The check script simulates protanopia, deuteranopia and tritanopia and fails if two kinds of code, such as functions and types, look the same. When I made Yellow on Black use fewer greens, the first lavender I tried for types failed that check against the blue functions. I picked a lighter one.",
      },
      {
        type: "p",
        text: "The scenes had to say that a build failed without anything that flashes. A fail scene reads as something gone wrong but moves slowly and then holds. A flash meter checks every scene in all ten themes at four sizes and six motion settings and allows no more than three large changes of brightness in any second.",
      },
      {
        type: "p",
        text: "Capture had to tell a new slide from the same one seen again. A slide that filled only part of the picture, stood at an angle or shared its title bar with the one before was often taken for the last one. The app now finds the slide in the picture and straightens it before it compares anything. Greyed out bullets and dimmed lights no longer count as a new slide.",
      },
      { type: "h3", text: "What I learned" },
      {
        type: "ul",
        items: [
          "Contrast on the background is not enough. The selection, the current line and the find match need measuring too.",
          "A rule only holds when a check enforces it. Every colour comes from one palette file and nothing ships until the checks pass. A fix lands in every editor at once.",
          "Calm can still be clear. Every state is written on screen as well as shown. Colour or sound is never the only signal.",
          "A name tells people whether a tool is for them. The page that reads a screen through the camera was called Lecture, although it works in any meeting. It is called Capture now.",
          "Automated checks cannot tell me whether the app is pleasant to use. That needs people who rely on screen readers every day.",
        ],
      },
      { type: "h2", text: "How it is checked" },
      {
        type: "table",
        headers: ["Check", "What it covers"],
        rows: [
          ["Rust tests", "601 across the core, the readers, the WebAssembly functions and the command line"],
          ["Browser app tests", "706 tests in 61 files with Vitest, Testing Library and axe"],
          ["Browser extension", "30 tests of its hand-over to the app"],
          ["Browser checks", "Playwright in Chromium and WebKit, covering Capture, recording, offline use, equations in photos and nothing moving with reduced motion"],
          ["Accessibility", "Zero axe violations at WCAG 2.2 A and AA on every screen plus AAA contrast in the reading view"],
          ["Touch and layout", "Every page in light and dark from 320 to 1440 pixels wide and at 400 percent zoom with wider text spacing, plus five touch devices from an iPhone SE to an iPad Pro, with no control under 44 pixels and no sideways scroll"],
          ["Document quality", "A fixed set of documents is scored on every change for characters, numbers, reading order, headings, line spacing, equations and codes. A change can never quietly make a document harder to read"],
          ["Supply chain", "Every workflow action pinned to a commit, a dependency review on every pull request and a Rust advisory audit"],
        ],
        caption: "What runs on every change. Counts from the 0.10.0 tree on 23 December 2026",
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
          ["3 November 2026", "Scenes 0.6.0 on crates.io and Homebrew; Games 0.3.0 with Learn to Code levels edited in place; the app's first tagged release, 0.1.0, with the Deep Contrast reading themes"],
          ["4 November 2026", "Games 0.4.0 with its packages made again at each release"],
          ["5 November 2026", "Zacess Profile 0.1.0 to 0.2.1, one accessibility profile for terminals, editors and the browser"],
          ["6 November 2026", "Profile 0.2.2 with the browser extension in the Chrome, Firefox and Edge stores"],
          ["8 November 2026", "The app 0.2.0 with the Warm reading themes. Code themes 1.0.0 with the Warm pair, which took the family to ten, plus all ten as Chrome and Firefox themes. Scenes 1.0.0 in solid pixel art with 26 new scenes, 65 in all. Games 1.0.0 with pixel art boards. Profile 1.0.0 with ten starter profiles"],
          ["6 and 7 December 2026", "Code themes 1.1.0 to 1.3.0: every theme passing an independent colour vision audit, Obsidian accent variables and a status bar button in VS Code that switches theme. Scenes and Games 1.1.1 in the new colours"],
          ["15 December 2026", "The app 0.3.0 with PowerPoint, OpenDocument, RTF, EPUB, spreadsheets, QR codes, chart tables, 14 document languages and a PDF accessibility check. Code themes 1.4.0 with Zellij and a clearer selection in Warm Light, carried into Profile 1.1.0"],
          ["16 December 2026", "The app 0.4.0 to 0.6.0 with a browser extension, the library, cards, recording, equations, translations side by side and offline reading. The first contrast checker on crates.io"],
          ["22 December 2026", "The app 0.7.0 with slides read through the camera, one-press paste and a security and accessibility audit, then 0.8.0 with equations read from photos and course files and SmartArt in the browser"],
          ["23 December 2026", "The app 0.9.0 with captures that survive a crash and slides straightened before they are read, then 0.10.0 with a calmer look, photos from a computer's camera, a normal address for every page and a way to delete any slide, picture or recording. Code themes 1.5.0 and 1.6.0 with search results you can read in six more apps and a VS Code button that works while VS Code follows the system. Zacess Contrast 0.3.0, the first release from its own repository"],
        ],
        caption: "Dates from each repository's releases",
      },
      {
        type: "p",
        text: "Every change is in the [app's changelog](https://github.com/zacesshq/zacess/blob/main/CHANGELOG.md).",
      },
      { type: "h2", text: "What is next" },
      {
        type: "p",
        text: "Most of the first three phases now works in the browser: opening and reading files, recording, Capture, cards, translations side by side and equations. What is left needs real devices: the apps for each platform, recording with the screen locked and tests with a real projector and with people who use a screen reader every day. Correcting a misread word, named profiles, transcripts, braille-ready files and version history are built in the core and still need a place in the app. The roadmap works through it all in phases, each useful on its own and each tested with people who have different access needs before its first full release.",
      },
      {
        type: "table",
        headers: ["Phase", "What it brings"],
        rows: [
          ["v0", "Documents anyone can read: opening files, reading profiles, read aloud, marks on doubtful words, the library and exports all work in the browser. A two-week test build on real devices comes next"],
          ["v1", "What was said and shown: recording and Capture work in the browser. Transcripts, captions and one timeline to jump around are built in the core"],
          ["v2", "What you want to remember: cards, goals, equations and two languages side by side work in the browser. Joined handwriting and more interface languages are planned"],
          ["v3", "People and organisations: a live slide feed that everyone in the room reads in their own profile, sharing with permissions, connections to storage and learning platforms and an optional account that syncs your library"],
          ["v4", "Optional helpers that describe a diagram, explain a passage simply or answer from your own documents with their sources, on your device first and always labelled"],
        ],
        caption: "The phases come from the roadmap on zacess.com",
      },
      {
        type: "p",
        text: "Alongside the phases come the apps for Windows, macOS, Linux, iOS and Android on the same core, an interface ready for translation (English is the only interface language for now) and research into a Zacess typeface for low vision. The roadmap lives in the issues of the repository and anyone is welcome to join in. Beside the app, [Zacess Games](https://zacess.com/games/) takes ideas for new games through a game idea form in its repository and extra Trace, Relay and Learn to Code levels can be written in Lua without building anything.",
      },
    ],
}

export default _zacess
