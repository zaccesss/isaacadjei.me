import type { Project } from "../index"

const M = "/models/hardware"

const _melophos: Project = {
    id: "melophos",
    title: "MELOPHOS: Light-Guided Instrument Learning",
    description:
      "An open platform for learning an instrument: a hub lights the next notes above a keyboard or along a fretboard, scores what is played and keeps your practice on your own server.",
    longDescription:
      "MELOPHOS (pronounced MEL-oh-fos, from the Greek for song and light) is a light-guided practice system I am designing. A small hub reads notes from an instrument, lights the notes to play on LED bars sized to real key spacing and logs every note against a practice session.\n\nThe software is released and practice runs in the browser today. The hub board and the light bars are designed and have passed the manufacturer's design review. Nothing has run on real hardware yet: having the boards made and tested on the bench is next.",
    technologies: [
      "TypeScript",
      "Vite",
      "Web MIDI API",
      "Rust",
      "WebAssembly",
      "PyO3",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "TimescaleDB",
      "MQTT",
      "ESP32-S3",
      "C++",
      "PlatformIO",
      "FastLED",
      "KiCad",
      "Docker",
      "React",
      "React Aria",
      "Next.js",
      "Mosquitto",
      "Prometheus",
      "Grafana",
      "NimBLE",
      "maturin",
      "WebRTC",
      "WebSocket",
      "Web Serial",
    ],
    category: "iot",
    featured: false,
    images: [
      "/images/projects/melophos/studio-playing.webp",
      "/images/projects/melophos/studio.webp",
      "/images/projects/melophos/studio-summary.webp",
      "/images/projects/melophos/social-preview.webp",
      "/images/projects/melophos/linkedin-cover.webp",
    ],
    github: "https://github.com/melophos/melophos",
    website: "https://melophos.com",
    getInvolved: { discussions: true, roadmap: "https://github.com/orgs/melophos/projects/1" },
    date: "2026",
    highlights: [
      "One scoring engine in Rust for the browser and the server, with results identical bit for bit",
      "A press the engine cannot place with confidence is marked not judged and counts neither for nor against the player",
      "A browser Studio with practice, progress, a rhythm game, MIDI import, offline use and remote lesson rooms",
      "A server you host yourself that installs with one command, which keeps practice history on hardware you own",
      "Instrument profiles: a 61, 76 or 88 key keyboard or a six-string guitar is a setting rather than a rebuild",
      "Hub firmware for the ESP32-S3 with Melody, Rhythm and Listen modes, tested on a computer and waiting for a board",
    ],
    cover: "/images/projects/melophos/cover-studio.webp",
    order: 6,
    status: "in-progress",
    releaseRepos: [{ name: "MELOPHOS", repo: "melophos/melophos" }],
    links: [
      { label: "All the repositories", url: "https://github.com/melophos" },
      { label: "Documentation", url: "https://github.com/melophos/melophos/tree/main/docs" },
      { label: "Self-hosting guide", url: "https://github.com/melophos/melophos/blob/main/docs/self-hosting.md" },
      { label: "Changelog", url: "https://github.com/melophos/melophos/blob/main/CHANGELOG.md" },
    ],
    sections: [
      { type: "h2", text: "See it work" },
      {
        type: "p",
        text: "Everything shown here runs in the browser with a simulated player or a MIDI keyboard.",
      },
      {
        type: "clip",
        src: "/videos/projects/melophos/practice.mp4",
        poster: "/videos/projects/melophos/practice.webp",
        alt: "The MELOPHOS Studio playing Ode to Joy with a simulated player: an amber light above the on-screen keyboard moves to each next note and a line below reports whether each note was right and how many milliseconds early or late it landed.",
        caption: "Melody practice in the Studio, driven by the simulated player.",
      },
      { type: "h2", text: "What it is for" },
      {
        type: "p",
        text: "Light-up keyboards already exist but the ones I found were locked to one brand's app, one instrument and a subscription. I wanted one that works with the instruments people already own and keeps their practice history with them. The tagline is song made visible.",
      },
      {
        type: "p",
        text: "Learning a piece means finding the right key at the right time. A light right where your hands are, on a single flat line above the keys, removes most of the searching. I made accessibility a design goal from the start rather than a feature added later: the lights sit in one plane right where the hands are and the whole system works with instruments people already own.",
      },
      {
        type: "p",
        text: "The hub has three practice modes. Melody waits for the right note, Rhythm holds a set tempo and Listen plays the piece through. v0.2.0 added the first parts of the platform: lesson rooms where two Studios connect over WebRTC through the player's own server, song import from audio, a Spotify learn list matched to the song library and room lighting through WLED and Home Assistant. Each has been tried with the software only and still needs proving with real calls, models and devices. v0.2.1 lets the server pass a profile to a hub over MQTT and lets a hub stream its own colours to the room lights. Both are tested on a computer and wait for a board.",
      },
      { type: "h2", text: "Architecture" },
      {
        type: "p",
        text: "The system has four main parts. The hub sits beside the instrument and drives the lights. The server stores sessions and handles slow work such as importing songs. The Studio is a browser app for practice, the song library and hub setup. The scoring engine is shared between them so a performance gets the same score everywhere.",
      },
      {
        type: "diagram",
        code: `flowchart TB
    INST["Keyboard or guitar"] -- "USB-MIDI, Bluetooth MIDI,<br/>MIDI jack or audio" --> HUB
    subgraph HUB["Hub on ESP32-S3"]
        IN["Inputs"] --> BUS["Note bus<br/>ring buffer"]
        BUS --> RENDER["LED renderer<br/>FastLED"]
        BUS --> REC["Session recorder"]
    end
    RENDER --> BARS["LED bars<br/>keys and frets"]
    REC -- "MQTT" --> SRV["Server<br/>FastAPI"]
    INST -. "Web MIDI" .-> STUDIO["Studio<br/>browser app"]
    STUDIO <-- "HTTPS and<br/>WebSocket" --> SRV
    CORE["Scoring engine<br/>Rust crate"] -- "WebAssembly" --> STUDIO
    CORE -- "PyO3 module" --> SRV
    SRV --> DB[("Postgres with<br/>TimescaleDB")]`,
        caption: "How the parts fit. The hub side is tested on a computer and waits for a board.",
      },
      {
        type: "p",
        text: "The hub is an ESP32-S3 because it is the one widely available chip with a USB host port to read and power a keyboard, Bluetooth LE for Bluetooth MIDI and Wi-Fi for the server, plus enough RAM for a full song. Each input runs on its own and pushes note events onto one lock-free ring buffer. A slow input never blocks the lights. The renderer maps notes to LEDs through the instrument profile and drives WS2812B bars with FastLED, which uses the chip's RMT peripheral for the timing. A session starts on the first note and ends after two minutes of silence.",
      },
      {
        type: "p",
        text: "The server is FastAPI with Postgres and TimescaleDB. Note events live in a hypertable because one session can produce thousands of rows. Hubs publish to Mosquitto on per-device topics in batches every 250 ms and each hub may send 10 messages a second with 2,400 in hand. That leaves room for a backlog after an outage. A worker handles slow imports away from the request path and recordings go to any S3-compatible store. Prometheus and Grafana watch the stack. Every service drops its privileges and runs with a read-only root.",
      },
      {
        type: "p",
        text: "Instrument profiles follow a JSON schema that every component shares. The nine components live in one monorepo and each is published to a repository of its own. The software is under AGPL-3.0 and the hardware is under CERN-OHL-S-2.0.",
      },
      { type: "h2", text: "The Studio and melody practice" },
      {
        type: "p",
        text: "The Studio is the first piece people can use. It is React 19 with React Aria Components on Vite, installs and works offline from a service worker and talks to a keyboard directly through the Web MIDI API. Plain practice needs no server at all. Pick a song and a light strip above the on-screen keyboard shows the next note in amber, with the two after it glowing dimly, the same way the hub's LEDs will. Each played note is checked for pitch and for how far from the beat it landed. A wrong note is marked while the light waits on the right one, as a teacher would.",
      },
      {
        type: "p",
        text: "I kept the practice logic pure, with no knowledge of where notes come from. The on-screen keyboard, the demo player and a real MIDI device all call the same play function with a note and a timestamp. That is what made the Play demo button cheap to build and honest to show: the simulated player goes through exactly the scoring a real performance would, including a deliberate slip now and then.",
      },
      {
        type: "code",
        lang: "typescript",
        text: `play(note: number, atMs: number): Result | null {
  if (this.finished) return null
  if (this.startedAt === null) this.startedAt = atMs
  const expected = this.song.notes[this.index]!.note
  const offsetMs = Math.round(atMs - this.startedAt - this.expectedTimeMs(this.index))
  const result = { expected, played: note, correct: note === expected, offsetMs }
  this.results.push(result)
  // a wrong note is marked and the guide waits on the same note
  if (result.correct) this.index += 1
  return result
}`,
      },
      {
        type: "image",
        src: "/images/projects/melophos/studio-summary.webp",
        alt: "The Studio practice summary after a demo run of Ode to Joy: 97% accuracy, 30 of 31 notes right, 43 ms average from the beat and a best streak of 20 notes.",
        caption: "The summary after the last note: accuracy, average timing and best streak.",
      },
      {
        type: "p",
        text: "Four public-domain pieces ship with it: Ode to Joy, Twinkle, Twinkle, Little Star, a C major scale and Brother John with both hands. Other MIDI files can be imported and their hands corrected. Web MIDI works in Chrome, Edge and desktop Firefox 108 and later. Safari and Firefox for Android cannot reach MIDI devices. The Studio checks for Web MIDI support before it asks for access.",
      },
      { type: "h2", text: "The scoring engine" },
      {
        type: "p",
        text: "The Studio's live scoring follows one note at a time. For a whole stored performance I wrote a Rust crate that matches each expected note with the closest unused press of the same pitch inside a timing window, 150 ms by default, then counts what is left as misses and wrong notes. Wrong presses count against accuracy so mashing every key cannot score 100%. The same crate now builds to WebAssembly for the Studio and to a Python module through PyO3 for the server. Both match the native build bit for bit on shared fixtures. A performance gets the same score everywhere. On top of it sits a follower that treats each hand as its own line with one shared tempo. A steady but slower performance is not scored as late. A press it cannot place with confidence is marked not judged. The follower is still in progress and every figure for it comes from synthetic performances: on an unseen set it called 33 of 86,197 right notes wrong, against 109 of 62,959 for the earlier design.",
      },
      { type: "h2", text: "The hub and the light bar" },
      {
        type: "p",
        text: "The hub and the light bars are designed in KiCad. Pick a board or a case below to turn it in 3D. The board models show the copper, the printed labels and the parts.",
      },
      {
        type: "callout",
        tone: "note",
        text: "Both boards are revision one and have passed the manufacturer's design review. They are waiting to be made, with bench testing and the printed cases to follow. Small details may still change.",
      },
      {
        type: "models",
        models: [
          {
            id: "model-hub",
            kind: "board",
            name: "Hub board",
            description:
              "The board at the centre of MELOPHOS. It carries the ESP32-S3, the 5 V inlet, a USB host port for the keyboard, three outputs for the light bars, the MIDI jacks and the audio input.",
            src: `${M}/melophos-hub.glb`,
            still: `${M}/melophos-hub.webp`,
            stillAlt: "A render of the MELOPHOS hub board at an angle: a rectangular board with the ESP32-S3 module, the MIDI jacks and the USB and power connectors along its edges.",
          },
          {
            id: "model-octave-bar",
            kind: "board",
            name: "Octave light bar",
            description:
              "A long narrow board that sits above one octave of the keyboard, with one LED for each of its twelve keys. A connector at each end joins it to the next bar and the bars chain along the keyboard.",
            src: `${M}/melophos-octave-bar.glb`,
            still: `${M}/melophos-octave-bar.webp`,
            stillAlt: "A render of the octave light bar at an angle: a long narrow board with a row of twelve small LEDs and a connector at each end.",
          },
          {
            id: "model-hub-case",
            kind: "case",
            name: "Hub case",
            description:
              "A two-part printed case for the hub, about 141 mm by 104 mm: a base with vents and openings for the jacks and a lid with the MELOPHOS name raised on it. The model shows the two parts side by side.",
            src: `${M}/melophos-hub-case.glb`,
            still: `${M}/melophos-hub-case.webp`,
            stillAlt: "A render of the hub case: an open rectangular base with vents along its walls and round openings for the jacks, beside its lid with the word MELOPHOS raised on it.",
          },
          {
            id: "model-light-bar-case",
            kind: "case",
            name: "Octave light bar housing",
            description:
              "The printed parts that hold one octave bar above the keys, each about 164 mm long: a frame, a retainer, the strip of diffuser tiles that spreads each LED's light and one of the clips that joins the bars. The model lays the four parts out one behind the other.",
            src: `${M}/melophos-light-bar-case.glb`,
          },
          {
            id: "model-bars-at-the-piano",
            kind: "scene",
            name: "Light bars and hub along 88 keys",
            description:
              "A sketch of MELOPHOS along a full 88 key piano: seven octave light bars and the two short end bars sit end to end on a rail behind the keys. Each light is over its own key and the hub is on the table at the right. The boards are the real models. The keys and the rail are plain blocks at roughly real size, there to show the scale and not a real piano. Zoom in to see a bar up close.",
            src: `${M}/melophos-at-the-piano.glb`,
          },
        ],
      },
      { type: "h2", text: "Where it stands" },
      {
        type: "table",
        headers: ["Component", "Built so far", "Still to come"],
        rows: [
          ["Studio", "Practice with falling notes, looping, slow-down and one-hand practice, progress views, a rhythm game with personal bests, MIDI import, offline use, lesson rooms and hub profiles over Web Serial", "The hub screens: control, the fit wizard and the firmware installer"],
          ["Scoring engine", "The Rust engine with its WebAssembly and Python builds and the tempo-following design", "Measuring it on recordings of real players"],
          ["Hub firmware", "USB-MIDI, Bluetooth MIDI, the three modes, sessions over MQTT and Wi-Fi updates, tested on a computer", "Running on a real board"],
          ["Server", "Accounts, hub pairing by a short code, Postgres storage, MQTT ingestion, profile commands for the hub, signed webhooks, the song library and signed amd64 and arm64 images that install with one command", "Pairing checked against a real hub and a run on a Raspberry Pi 5"],
          ["Hardware", "Hub board, octave bar and end bars rev A, the hub case, bar clips and diffusers, all designed", "First boards made and assembled, the printed enclosure and rail"],
        ],
        caption: "Where each part stands at v0.2.1, published on 24 December 2026. v1 targets February 2027",
      },
    ],
    references: [
      {
        title: "Web MIDI API (MDN)",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API",
        note: "How the Studio reads a keyboard in the browser, with browser support.",
      },
      {
        title: "MIDI 1.0 Core Specifications (MIDI Association)",
        url: "https://midi.org/midi-1-0-core-specifications",
        note: "The note on and note off messages every input is built around. It also defines the 31250 baud serial MIDI the hub's jack input reads.",
      },
      {
        title: "WS2812B datasheet",
        url: "https://cdn-shop.adafruit.com/datasheets/WS2812B.pdf",
        note: "The addressable LEDs on the key and fret bars.",
      },
      {
        title: "FastLED",
        url: "https://github.com/FastLED/FastLED",
        note: "The LED library the hub's renderer uses.",
      },
      {
        title: "ESP32-S3 Series datasheet (Espressif)",
        url: "https://documentation.espressif.com/esp32-s3_datasheet_en.pdf",
        note: "The hub's microcontroller, chosen for its USB host, Bluetooth LE and Wi-Fi.",
      },
      {
        title: "PyO3 user guide",
        url: "https://pyo3.rs/",
        note: "How the Rust scoring engine is exposed to the Python server.",
      },
    ],
  }

export default _melophos
