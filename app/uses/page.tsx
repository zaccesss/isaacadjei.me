import type { Metadata } from "next"
import Link from "next/link"
import { Separator } from "@/components/ui/separator"
import { Monitor, Code2, Terminal, Wrench, Globe, Gamepad2, BookOpen } from "lucide-react"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = {
  title: "Uses",
  description: "The hardware, software and tools Isaac Adjei uses day to day.",
  alternates: {
    canonical: "https://isaacadjei.me/uses",
  },
  openGraph: {
    images: ["/api/og?title=Uses&description=The%20hardware%2C%20software%20and%20tools%20Isaac%20Adjei%20uses%20day%20to%20day%2E"],
  },
}

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons"
const TSG = "https://cdn.jsdelivr.net/gh/qkrdmstlr3/techstack-generator@1a8656741692dfe08effc82600f4d0d4bb87d420/static"
const SKI = "https://skillicons.dev/icons?i"
const WIKI = "https://upload.wikimedia.org/wikipedia/commons"
const SI = "https://cdn.simpleicons.org"

type UsesItem = {
  name: string
  detail: React.ReactNode
  icon?: string
  href?: string
}

const sections: Array<{
  icon: React.ComponentType<{ className?: string }>
  heading: string
  items: UsesItem[]
}> = [
  {
    icon: Monitor,
    heading: "Hardware",
    items: [
      {
        name: "Gaming PC",
        icon: `${SI}/nvidia`,
        href: "https://uk.pcpartpicker.com",
        detail: "Custom-built Windows 11 Pro desktop (PCPartPicker is the best place to plan one): an Intel Core i5-12400T on an ASUS PRIME B760M-A WIFI board with an NVIDIA GeForce RTX 4060, driving a Lenovo R27fc-30 at 240Hz and a Samsung Odyssey G5 at 1440p. My main machine for development, gaming and compute-heavy work. It runs a background Python daemon that detects the active game via five tiers: a known-games map, Steam Web API, Epic and EA App manifests, then psutil process scanning with IGDB fuzzy name matching. All streamed live to the now page.",
      },
      {
        name: "MacBook Air M5",
        icon: `${DEV}/apple/apple-original.svg`,
        href: "https://www.apple.com/uk/macbook-air/",
        detail: "My portable development machine, with an Apple M5 chip. OrbStack runs Docker and a lightweight Ubuntu machine for anything Linux-only. I stop it when I am done so it never sits on memory or disk. Runs a launchd-managed Python daemon (mac-daemon.py) that writes its status, timezone and weather to Redis every 120 seconds, powering the live status widget on the now page.",
      },
      {
        name: "Lenovo ThinkPad P14s Gen 5 AMD",
        icon: `${SI}/lenovo`,
        href: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_P14s_Gen_5_AMD",
        detail: "A Ryzen 7 PRO 8840HS mobile workstation. My secondary machine, dual booting Windows 11 and Fedora KDE Plasma from one boot menu with Windows listed first. Fedora has its own encrypted Btrfs partition, with Secure Boot left on. Its desktop is set up like Windows 11: one taskbar centred along the bottom, the window keys I use with Rectangle on my Mac and my own high-contrast light and dark themes that switch by time of day. Kitty is the terminal and my OneDrive mounts through rclone. All of it lives in my config repos, so a new device can be rebuilt from them. On the Windows side WSL2 runs Ubuntu for tooling that expects Linux. The same small Python daemon runs on both systems (NSSM on Windows, systemd on Fedora) and feeds its status to the now page, which shows whichever system is running.",
      },
      {
        name: "PlayStation 5",
        icon: `${SI}/playstation`,
        href: "https://www.playstation.com/en-gb/ps5/",
        detail:
          "My PS5. A Cloudflare Worker checks its online status and current game every 2 minutes and the Now page shows the result, with cover art from IGDB.",
      },
      {
        name: "iPad Pro 13-inch M5",
        icon: `${SI}/apple`,
        href: "https://www.apple.com/uk/ipad-pro/",
        detail: "Where most of my university work happens: I record lectures and follow the slides in Genio Notes, take handwritten notes and work through problems on the big screen. It is also my drawing and design tablet for sketches and layouts. I use it for editing now and then too.",
      },
      {
        name: "iPhone 14 Pro Max",
        icon: `${SI}/apple`,
        href: "https://www.apple.com/uk/iphone/",
        detail: "My everyday phone: the A16 Bionic chip, a 6.7-inch ProMotion display with Always-On and Dynamic Island and a 48MP main camera.",
      },
      {
        name: "Apple Watch Series 11",
        icon: `${SI}/apple`,
        href: "https://www.apple.com/uk/apple-watch-series-11/",
        detail: "42mm black aluminium with a sport band. I use it for my runs, sleep tracking and keeping an eye on my general health, along with plenty of everyday things. It gives a daily sleep score out of 100, lasts about 24 hours on a charge and can flag signs of high blood pressure over time. My old Series 5 went missing, so I upgraded. It was well out of date anyway.",
      },
      {
        name: "ATmega644P development board",
        icon: "/images/atmelavr.webp",
        href: "https://www.microchip.com/en-us/product/atmega644p",
        detail: "The microcontroller at the heart of the avr-zac project. I use it to practise bare metal AVR C: GPIO, interrupts, PWM, ADC, UART and a nine-mode state machine, all written directly against the datasheet with no RTOS or HAL.",
      },
      {
        name: "ESP32 and STM32",
        icon: `${SI}/espressif`,
        detail: "Both used in Phaemos, my predictive maintenance platform. The ESP32 handles WiFi, MQTT and sensor polling using the Arduino framework. The STM32 runs lower-level firmware for data acquisition. Two very different programming models on one project.",
      },
      {
        name: "Dev boards and sensors",
        icon: `${SI}/arduino`,
        href: "https://store.arduino.cc/products/arduino-mega-2560-rev3",
        detail: "Arduino Mega and Nano, ESP32, STM32 Blue Pill, Black Pill and F407 boards, a Raspberry Pi Pico 2 W and a drawer of I2C sensors (MPU6050, BMP280, INA219, VL53L0X, AS5600, MLX90614) with SSD1306 OLEDs and WS2812B strips.",
      },
      {
        name: "UNI-T UT139C multimeter",
        href: "https://www.uni-trend.com/",
        detail: "My everyday meter for voltage, current, resistance and continuity checks on the bench.",
      },
    ],
  },
  {
    icon: Code2,
    heading: "Development",
    items: [
      {
        name: "VS Code",
        icon: `${DEV}/vscode/vscode-original.svg`,
        href: "https://code.visualstudio.com",
        detail: "My primary editor across nearly every project. Key extensions: GitLens for blame and history, Prettier for formatting and the C/C++ extension for embedded work. Most of this site was built inside VS Code.",
      },
      {
        name: "JetBrains IDEs",
        icon: "https://resources.jetbrains.com/storage/products/company/brand/logos/jb_beam.svg",
        href: "https://www.jetbrains.com",
        detail: "IntelliJ IDEA for Java coursework, PyCharm for Python projects including the Phaemos FastAPI backend and system daemons and CLion for C/C++ embedded development. I switch between VS Code and JetBrains based on what the project needs.",
      },
      {
        name: "Next.js with TypeScript",
        icon: `${SKI}=nextjs`,
        href: "https://nextjs.org",
        detail: "The framework this entire site is built on. App Router, React Server Components, API routes and middleware. I use strict TypeScript throughout. Every blog post, project and skill is typed data, not markdown. The result is fast, type-safe and easy to extend.",
      },
      {
        name: "Tailwind CSS with shadcn/ui",
        icon: `${SKI}=tailwind`,
        href: "https://tailwindcss.com",
        detail: "Utility-first CSS combined with unstyled, accessible shadcn components. The design system for this site is built entirely on these two. I rarely write custom CSS. When I do it is usually for animations like the circular theme switch or the skill grid layout.",
      },
      {
        name: "Python",
        icon: `${TSG}/python-icon.svg`,
        href: "https://python.org",
        detail: "Used across several distinct contexts: FastAPI for the Phaemos backend REST API, scikit-learn and pandas for the Isolation Forest anomaly detection pipeline and psutil plus pynvml for the three device daemons (Mac, Lenovo, GPC) that power the live status widget.",
      },
      {
        name: "C / AVR-GCC",
        icon: `${DEV}/c/c-original.svg`,
        href: "https://gcc.gnu.org/wiki/avr-gcc",
        detail: "Bare metal microcontroller programming. No Arduino, no HAL. Direct register manipulation and datasheet-driven development. Everything in the avr-zac project is written this way: interrupts, timers, PWM, ADC and UART all configured from scratch.",
      },
      {
        name: "Arduino framework",
        icon: `${DEV}/arduino/arduino-original.svg`,
        href: "https://www.arduino.cc",
        detail: "Used where development speed matters more than low-level control. The ESP32 in Phaemos runs the Arduino framework for WiFi connectivity and MQTT communication with the FastAPI backend. Good tool for the right job.",
      },
      {
        name: "Rust",
        icon: `${SI}/rust`,
        href: "https://www.rust-lang.org",
        detail: "The language behind Zacess Scenes, Zacess Games and Footprints, plus the scoring engine in MELOPHOS. I reach for it when a tool has to be one fast binary that installs the same way on every machine.",
      },
      {
        name: "Laravel",
        icon: `${SI}/laravel`,
        href: "https://laravel.com",
        detail: "The PHP framework Vitafolio is built on, with FrankenPHP serving it.",
      },
      {
        name: "PlatformIO",
        icon: `${SI}/platformio`,
        href: "https://platformio.org",
        detail: "Builds and uploads the ESP32 firmware for MELOPHOS, with the board and library versions pinned in one file.",
      },
      {
        name: "Vitest",
        icon: `${SI}/vitest`,
        href: "https://vitest.dev",
        detail: "Runs the unit tests for this site, over a thousand of them, in a few seconds before every release.",
      },
      {
        name: "three.js",
        icon: `${SI}/threedotjs`,
        href: "https://threejs.org",
        detail: "Draws the 3D models of my circuit boards and their cases on the project pages, through React Three Fiber.",
      },
      {
        name: "LaTeX with Tectonic",
        icon: `${SI}/latex`,
        href: "https://tectonic-typesetting.github.io",
        detail: "My CV and cover letters are LaTeX, built by Tectonic from one data file so every version stays in step.",
      },
      {
        name: "Git and GitHub",
        icon: `${SKI}=github`,
        href: "https://github.com",
        detail: "Version control for everything I build. Branch protection on main, pull requests with CI checks before any merge, Dependabot for dependency updates with auto-merge on green and Gitleaks in CI to prevent secrets ever reaching the repo.",
      },
      {
        name: "GitHub Actions",
        icon: `${SI}/githubactions`,
        href: "https://github.com/features/actions",
        detail: "Tests, builds and releases for my public repos, plus the scheduled jobs that keep them tidy.",
      },
      {
        name: "Homebrew",
        icon: `${SI}/homebrew`,
        href: "https://brew.sh",
        detail: "How my Mac gets its tools and how the Zacess tools are installed, from a tap of their own.",
      },
    ],
  },
  {
    icon: Terminal,
    heading: "Terminal and shell",
    items: [
      {
        name: "dotfiles",
        icon: `${SKI}=bash`,
        href: "https://github.com/zaccesss/dotfiles/tree/main/shell",
        detail: "My cross-platform shell environment for macOS (zsh), Linux (bash) and Windows (PowerShell 7). 59 numbered topic files loaded in order, one per area of concern, from git aliases and navigation shortcuts through to Docker, Kubernetes, cloud platforms and 30+ language toolchains. Every alias has the same name on all three platforms so muscle memory carries across machines. The colour scheme is deliberate: I lost sight in my right eye at age two and colour does the depth-cue job that binocular vision usually handles. Cyan, magenta, green and yellow were chosen for contrast and tested under deuteranopia and protanopia simulations. Every repository is mirrored to GitLab, Codeberg and Bitbucket on a schedule, so GitHub stays the single place I push to.",
      },
      {
        name: "Zacess themes",
        icon: "/images/ventures/zacess.png",
        href: "https://zacess.com",
        detail: <>Every terminal and editor I use wears the Zacess themes: ten themes, light and dark, that grew out of the contrast settings in <Link href="/projects/zacess" className="body-link">Zacess</Link>, my accessible document reader. Eight are high contrast, with every code colour at 7:1 or more against its background. Warm Dark and Warm Light are a gentler pair at 4.5:1 for anyone who finds high contrast too intense. One command, zt, switches every terminal, editor and app on a machine at once. Zacess Deep Contrast Dark is my default.</>,
      },
      {
        name: "High contrast terminal palette",
        icon: `${SI}/iterm2`,
        href: "https://github.com/zaccesss/dotfiles/tree/main/terminal/terminal",
        detail: "One palette file, synced from each Zacess themes release, builds all ten themes for Terminal.app, iTerm2, Windows Terminal, Ptyxis, GNOME Terminal, Alacritty, Kitty, Ghostty and Hyper, with a tmux theme to match each one. CI fails if a colour drops below its contrast floor. Bold text stays bold rather than switching to bright colours.",
      },
      {
        name: "tmux",
        icon: `${SI}/tmux`,
        href: "https://github.com/zaccesss/dotfiles/tree/main/terminal/tmux",
        detail: "Every long session runs in tmux: an editor, a shell and logs side by side, still there after a dropped SSH connection.",
      },
      {
        name: "Neovim",
        icon: `${SI}/neovim`,
        href: "https://github.com/zaccesss/dotfiles/tree/main/editors/neovim",
        detail: "A small Lua config with lazy.nvim for quick edits over SSH and in the terminal. VS Code stays my main editor.",
      },
      {
        name: "Git hooks",
        icon: `${SI}/git`,
        href: "https://github.com/zaccesss/dotfiles/tree/main/git/git-hooks",
        detail: "Global hooks that scan staged changes for secrets, refuse files of 50 MB or more outside Git LFS, guard force pushes to main and keep commit subjects short. They have stopped real mistakes more than once.",
      },
      {
        name: "Bootstrap scripts",
        icon: `${SI}/gnubash`,
        href: "https://github.com/zaccesss/dotfiles/tree/main/setup/mac-bootstrap",
        detail: "One idempotent command sets up a machine: packages, dotfiles, configs, toolchains and system defaults. There are matching bootstraps for Linux (WSL2 included) and Windows, so a new laptop is ready in an afternoon.",
      },
      {
        name: "Starship",
        icon: `${SI}/starship`,
        href: "https://starship.rs",
        detail: "Cross-shell prompt. One starship.toml in the shared/ folder of my dotfiles covers macOS, Linux and Windows. Change it once and it updates on every device. Shows git branch and status, active language version and command duration. Loaded last at topic file 59 so all aliases and environment variables are already in place before the prompt hooks in.",
      },
      {
        name: "PowerShell",
        icon: `${WIKI}/2/2f/PowerShell_5.0_icon.png`,
        href: "https://learn.microsoft.com/en-us/powershell",
        detail: "Default shell on Windows: the GPC and the Windows 11 side of the ThinkPad, which dual boots Fedora KDE Plasma as well. I use it for NSSM service management, setting up Python virtual environments, running builds and general scripting. Most of the daemon setup and service registration was done in PowerShell.",
      },
      {
        name: "Bash / zsh",
        icon: `${DEV}/bash/bash-original.svg`,
        detail: "Shell of choice on the MacBook and every Linux environment: Fedora on the ThinkPad and WSL2 Ubuntu on both PCs. zsh on macOS and bash on Linux. Both load the same dotfiles topic structure so the experience is identical.",
      },
      {
        name: "NSSM",
        icon: `${DEV}/windows11/windows11-original.svg`,
        href: "https://nssm.cc",
        detail: "Non-Sucking Service Manager. I use it to register Python daemon scripts as proper Windows services on the GPC and Lenovo so they start on boot, restart on crash and run in the background without a terminal window.",
      },
    ],
  },
  {
    icon: Globe,
    heading: "Services and infrastructure",
    items: [
      {
        name: "Render",
        icon: `${SI}/render`,
        href: "https://render.com",
        detail: "Hosts Vitafolio as a Docker service running FrankenPHP.",
      },
      {
        name: "TiDB Cloud",
        icon: `${SI}/tidb`,
        href: "https://www.pingcap.com/tidb-cloud-starter/",
        detail: "MySQL-compatible database for Vitafolio. I moved to it when the previous free plan powered the database off for inactivity.",
      },
      {
        name: "Supabase",
        icon: `${SI}/supabase`,
        href: "https://supabase.com",
        detail: "PostgreSQL behind this site's live data, analytics and newsletter tooling.",
      },
      {
        name: "Sentry",
        icon: `${SI}/sentry`,
        href: "https://sentry.io",
        detail: "Error tracking, tuned so an alert means something needs fixing rather than noise.",
      },
      {
        name: "Resend",
        icon: `${SI}/resend`,
        href: "https://resend.com",
        detail: "Email for sign-in links, support replies, notifications and the newsletter, which goes out as a broadcast to confirmed subscribers.",
      },
      {
        name: "Cloudinary",
        icon: `${SI}/cloudinary`,
        href: "https://cloudinary.com",
        detail: "Private file storage for Vitafolio: uploaded CVs and support screenshots.",
      },
      {
        name: "Cloudflare R2",
        icon: `${SKI}=cloudflare`,
        href: "https://developers.cloudflare.com/r2/",
        detail: "Where this site keeps its media. Every photo, cover and demo clip here is stored in an R2 bucket and served from media.isaacadjei.me.",
      },
      {
        name: "Vercel",
        icon: `${SKI}=vercel`,
        href: "https://vercel.com",
        detail: "Deployment platform for this site. Production deploys on merge to main. Other branches are not built unless I ask for a preview of one, which keeps the free plan's deployment storage for the live site. Zero config for Next.js. It just works.",
      },
      {
        name: "WakaTime",
        icon: `${SI}/wakatime`,
        href: "https://wakatime.com",
        detail: "Counts the time I spend coding in each editor and language. The coding stats on this site come from it.",
      },
      {
        name: "Healthchecks",
        href: "https://healthchecks.io",
        detail: "Every scheduled job pings it when it finishes, so a job that stops running is noticed instead of failing quietly.",
      },
      {
        name: "Linear",
        icon: `${SI}/linear`,
        href: "https://linear.app",
        detail: "Where the work on this site and my other projects is tracked.",
      },
      {
        name: "Upstash Redis",
        icon: `${DEV}/redis/redis-original.svg`,
        href: "https://upstash.com",
        detail: "Serverless Redis that powers several live features on this site: device status from the three daemons, Spotify now-playing with progress bar, blog post reactions, the newsletter's send-once guard and contact form rate limiting. All in one Redis instance.",
      },
      {
        name: "Cloudflare",
        icon: `${SKI}=cloudflare`,
        href: "https://cloudflare.com",
        detail: "DNS and CDN in front of Vercel for isaacadjei.me. Handles DDoS protection, caching and the canonical host redirect that ensures all traffic goes to the www subdomain.",
      },
      {
        name: "Spotify API",
        icon: `${SI}/spotify`,
        href: "https://developer.spotify.com",
        detail: "Powers the currently-playing card on the now page: track title, artist, album art and a real-time progress bar. OAuth token refresh is handled server-side via a Next.js API route so the client never touches credentials.",
      },
      {
        name: "GitHub API (GraphQL)",
        icon: `${SKI}=github`,
        href: "https://docs.github.com/en/graphql",
        detail: "A daily sync pulls my public contribution history through GraphQL and stores it, so the contribution graphs on the stats pages draw from stored history instead of calling GitHub on every view. GraphQL means I fetch exactly what I need in one request.",
      },
      {
        name: "Cloudflare Workers",
        icon: `${SKI}=cloudflare`,
        href: "https://workers.cloudflare.com",
        detail:
          "Serverless edge workers. One worker (workers/ps5-presence) polls the PSN API every 2 minutes and writes presence data to Upstash Redis, replacing the need for a daemon running on a local machine.",
      },
      {
        name: "Cloudflare Turnstile",
        icon: `${SKI}=cloudflare`,
        href: "https://developers.cloudflare.com/turnstile",
        detail: "Bot protection on the contact form. A privacy-friendly alternative to reCAPTCHA. It validates the request server-side before the form submission is processed.",
      },
    ],
  },
  {
    icon: Wrench,
    heading: "Hardware lab",
    items: [
      {
        name: "Oscilloscope",
        detail: "Essential for embedded work. I use it to verify signal timing, debug UART and SPI communication, check PWM duty cycles and measure ADC input waveforms on the ATmega644P and ESP32 projects.",
      },
      {
        name: "Function generator and bench power supply",
        detail: "Standard bench setup for electronics prototyping. The function generator is useful for feeding known signals into ADC inputs during avr-zac testing. The power supply gives clean, stable voltage rails.",
      },
      {
        name: "Soldering station",
        detail: "Used for through-hole and SMD work. Most of the custom boards and sensor connections for Phaemos were hand-soldered.",
      },
      {
        name: "KiCad",
        icon: `${WIKI}/5/59/KiCad-Logo.svg`,
        href: "https://www.kicad.org",
        detail: "My PCB design tool of choice. I use it for schematic capture, PCB layout and Gerber export for fabrication. Open source and more than capable for the complexity of boards I work with.",
      },
      {
        name: "Autodesk Fusion",
        icon: `${SI}/autodesk`,
        href: "https://www.autodesk.com/products/fusion-360",
        detail: "Where the printed cases for my boards are modelled, checked against the board outline before anything is printed.",
      },
      {
        name: "Proteus",
        icon: "/images/proteus.webp",
        href: "https://www.labcenter.com",
        detail: "Circuit simulation and microcontroller firmware simulation. Useful for validating circuit behaviour and testing firmware logic before committing to hardware, especially helpful for timing-critical embedded code.",
      },
      {
        name: "Logic analyser",
        detail: "A cheap USB logic analyser with PulseView. Invaluable for capturing and decoding SPI, I2C and UART protocol traces when the oscilloscope alone is not enough.",
      },
    ],
  },
  {
    icon: BookOpen,
    heading: "Creative and productivity",
    items: [
      {
        name: "Notion",
        icon: `${DEV}/notion/notion-original.svg`,
        href: "https://notion.so",
        detail: "Personal workspace for notes, project planning and research. Anything that does not belong in a codebase or a blog post lives in Notion: meeting notes, research threads, project briefs and learning logs.",
      },
      {
        name: "Obsidian",
        icon: `${WIKI}/1/10/2023_Obsidian_logo.svg`,
        href: "https://obsidian.md",
        detail: "My second brain for long-form notes and personal knowledge management. I use it for deep technical research, learning logs for new topics and anything I want to keep in plain Markdown files I actually own. The local vault and bidirectional linking between notes makes it easy to build context over time.",
      },
      {
        name: "Figma",
        icon: `${DEV}/figma/figma-original.svg`,
        href: "https://figma.com",
        detail: "UI design and wireframing before I write a line of frontend code. I used it to sketch the layout of this site before building it. Not a full design system workflow, just enough to think visually before committing.",
      },
      {
        name: "Adobe Creative Cloud",
        href: "https://www.adobe.com/uk/creativecloud.html",
        detail: "Photoshop for photo editing, Illustrator for vector work and Premiere Pro plus After Effects for video production. I do not reach for these daily but they are the right tools when design or video output quality matters.",
      },
      {
        name: "Canva",
        icon: `${DEV}/canva/canva-original.svg`,
        href: "https://canva.com",
        detail: "Quick design tool for social assets, presentations and visual content. Faster than Photoshop when the output does not need precision. Good for event flyers, mockups and branded graphics.",
      },
      {
        name: "DaVinci Resolve",
        icon: `${SI}/davinciresolve`,
        href: "https://www.blackmagicdesign.com/products/davinciresolve",
        detail: "My main video editing and colour grading tool. Used for cutting and grading footage on the GPC. The free version is extraordinarily capable. I use it for personal projects and any video content that needs proper colour work.",
      },
      {
        name: "Postman",
        icon: `${DEV}/postman/postman-original.svg`,
        href: "https://www.postman.com",
        detail: "API testing and development. I use it when building and debugging REST endpoints for Phaemos and this site, especially useful for testing the FastAPI backend and verifying API route behaviour before wiring up the frontend.",
      },
      {
        name: "Puppeteer",
        icon: `${SI}/puppeteer`,
        href: "https://pptr.dev",
        detail: "Headless Chrome from Node. I use it to render pages and export them to PDF on the server, so documents always match the page they came from without a manual export step.",
      },
      {
        name: "MATLAB",
        icon: `${DEV}/matlab/matlab-original.svg`,
        href: "https://www.mathworks.com/products/matlab.html",
        detail: "Used for signal processing, Fourier analysis and control systems work at university. Most of the lab reports and coursework involving DSP were done in MATLAB.",
      },
      {
        name: "Zotero",
        icon: `${SI}/zotero`,
        href: "https://www.zotero.org",
        detail: "Reference manager for academic research. I use it to collect, organise and cite sources for lab reports, project writeups and literature research at university. The browser plugin captures papers from journals automatically.",
      },
    ],
  },
  {
    icon: Gamepad2,
    heading: "Games",
    items: [
      {
        name: "EA Sports FC 26",
        icon: `${SI}/ea`,
        href: "https://www.ea.com/games/ea-sports-fc",
        detail: "Ultimate Team is the main mode. The GPC handles it well at high settings. The RTX 4060 does not break a sweat.",
      },
      {
        name: "Fortnite",
        icon: `${SI}/epicgames`,
        href: "https://www.fortnite.com",
        detail: "Chapter by chapter. The GPU monitoring daemon on the GPC was partly motivated by wanting to see actual utilisation numbers while playing this.",
      },
      {
        name: "Call of Duty",
        icon: `${SI}/activision`,
        href: "https://www.callofduty.com",
        detail: "Warzone and multiplayer depending on the mood. High frame rate, low latency. The GPC is built for it.",
      },
      {
        name: "Grand Theft Auto VI",
        icon: `${SI}/rockstargames`,
        href: "https://www.rockstargames.com/VI",
        detail: "Preordered. The one I am counting down to.",
      },
      {
        name: "Far Cry 6",
        icon: `${SI}/ubisoft`,
        href: "https://www.ubisoft.com/en-gb/game/far-cry/far-cry-6",
        detail: "Open world chaos on Yara. Exactly what I want after a long day of debugging.",
      },
      {
        name: "Battlefield 6",
        icon: `${SI}/ea`,
        href: "https://www.ea.com/games/battlefield/battlefield-6",
        detail: "Large-scale multiplayer with destructible maps, for when Call of Duty feels too small.",
      },
      {
        name: "Ghost of Yotei",
        icon: `${SI}/playstation`,
        href: "https://www.playstation.com/en-gb/games/ghost-of-yotei/",
        detail: "A PS5 exclusive and one of the best-looking games on the console.",
      },
      {
        name: "Marvel's Spider-Man 2",
        icon: `${SI}/playstation`,
        href: "https://www.playstation.com/en-gb/games/marvels-spider-man-2/",
        detail: "Swinging through New York never gets old.",
      },
    ],
  },
]

export default function UsesPage() {
  return (
    <div className="container max-w-2xl py-24 space-y-14">
      <PageHeader
        title="Uses"
        description={
          <>
            The hardware, software and tools I use day to day. Updated when my setup changes.
            Inspired by{" "}
            <a
              href="https://uses.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              uses.tech
            </a>
            .
          </>
        }
      />

      {sections.map(({ icon: Icon, heading, items }, si) => (
        <div key={heading}>
          {si > 0 && <Separator className="mb-14" />}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5">
              <Icon className="h-4 w-4 text-primary shrink-0" />
              <h2 className="text-base font-semibold">{heading}</h2>
            </div>
            <ul className="space-y-5">
              {items.map(({ name, detail, icon, href }) => (
                <li key={name} className="space-y-1">
                  <div className="flex items-center gap-2">
                    {icon && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={icon}
                        alt=""
                        aria-hidden="true"
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain shrink-0"
                        loading="lazy"
                      />
                    )}
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium body-link"
                      >
                        {name}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{name}</p>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ))}
    </div>
  )
}
