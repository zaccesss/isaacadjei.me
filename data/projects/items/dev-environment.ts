import type { Project } from "../index"

const TREE = "https://github.com/zaccesss/dotfiles/tree/main"

const _dev_environment: Project = {
    id: "dev-environment",
    title: "Developer Environment: Dotfiles, Configs and Bootstrap",
    description:
      "One repository that rebuilds my whole development setup on macOS, Windows, Linux and WSL2 with one command, down to the same short commands and the same high contrast colours everywhere.",
    longDescription:
      "I work across a MacBook, a ThinkPad that runs Windows and Fedora, a Windows gaming PC and Ubuntu inside all of them. This one repository keeps them the same. It holds the shell, the terminal, tmux, every editor, Git, the safety hooks and the desktop settings, each in a folder of its own.\n\nThree bootstraps tie it together. Each one takes a fresh computer, signs in to GitHub, clones the repository once and links every config into place. Running it again only acts where something is missing.\n\nAccessibility runs through all of it, as a practical need for me rather than polish. One high contrast palette colours every terminal and editor. One command, `zt`, switches them all between ten themes at once.",
    technologies: [
      "Zsh",
      "Bash",
      "PowerShell",
      "Starship",
      "tmux",
      "Neovim",
      "Lua",
      "Git",
      "Homebrew",
      "winget",
      "WSL2",
      "OrbStack",
      "Python",
      "Fedora",
      "KDE Plasma",
      "Kitty",
      "Ghostty",
      "VS Code",
      "JetBrains",
      "Eclipse",
      "Zed",
      "Arduino IDE",
      "KiCad",
      "MATLAB",
      "Thonny",
      "LTspice",
      "Processing",
      "Vivado",
      "Notepad++",
      "Proteus",
      "Obsidian",
      "Zotero",
      "WakaTime",
      "GitHub Actions",
      "ShellCheck",
      "Pester",
    ],
    category: "software",
    featured: false,
    images: [
      "/images/projects/dev-environment/setup/whole-setup-dark.webp",
      "/videos/projects/dev-environment/shell-zacess-v2.webp",
      "/videos/projects/dev-environment/tmux-zacess-v2.webp",
      "/images/projects/dev-environment/setup/build-failing-dark.webp",
      "/images/projects/dev-environment/themes/tmux-light-v2.webp",
      "/images/projects/dev-environment/themes/tmux-yellow-on-black-v2.webp",
      "/images/projects/dev-environment/themes/tmux-cream-v2.webp",
      "/videos/projects/dev-environment/neovim-zacess-v2.webp",
      "/videos/projects/dev-environment/lazygit-zacess-v2.webp",
      "/videos/projects/dev-environment/fzf-zacess-v2.webp",
      "/videos/projects/dev-environment/hooks-zacess-v2.webp",
      "/videos/projects/dev-environment/linux-zacess-v2.webp",
      "/images/projects/dev-environment/windows/windows-banner-dark.webp",
      "/images/projects/dev-environment/windows/windows-git-dark.webp",
      "/images/projects/dev-environment/editors/vscode-deep-contrast-dark.webp",
      "/images/projects/dev-environment/editors/intellij-deep-contrast-light.webp",
      "/images/projects/dev-environment/editors/zed-deep-contrast-dark.webp",
      "/images/projects/dev-environment/editors/eclipse-deep-contrast-light.webp",
      "/images/projects/dev-environment/editors/xcode-deep-contrast-dark.webp",
      "/images/projects/dotfiles/cmds.webp",
      "/images/projects/dotfiles/banner.webp",
      "/images/projects/zacess/scenes/watch-pass-v3.webp",
      "/images/projects/dev-environment/windows/windows-cmd-dark.webp",
    ],
    github: "https://github.com/zaccesss/dotfiles",
    date: "2025",
    highlights: [
      "One command sets up macOS, Windows 11, Fedora or Ubuntu and is safe to run again",
      "The same short commands in zsh, bash and PowerShell 7",
      "One palette file builds every terminal theme and the checks fail if a colour drops below its contrast floor",
      "One theme family in every editor, terminal and app, with an undo and a check for drift",
      "Thirteen project layouts that each open with one word, from an editor beside a test watcher to one pane for every server",
      "Global Git hooks that stop likely secrets, large files and force pushes to main before they leave the machine",
    ],
    cover: "/images/projects/dev-environment/cover-v2.webp",
    coverDark: "/images/projects/dev-environment/cover-dark-v2.webp",
    order: 13,
    status: "live",
    links: [
      { label: "Set up a Mac", url: "https://github.com/zaccesss/dotfiles/tree/main/setup/mac-bootstrap" },
      { label: "Set up Windows", url: "https://github.com/zaccesss/dotfiles/tree/main/setup/windows-bootstrap" },
      { label: "Set up Linux", url: "https://github.com/zaccesss/dotfiles/tree/main/setup/linux-bootstrap" },
      { label: "Accessibility statement", url: "https://github.com/zaccesss/accessibility" },
      { label: "Email setup kit", url: "https://github.com/zaccesss/email-setup-kit" },
    ],
    clips: [
      {
        src: "/videos/projects/dev-environment/neovim-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/neovim-zacess-v2.webp",
        alt: "A Git log, ripgrep search and diff summary in the shell, then a Python file opened in Neovim with bold keywords, italic comments and relative line numbers, the status line at the bottom",
        caption: "The shell, then Neovim in the same Zacess theme",
      },
      {
        src: "/videos/projects/dev-environment/fzf-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/fzf-zacess-v2.webp",
        alt: "fzf filtering the demo project's six files down to two as colour is typed, the matching letters highlighted and the top result reversed",
        caption: "fzf narrowing a file list as you type",
      },
    ],
    sections: [
      { type: "h2", text: "See it work" },
      {
        type: "clip",
        src: "/videos/projects/dev-environment/shell-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/shell-zacess-v2.webp",
        alt: "A new zsh session prints the welcome banner with a neutral machine name, cmds pages through the colour-coded command reference, then gs shows two modified files in red and glog shows the recent history of a demo project",
        caption: "The welcome banner, the cmds reference and the short Git aliases in Zacess Deep Contrast Dark",
      },
      { type: "h2", text: "Why it exists" },
      {
        type: "p",
        text: "I work across several machines: a MacBook with OrbStack for Linux containers and VMs, a ThinkPad that dual boots Windows 11 and Fedora KDE, a Windows gaming PC and WSL2 Ubuntu inside both PCs. Every time I switched, the commands changed. Copying to the clipboard is pbcopy on macOS, xclip on Linux and Set-Clipboard on Windows. Small differences like that add up across a day. A new or rebuilt machine also used to cost me a weekend of reinstalling and remembering settings.",
      },
      {
        type: "p",
        text: "The goal is the same muscle memory everywhere and a rebuild that is one command. The implementation differs per platform. The name of every command never does.",
      },
      { type: "h2", text: "How the folders fit together" },
      {
        type: "diagram",
        code: `flowchart TB
    Mac["mac-bootstrap"] -- "OrbStack Ubuntu VM" --> Lin["linux-bootstrap"]
    Win["windows-bootstrap"] -- "WSL2 Ubuntu" --> Lin
    Mac --> Sys["defaults<br/>captured OS settings"]
    Win --> Sys
    Mac --> Dot["shell<br/>zsh, bash, PowerShell 7<br/>Starship prompt"]
    Win --> Dot
    Lin --> Dot
    A11y["accessibility<br/>shared statement"] -.-> Dot
    Mac --> Cfg["Config folders<br/>tmux, Neovim, CLI tools,<br/>VS Code, JetBrains,<br/>Eclipse, Zed, Git, SSH"]
    Win --> Cfg
    Lin --> Cfg
    Cfg --> Hooks["git-hooks<br/>core.hooksPath<br/>on every repo"]`,
        caption: "Each bootstrap installs the dotfiles and configs. The hooks guard every repository",
      },
      {
        type: "diagram",
        code: `flowchart TB
    Zt["Zacess Themes release"] -- "sync-palette.py" --> Pal["terminal<br/>one palette file"]
    Boot["mac-bootstrap and<br/>windows-bootstrap"] --> Pal
    A11y["accessibility<br/>shared statement"] -.-> Pal
    Pal --> Build["build-themes.py"]
    Build --> Mt["macOS<br/>Terminal.app, iTerm2"]
    Build --> Wt["Windows<br/>Windows Terminal"]
    Build --> Lt["Linux<br/>Ptyxis, GNOME Terminal"]
    Build --> Any["Cross-platform<br/>Alacritty, Kitty, Ghostty,<br/>Hyper and tmux"]`,
        caption: "One palette builds every terminal theme",
      },
      {
        type: "table",
        headers: ["Layer", "Folders", "What they provide"],
        rows: [
          ["Bootstrap", `[setup/mac-bootstrap](${TREE}/setup/mac-bootstrap), [setup/windows-bootstrap](${TREE}/setup/windows-bootstrap), [setup/linux-bootstrap](${TREE}/setup/linux-bootstrap)`, "Package installs from a Brewfile or winget list, toolchains, cloning and linking every config, settings and optional extras"],
          ["Shell", `[shell](${TREE}/shell)`, "Profiles split into numbered topic files, identical aliases, the Starship prompt and a colour-coded command reference"],
          ["Terminal", `[terminal/terminal](${TREE}/terminal/terminal), [terminal/tmux](${TREE}/terminal/tmux)`, "The ten Zacess themes for every terminal and tmux with vi-style copy mode, session restore and a theme file per Zacess theme"],
          ["Editors", `[editors/neovim](${TREE}/editors/neovim), [editors/vscode](${TREE}/editors/vscode), [editors/jetbrains](${TREE}/editors/jetbrains), [editors/eclipse](${TREE}/editors/eclipse), [editors/zed](${TREE}/editors/zed), [editors/xcode](${TREE}/editors/xcode) and more`, "Neovim in Lua with LSP through Mason, VS Code settings and extensions, JetBrains plugin lists and keymaps, Eclipse preferences for Java and Zed settings, plus nano, Arduino IDE, KiCad, MATLAB, Thonny, LTspice, Processing, Vivado, Notepad++ and Proteus, all on the same colour themes"],
          ["Git and SSH", `[git/gitconfig](${TREE}/git/gitconfig), [git/git-hooks](${TREE}/git/git-hooks), [git/ssh](${TREE}/git/ssh)`, "SSH commit signing, global safety hooks and per-host key selection"],
          ["Desktop", `[setup/defaults](${TREE}/setup/defaults), [apps/raycast](${TREE}/apps/raycast), [apps/rectangle](${TREE}/apps/rectangle), [apps/obsidian](${TREE}/apps/obsidian), [apps/zotero](${TREE}/apps/zotero), [apps/translucenttb](${TREE}/apps/translucenttb)`, "Captured macOS, Windows and KDE settings, launcher hotkeys, window shortcuts, the Obsidian and Zotero themes and the Windows taskbar"],
          ["Scenes", `[apps/zacess-scenes](${TREE}/apps/zacess-scenes)`, "Zacess Scenes, its settings file and the zs and zw commands"],
          ["Tools", `[terminal/cli-tools](${TREE}/terminal/cli-tools)`, "ripgrep, fzf, lazygit and zoxide defaults with the same theme"],
          ["Mail", "[email-setup-kit](https://github.com/zaccesss/email-setup-kit), a repository of its own", "Custom domain email with SPF, DKIM, DMARC, filters and accessible signatures"],
        ],
        caption: "The folders and their jobs",
      },
      {
        type: "p",
        text: "The repository is cloned into one folder and each config is linked into place. Editing a file in it applies straight away. The Git and SSH configs hold a person's own name, keys and hosts, which is why they are copied once instead. Anyone can fork the repository and point the bootstrap at their own GitHub account.",
      },
      { type: "h2", text: "The shell" },
      {
        type: "p",
        text: "Each platform's profile is a short loader that sources every numbered topic file in order: PATH, colours, navigation, Git, SSH, networking, Docker, Kubernetes, cloud tools and a file per language toolchain, with the Starship prompt last so it sees everything before it. The order matters. The colour file defines the variables the welcome banner and the cmds reference use. nvm is lazy-loaded through stub functions that replace themselves on first use. The cost of loading it is paid once per session rather than on every new tab.",
      },
      { type: "h3", text: "Command-line tools" },
      {
        type: "p",
        text: "lazygit, fzf and ripgrep are set up to use the terminal's own colour names rather than fixed themes. They follow light and dark mode with nothing to keep in step. lazygit's selected line is reversed and its diffs use plain red and green with bold reversed highlights for the changed words.",
      },
      {
        type: "clip",
        src: "/videos/projects/dev-environment/lazygit-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/lazygit-zacess-v2.webp",
        alt: "lazygit with two modified files in the files panel, the README diff on the right with the added lines in green and the commit list below",
        caption: "lazygit following the terminal palette",
      },
      { type: "h2", text: "One palette for every terminal" },
      {
        type: "p",
        text: "All the colours live in one JSON file. A Python script writes the theme for every terminal from it and also regenerates the colour table in the guide, which keeps the documentation in step with the real values. CI fails when a generated file is out of date or a colour drops below its contrast floor. That file now comes from the Zacess themes I publish: a second script copies the palette from a pinned release and moves the editor pins to the same release. The terminals, tmux and the editors always change together.",
      },
      {
        type: "ul",
        items: [
          "Dark mode uses vivid, saturated colours on pure black, which are easier to tell apart at a glance",
          "Light mode keeps the same hues and darkens each one only as far as it needs to reach 7:1 on white",
          "Bold text keeps its colour instead of switching to the bright row, which is the softer row in dark mode",
          "Text is near-white rather than pure white in dark mode to cut glare over long sessions",
          "Windows are fully opaque, since a see-through window lets whatever sits behind it lower the contrast",
          "Reduced motion, increased contrast and zoom stay under the operating system's own accessibility settings, which the scripts never override",
          "Terminals that can hold a minimum contrast for text a program prints on its own background have it switched on: iTerm2, Kitty, Windows Terminal, the VS Code terminal and the Zed terminal",
          "The selection is a solid block with its own text colour in every terminal, the way the Zacess themes draw it",
        ],
      },
      {
        type: "clip",
        src: "/videos/projects/dev-environment/tmux-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/tmux-zacess-v2.webp",
        alt: "tmux with four tabs named editor, git, search and shell, the editor window split into Neovim, a Git log, a ripgrep search and a diff summary, the current tab a solid cyan block",
        caption: "tmux with tabs coloured by window name and four panes in Zacess Deep Contrast Dark",
      },
      {
        type: "p",
        text: "The clips on this page show the same palette carried across every tool: the shell, tmux, Neovim, lazygit, fzf, the hooks and Linux, all in Zacess Deep Contrast Dark. The gallery has the same tmux layout in three more of the themes. tmux tabs take a colour from their window name and the current tab is a solid reversed block. The active tab never depends on colour alone.",
      },
      {
        type: "p",
        text: "Neovim takes its colours from [zacess.nvim](https://github.com/zacesshq/zacess.nvim), the plugin that carries the same ten themes. It reads the theme zt last set and looks again whenever its window regains focus, which keeps it in step with the terminal. Meaning never rests on colour alone: selection, search matches and the mode block are reversed, keywords and errors are bold and diagnostics are underlined.",
      },
      { type: "h2", text: "One command for every theme" },
      {
        type: "p",
        text: "zt is a small shell command on the Mac, Linux and Windows. Given a theme, it runs the apply script of every terminal, editor and app on the machine and links the matching tmux theme file. A running tmux changes at once. MATLAB and Microchip Studio take the change on their next start. It also sets the system text highlight from the theme's selection colour, which makes selected text in every other app match too.",
      },
      {
        type: "table",
        headers: ["Command", "What it does"],
        rows: [
          ["zt <theme>", "Switches every terminal, editor and app to one of the ten Zacess themes"],
          ["zt undo", "Goes back to the theme before the last change"],
          ["zt <theme> --all", "Changes every device through a synced folder. Each one applies it once when a terminal next opens there"],
          ["zt doctor", "Checks every installed theme file and every tool's own setting against the active theme with one line per tool. It fails on any drift"],
          ["zt highlight default", "Puts the system's own text highlight back"],
        ],
        caption: "The zt commands added in version 2.1.0",
      },
      { type: "h2", text: "Every editor, one set of themes" },
      {
        type: "p",
        text: "The editors get the same treatment as the terminals. VS Code, the JetBrains IDEs, Eclipse, Zed, Xcode and Neovim each have a folder with their settings, extensions or plugin lists. Every one of them runs the Zacess colour themes I publish for others too. One command, zt, switches every editor and terminal on a machine between the ten themes at once. I never end up reading code in two different palettes. Each editor also reports to WakaTime with file names, branch names and project folders hidden. My coding stats cover all of them without exposing what I work on. Arduino IDE, KiCad, MATLAB, Thonny, LTspice, Processing, Vivado, Notepad++ and Proteus have folders of their own on the same themes, as do the Obsidian and Zotero apps.",
      },
      {
        type: "image",
        src: "/images/projects/dev-environment/editors/vscode-deep-contrast-dark.webp",
        alt: "VS Code in Zacess Deep Contrast Dark: a TypeScript file on pure black with bold keywords, italic comments, cyan frames and a yellow outline on the selected file",
        caption: "VS Code in Deep Contrast Dark",
      },
      { type: "h2", text: "A workspace for every project" },
      {
        type: "p",
        text: "ide opens a project in its own tmux session: Neovim on top, a shell below, a scene that follows every command and a second window running lazygit. Version 2.5.0 added seven more layouts built from the same helpers, each named after the folder so two layouts of one project can be open at once. Version 2.12.0 added five more. On Windows the same tmux config runs in psmux, a native tmux. Every layout and short command works in PowerShell and Command Prompt as well as on macOS, Linux and WSL2.",
      },
      {
        type: "table",
        headers: ["Command", "What it opens"],
        rows: [
          ["ide", "Neovim, a shell, a scene and lazygit"],
          ["idev", "Neovim with a shell, the dev server's logs and a scene along the bottom"],
          ["itest", "Neovim with a test watcher for Vitest, npm, Laravel, pytest or Cargo"],
          ["imon", "btop with docker ps and a scene"],
          ["ilab", "Neovim with build and serial monitor shells for lab work"],
          ["ilog", "Two log panes and a scene"],
          ["ireview", "Neovim with the open pull requests and lazygit"],
          ["iplay", "Zacess Games beside a scene, for a break"],
          ["ifull", "The whole setup: Neovim over a shell, btop and a scene, with lazygit in a second window"],
          ["inodes", "One pane for each server on a list, all connected over SSH"],
          ["iwrite", "Neovim beside a live preview of the page being written"],
          ["idata", "Neovim over a Python console and a shell"],
          ["idb", "Neovim over a database console and a shell"],
        ],
        caption: "The same layouts in zsh, bash and PowerShell. Ctrl+B then f lists the projects to open",
      },
      {
        type: "image",
        src: "/images/projects/dev-environment/setup/whole-setup-dark.webp",
        alt: "One tmux window in Zacess Deep Contrast Dark. Neovim runs across the top with its file tree listing eight Lua scenes and build-passed.lua open beside it. Along the bottom are a shell with a short Git log and a build that passed, btop with processor load and network traffic and a pixel art harbour at night with a lighthouse and sailing boats",
        caption: "What ifull opens: the editor, a shell, btop and a scene in one window",
      },
      {
        type: "image",
        src: "/images/projects/dev-environment/setup/build-failing-dark.webp",
        alt: "The same tmux window after a build fails. The shell shows a syntax error in report.py and the last pane has changed to a storm at night under a large FAILED banner with a cross, the words Something broke. The storm will pass. and the two lines of the error",
        caption: "The same window when a build fails: the scene turns to a storm and says what broke in words",
      },
      {
        type: "p",
        text: "btop joined the palette in version 2.5.0 and now has all ten Zacess themes, every text colour at 4.5:1 or more on its background. zt also reaches programs that are already open: every tmux or psmux session, every running Neovim and btop on macOS and Linux change theme at once. Neovim also gained a debugger, a diff view, a key that shows a line's full error and a key that runs the current file in the pane below.",
      },
      { type: "h2", text: "Calm scenes in the terminal" },
      {
        type: "p",
        text: "Version 2.2.0 brought [Zacess Scenes](/projects/zacess) to every machine. Each bootstrap installs the newest release binary checked against its checksum. It also installs bacon for watch mode and links a settings file into place. The settings pick calm pass scenes and slow fail scenes on shuffle every five minutes, calm motion, the bells sound set at volume 40 and quiet hours from 22:00 to 07:00. There is no theme in that file on purpose: Scenes reads the theme zt last set. A scene always matches the terminal.",
      },
      {
        type: "p",
        text: "Version 2.11.0 added eight scenes of my own, written in Lua. One greets me by the time of day, one is a departure board of my projects and one flies a drone that maps hills with lidar as it goes. In another a football team scores when the build passes and misses when it fails.",
      },
      {
        type: "table",
        headers: ["Command", "What it does"],
        rows: [
          ["zs", "A random calm scene"],
          ["zs <scene>", "One scene by name, such as zs koi-pond"],
          ["zs list, zs sounds, zs themes", "Every scene and sound set, a sound set played aloud and the themes with the active one marked"],
          ["zs config, zs new, zs snap", "Opens the settings, writes a starter Lua scene and saves an SVG still of a scene"],
          ["zw", "Watches the current project in any language and checks it again on every save"],
          ["zwc, zwt, zwa", "The same in a Rust project with Clippy, with the tests and with check-all"],
        ],
        caption: "The same commands in zsh, bash and PowerShell",
      },
      {
        type: "image",
        src: "/images/projects/zacess/scenes/watch-pass-v3.webp",
        alt: "Watch mode while a build passes: a pixel art sea in bands of deep blue and purple with teal ripples, white gulls and a yellow sun, a large green ALL GOOD banner with a check mark on a black panel and a status bar reading my-project, check, passing, 0 warnings, 12s ago",
        caption: "What zw shows while a build passes, in Deep Contrast Dark",
      },
      { type: "h2", text: "Hooks that guard every repository" },
      {
        type: "p",
        text: "The Git hooks are set globally through core.hooksPath. They run whatever makes the commit: a terminal, an IDE or a script. pre-commit blocks known secret patterns such as cloud keys and access tokens, files of 50 MB or more not tracked by Git LFS and .env files. pre-push blocks a force push that would rewrite the history of main. Every block has a deliberate escape hatch for a confirmed false positive.",
      },
      {
        type: "clip",
        src: "/videos/projects/dev-environment/hooks-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/hooks-zacess-v2.webp",
        alt: "A config file holding an example AWS access key ID is staged, then the commit is refused by the pre-commit hook with an explanation and the escape hatch for a false positive",
        caption: "The pre-commit hook stopping an example access key",
      },
      {
        type: "callout",
        tone: "note",
        text: "macOS ships BSD sed while Linux and Git for Windows behave like GNU sed. That one flag difference is why each platform folder carries its own copy of the hooks rather than one script branching at runtime.",
      },
      { type: "h2", text: "Across platforms" },
      {
        type: "p",
        text: "linux-bootstrap detects where it runs and adjusts: WSL gets systemd switched on, a desktop VM gets guest integration and desktop-only apps are skipped on a server. It supports Ubuntu 24.04 and 26.04 on both ARM64 and x86_64, which covers the OrbStack VM on the Mac and WSL2 on both PCs. The ThinkPad's Fedora KDE install follows its own guide in the same repository, from the dual boot beside an encrypted Windows to a TPM unlock for the Linux disk. windows-bootstrap installs WSL2 Ubuntu and hands over to it. The defaults folder defines preferences once, then applies them through macOS defaults, the Windows registry and GNOME gsettings where a real equivalent exists.",
      },
      {
        type: "clip",
        src: "/videos/projects/dev-environment/linux-zacess-v2.mp4",
        poster: "/videos/projects/dev-environment/linux-zacess-v2.webp",
        alt: "Ubuntu 26.04 in OrbStack on the Mac running the Linux profile in bash: the same welcome banner, the numbered topic files and a Git log of a demo project",
        caption: "The same dotfiles on Ubuntu in OrbStack, running bash",
      },
      { type: "h3", text: "The same desktop on every machine" },
      {
        type: "p",
        text: "The settings folder captures how each operating system is set up and replays it on the next one, writing only the values that differ: macOS defaults, the Windows registry and the KDE Plasma desktop on Fedora, which runs a Windows 11 style taskbar, the high contrast colour schemes and the same window snapping keys as the Mac. On Fedora the light and dark global themes switch by time of day, the see-through taskbar is a 15 percent tint over the blur with a centred start menu and the desktop, lock screen and login screen each have a wallpaper slideshow. On Windows TranslucentTB tints the taskbar over the desktop and turns it solid when a window is maximised. Some choices follow me everywhere because I rely on them. The pointer is larger and yellow with a black outline on all three systems, wallpapers sorted into categories shuffle every five minutes and the screen saver and lock always come before the display turns off. A long build or download never stops while the machine is plugged in.",
      },
      {
        type: "p",
        text: "Smaller habits match too. Every machine uses the same folder layout for repositories, forks and experiments. Commands such as cls and clearhist work the same in zsh, bash, PowerShell and even Command Prompt.",
      },
      { type: "h2", text: "How it has grown" },
      {
        type: "table",
        headers: ["When", "Release", "What changed"],
        rows: [
          ["September 2026", "1.0", "The first public dotfiles: one-command bootstraps and shell profiles split into topic files"],
          ["22 October 2026", "2.0.0", "The family of config repositories became one repository again, each folder with its own README, guides and accessibility statement"],
          ["29 October 2026", "2.1.0 to 2.3.0", "The KDE Plasma desktop on Fedora kept as code, then Zacess Scenes and Zacess Games on every machine"],
          ["30 October 2026", "2.4.0", "The ide workspace, a Neovim catch-up, scenes that follow each command and zt pin"],
          ["1 November 2026", "2.5.0", "psmux on Windows, seven more layouts, btop in the Zacess themes and zt reloading open programs"],
          ["3 November 2026", "2.6.0", "nano set up the same on every machine, psmux in the Windows bootstrap and the Obsidian vault in a plain folder outside any cloud sync"],
          ["4 November 2026", "2.7.0 to 2.10.0", "Obsidian on the four Zacess community themes and nano showing the theme's own colours on every machine"],
          ["8 November 2026", "2.11.0", "The gentler Warm pair, which makes ten themes everywhere, eight scenes of my own and the pictures and clips recorded again"],
          ["11 November 2026", "2.12.0", "Five more layouts and a settings file for each machine that never leaves it"],
          ["19 and 20 November 2026", "2.13.0 and 2.14.0", "The scene pane works with the newest Zacess Scenes again and an older JetBrains theme plugin on Linux moves up to the pinned release"],
        ],
        caption: "Each release is in the changelog of the public repository",
      },
      { type: "h2", text: "What is next" },
      {
        type: "p",
        text: "btop has taken the eight contrast themes into its own repository and they ship with its next release. The Warm pair is waiting there as a second pull request. The next version here brings transcribe, a command that writes what is said in a recording to a text file and subtitles without sending it anywhere. Zacess Scenes and Zacess Games read the theme when they start. The step after that is following a zt switch while they run. psmux does not reflow text that scrolled away while a pane was small, which leaves the welcome banner cut off after a resize until the pane is refreshed. That is noted for now and worth fixing in psmux itself.",
      },
      { type: "h2", text: "Keeping it consistent" },
      {
        type: "p",
        text: "With this many configs, drift is the real risk. Scheduled automation keeps labels, mirrors and backups consistent across all of them. Every folder that changes how something looks or is operated carries its own ACCESSIBILITY.md written from its real settings, pointing back to the shared statement. The dotfiles also keep an engineering journal of the decisions behind them, from the split into topic files to the alias conflicts and the prompt.",
      },
    ],
    references: [
      { title: "tmux wiki", url: "https://github.com/tmux/tmux/wiki", note: "The terminal multiplexer behind the tmux config" },
      { title: "Neovim documentation", url: "https://neovim.io/doc/", note: "The editor configured in Lua" },
      { title: "Starship configuration", url: "https://starship.rs/config/", note: "The cross-shell prompt used on every platform" },
      { title: "Understanding WCAG 2.2: Contrast (Enhanced)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html", note: "The 7:1 level the light palette is held to" },
    ],
  }

export default _dev_environment
