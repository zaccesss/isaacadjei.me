import type { NewsletterIssueFile } from "../index"

const issue: NewsletterIssueFile = {
  number: 17,
  id: "issue-17-end-of-year",
  slug: "bridges-drones-and-the-first-program",
  title: "Bridges, drones and the first program",
  subtitle: "The last issue of the year: the Millennium Bridge wobble, Ada Lovelace and new posts on PHAEMOS, MELOPHOS and drone navigation.",
  tags: ["Research", "Embedded", "Hardware", "Python", "Learning", "IoT"],
  date: "2026-12-25",
  published: true,
  intro: [
    { type: "p", text: "This is the last issue of the year, so thank you for reading. Whether you have been here since May or joined last week, it means a lot. The year closes with two of my favourite stories and four posts from the projects I have been building all autumn." },
    { type: "h2", text: "Two stories to end the year" },
    { type: "p", text: "[The Millennium Bridge Wobble](/blog/millennium-bridge-wobble) is about the London footbridge that closed two days after opening because the people walking on it fell into step with its sway. It explains synchronous lateral excitation, how dampers fixed it and why it matters to anyone who designs feedback loops. [Ada Lovelace, Note G and the First Published Program](/blog/ada-lovelace-first-program) looks at what her 1843 notes actually contain: a step-by-step plan to calculate Bernoulli numbers on a machine that was never built, the same calculation in Python, the first published bug and the bigger idea that still matters." },
    { type: "h2", text: "From my own projects" },
    { type: "p", text: "[Why PHAEMOS Has a Rust Edge Gateway](/blog/phaemos-rust-edge-gateway) is about factory networks that drop for minutes at a time. Readings now pass through a small store-and-forward gateway that spools every one to disk before sending it, with backoff that notices recovery. [Designing LED Bars That Fit 61, 76 and 88-Key Keyboards](/blog/melophos-led-bars-61-76-88-keys) shows how MELOPHOS puts exactly one LED above every key using one octave bar design, short end bars and a power budget that respects USB and the LEDs." },
    { type: "p", text: "Two posts come from LidarSAT, the research project I am building with three teammates. [GPS-Denied Navigation Explained](/blog/gps-denied-navigation-lidar-terrain-matching) shows how a drone can work out where it is by measuring the shape of the ground below and finding that shape on a public height map. [Reading a Drone Flight Log with pymavlink](/blog/reading-a-drone-flight-log-with-pymavlink) is the practical side: opening ArduPilot's binary logs, checking a simulated square mission and cutting a 13 MB log down to 366 KB." },
    { type: "h2", text: "Small things I learned" },
    {
      type: "ul",
      items: [
        "[HTTP 307 keeps the request method](/til/http-307-vs-302), while 302 may not.",
        "[Redis INCR with EXPIRE](/til/redis-incr-expire-rate-limit) is the simplest rate limiter there is.",
        "[git subtree split](/til/git-subtree-split) can publish one folder as its own repository, history included.",
        "[WS2812B LEDs need a level shifter](/til/ws2812b-level-shifter) when driven from 3.3 V logic.",
        "[Isolation Forest finds anomalies](/til/isolation-forest-short-paths) because they take fewer random splits to isolate.",
        "[Rust's borrowing rules](/til/rust-ownership-data-races) turn data races into compile errors.",
      ],
    },
    { type: "p", text: "The next issue arrives in January. Have a restful Christmas." },
  ],
}

export default issue
