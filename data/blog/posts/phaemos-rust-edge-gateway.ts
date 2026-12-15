import type { BlogPost } from "../index"

const _phaemos_rust_edge_gateway: BlogPost = {
    slug: "phaemos-rust-edge-gateway",
    title: "Why PHAEMOS Has a Rust Edge Gateway",
    date: "2026-12-13",
    type: "blog",
    cover_image: "/images/blog/covers/phaemos-rust-edge-gateway-shot.webp",
    cover_image_dark: "/images/blog/covers/phaemos-rust-edge-gateway-shot-dark.webp",
    cover_alt: "Close-up of the PHAEMOS dashboard: two anomaly alerts above machine cards for Pump skid and Spindle motor, both marked Online",
    projectSlug: "phaemos",
    description:
      "Factories lose network connectivity, so PHAEMOS readings go through a small store-and-forward gateway written in Rust that spools every reading to disk before sending it.",
    tags: ["IoT", "Rust", "Embedded", "Software Engineering"],
    published: true,
    content: [
      {
        type: "p",
        text: "[PHAEMOS](https://phaemos.com) is my predictive maintenance platform: sensor nodes on machines send readings to an API, a model scores them and the dashboard raises tickets before a bearing fails. For most of its life the nodes posted straight to the API. That works on a desk with good Wi-Fi. It does not work on a factory floor where the network drops for minutes at a time, because every reading taken during an outage is simply gone. This post is about the small program that fixes that and why I wrote it in [Rust](https://www.rust-lang.org) rather than Python, the language the rest of the backend uses.",
      },
      {
        type: "h2",
        text: "The problem: readings that vanish",
      },
      {
        type: "p",
        text: "A node like the [ESP32](https://www.espressif.com/en/products/socs/esp32) has very little memory and no filesystem I want to trust for long-term buffering. If its HTTP request fails, the honest options are to drop the reading or to keep retrying and block the next one. Both are bad for a predictive maintenance system, where the readings just before a failure are exactly the ones you most want. The answer is a gateway: a Raspberry Pi or any small Linux box sitting next to the machines that accepts readings locally and takes responsibility for getting them to the server.",
      },
      {
        type: "diagram",
        code: `flowchart LR
    N["Sensor node<br/>serial JSON lines"] --> G["phaemos-edge"]
    G --> S[("Spool file<br/>on disk")]
    S --> G
    G -- "POST /api/v1/telemetry<br/>in order, with backoff" --> A["PHAEMOS API"]`,
        caption: "Store and forward: every reading lands on disk before anything is sent.",
      },
      {
        type: "h2",
        text: "What the gateway does",
      },
      {
        type: "ol",
        items: [
          "Reads readings as JSON lines on standard input, for example piped from a node's serial port.",
          "Checks each line is a JSON object with a non-empty device_id and skips anything else with a message.",
          "Appends the line to a spool file and syncs it to disk before doing anything else.",
          "Forwards spooled readings to the API in order. On the first failure it stops, keeps the rest and backs off.",
        ],
      },
      {
        type: "p",
        text: "The whole thing is about 300 lines across five files. That size was deliberate. A gateway that runs unattended for months should be small enough to read in one sitting.",
      },
      {
        type: "h2",
        text: "Durability in two small functions",
      },
      {
        type: "p",
        text: "The spool is an append-only text file with one reading per line. Writing a reading means appending it and calling [sync_data](https://doc.rust-lang.org/std/fs/struct.File.html#method.sync_data), which asks the operating system to push the bytes to the storage device rather than leaving them in a cache. If power is cut a moment later, the reading is still there.",
      },
      {
        type: "p",
        text: "Removing forwarded readings is the subtle part. Rewriting the file in place would leave a half-written spool if the gateway crashed in the middle. Instead the remaining lines go to a temporary file, that file is synced and then renamed over the spool. A [rename](https://doc.rust-lang.org/std/fs/fn.rename.html) within one filesystem is atomic, so after a crash you have either the old spool or the new one, never a mix.",
      },
      {
        type: "code",
        lang: "rust",
        text: `pub fn ack(&self, count: usize) -> io::Result<()> {
    if count == 0 {
        return Ok(());
    }
    let remaining: Vec<String> = self.pending()?.into_iter().skip(count).collect();
    let temp = self.path.with_extension("tmp");
    {
        let mut file = File::create(&temp)?;
        for line in &remaining {
            writeln!(file, "{line}")?;
        }
        file.sync_data()?;
    }
    // atomic on the same filesystem: old spool or new spool, never half of each
    fs::rename(&temp, &self.path)
}`,
      },
      {
        type: "h2",
        text: "Backoff that notices recovery",
      },
      {
        type: "p",
        text: "When the API is unreachable the gateway waits 1, 2, 4, 8 seconds and so on before trying again, capped at one minute. This is [exponential backoff](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter). The cap matters more than the doubling. Without it a long outage would push the next attempt hours away and the gateway would sit on a full spool long after the network came back.",
      },
      {
        type: "code",
        lang: "rust",
        text: `pub fn delay(attempt: u32) -> Duration {
    let exponent = attempt.saturating_sub(1).min(16);
    Duration::from_secs((BASE_SECS << exponent).min(MAX_SECS))
}`,
      },
      {
        type: "p",
        text: "The saturating_sub and min(16) guard against a silly but real bug: shifting a u64 by a huge number panics in debug builds. A test checks that u32::MAX attempts still returns sixty seconds.",
      },
      {
        type: "h2",
        text: "Why Rust and not Python",
      },
      {
        type: "p",
        text: "PHAEMOS already has Python in the backend and the client SDK, plus a Go command-line tool for load testing. Adding a third language needed a reason, so it went through a decision record like every other choice in the project. The reasons were specific to where this program runs.",
      },
      {
        type: "table",
        headers: ["Need", "Python", "Rust"],
        rows: [
          ["Install on a Raspberry Pi", "Interpreter, virtual environment and packages", "One binary of about 3 MB, cross-compiled for ARM"],
          ["Run for months unattended", "Possible, with more moving parts to update", "No runtime and no garbage collector to tune"],
          ["Avoid whole classes of crash", "Caught at run time, if at all", "Many caught at compile time: unsafe code is forbidden in [Cargo.toml](https://doc.rust-lang.org/cargo/reference/manifest.html#the-lints-section)"],
          ["Lint strictly", "Ruff and mypy", "[Clippy](https://rust-lang.github.io/rust-clippy/) with the pedantic group as warnings, failing CI on any warning"],
        ],
        caption: "The trade-off for a long-running gateway on small hardware.",
      },
      {
        type: "p",
        text: "Rust also made me write the error paths. Every function that touches the disk returns an io::Result, so the compiler will not let me forget that a write can fail. In Python I would have had to remember. Two dependencies cover everything: [serde_json](https://docs.rs/serde_json) for parsing and [ureq](https://docs.rs/ureq), a small blocking HTTP client, which suits a program that sends one request at a time on purpose.",
      },
      {
        type: "h2",
        text: "What I would still improve",
      },
      {
        type: "p",
        text: "Being honest about the limits is part of the design. Retries are only attempted when a new line arrives, so a node that goes quiet during an outage leaves its backlog waiting until the next reading. For PHAEMOS nodes that report every few seconds that is fine. A timer thread would make it independent of input. The spool is also read in full on every flush, which is simple and fast at thousands of lines but would need an offset index at millions. Both are on my list rather than solved early, because the current version already does the one job that mattered: no reading is lost when the network is.",
      },
      {
        type: "callout",
        tone: "note",
        text: "The gateway is published as a read-only copy at [github.com/phaemos/edge](https://github.com/phaemos/edge). Issues and pull requests go to the [main PHAEMOS repository](https://github.com/phaemos/phaemos). The wider platform is on the [PHAEMOS project page](/projects/phaemos).",
      },
      {
        type: "h2",
        text: "Further reading",
      },
      {
        type: "ol-links",
        items: [
          { text: "PHAEMOS project site", url: "https://phaemos.com" },
          { text: "phaemos/edge: the gateway's source, tests and README", url: "https://github.com/phaemos/edge" },
          { text: "The Rust Book: understanding ownership", url: "https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html" },
          { text: "Rust standard library: File, including sync_data and sync_all", url: "https://doc.rust-lang.org/std/fs/struct.File.html" },
          { text: "ureq: a simple blocking HTTP client for Rust", url: "https://docs.rs/ureq" },
          { text: "Clippy lint reference", url: "https://rust-lang.github.io/rust-clippy/" },
          { text: "Amazon Builders' Library: timeouts, retries and backoff with jitter", url: "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter" },
        ],
      },
      {
        type: "h2",
        text: "Watch or listen",
      },
      {
        type: "spotify",
        episodeId: "2uWchD5VNR41wREIVhkFrW",
        title: "Oxide and Friends: Across the Chasm with Rust",
      },
    ],
  }

export default _phaemos_rust_edge_gateway
