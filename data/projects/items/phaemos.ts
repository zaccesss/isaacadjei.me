import type { Project } from "../index"

const M = "/models/hardware"

const _phaemos: Project = {
    id: "phaemos",
    title: "PHAEMOS: Predictive Maintenance Platform",
    description:
      "An open industrial IoT platform that streams sensor readings from four microcontroller nodes, scores every reading with a calibrated Isolation Forest and turns sustained anomalies into alerts and maintenance tickets on a live dashboard.",
    longDescription:
      "PHAEMOS (pronounced FAY-mos, from the Ancient Greek roots for \"to reveal\" and \"system or order\") is a predictive maintenance platform I am building from the hardware up. Sensor nodes report what a machine is doing, a FastAPI backend scores and stores every reading and a Next.js dashboard shows it live, so a machine that is drifting away from normal is caught before it breaks down. The tagline is reveal before failure.\n\nThe software runs end to end today: ingest, storage, anomaly scoring, alert rules, tickets, notifications and the dashboard, with a simulator that can inject faults such as a failing bearing standing in for real machines. Four nodes are planned (an ESP32 gateway with 11 sensors, an STM32 Black Pill running a vibration FFT at 100 Hz, an Arduino Nano and a Raspberry Pi Pico 2W). Their firmware is written and each has a carrier board that is designed and waiting to be made. The latest release, v2.9.0 on 22 December 2026, makes the software ready to launch apart from the hosted accounts it needs. Every release now publishes a signed backend container image.\n\nThe project lives in its own GitHub organisation as a monorepo. Each component folder (backend, frontend, firmware, hardware, the Rust edge gateway, the client tools, the infrastructure and the Discord worker) is published to its own read-only repository on every merge to main. Software is licensed under AGPL-3.0 and the hardware designs under the CERN Open Hardware Licence v2.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "scikit-learn",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Rust",
      "Go",
      "C",
      "C++",
      "MicroPython",
      "ESP32",
      "STM32",
      "Docker",
      "WebSocket",
    ],
    category: "iot",
    featured: false,
    images: [
      "/images/projects/phaemos/dashboard.webp",
      "/images/projects/phaemos/device.webp",
      "/images/projects/phaemos/alerts.webp",
      "/images/projects/phaemos/tickets.webp",
      "/images/projects/phaemos/compare.webp",
      "/images/projects/phaemos/devices.webp",
      "/images/projects/phaemos/dashboard-light.webp",
      "/images/projects/phaemos/device-light.webp",
    ],
    github: "https://github.com/phaemos/phaemos",
    website: "https://phaemos.com",
    getInvolved: { discussions: true, roadmap: "https://github.com/orgs/phaemos/projects/1" },
    date: "2026",
    highlights: [
      "End-to-end pipeline: nodes and a Rust store-and-forward gateway post readings to FastAPI, which scores, stores and streams each one to the dashboard over WebSocket",
      "Three checks per machine: an Isolation Forest, a per-sensor baseline and a CUSUM change detector, all on one 0 to 1 scale where 0.7 is outside normal",
      "A new model has to prove itself before it goes live: at most one false alert per machine per week on readings it never trained on and at least 60% of injected faults caught",
      "Measured on simulated machines: 0.67 false alerts per machine-week on a healthy week, a 5 °C step caught 89% of the time within 30 minutes and a doubled vibration 94%",
      "An alert needs a sustained spell (most of two minutes) and clears only after 30 calm minutes. A fault that comes and goes keeps one alert and one ticket",
      "Operations built in: alert rules, maintenance windows, webhooks to Slack, Discord and Teams, email and SMS, an audit log and role-based access with two-factor sign-in plus Google, GitHub and Microsoft accounts",
      "Monorepo split into eight published component repositories, with a Python SDK and fault-injecting simulator plus a Go CLI for load testing",
      "Every release carries `phaemosctl` for six systems, the edge gateway and the Python client with build provenance, plus a signed backend image for amd64 and arm64",
    ],
    cover: "/images/projects/phaemos/cover-dashboard-light.webp",
    coverDark: "/images/projects/phaemos/cover-dashboard.webp",
    order: 3,
    status: "in-progress",
    links: [
      { label: "PHAEMOS on GitHub", url: "https://github.com/phaemos" },
      { label: "Documentation", url: "https://github.com/phaemos/phaemos/tree/main/docs" },
      { label: "Milestones", url: "https://github.com/phaemos/phaemos/milestones" },
      { label: "Releases", url: "https://github.com/phaemos/phaemos/releases" },
      { label: "Changelog", url: "https://github.com/phaemos/phaemos/blob/main/CHANGELOG.md" },
    ],
    sections: [
      {
        type: "clip",
        src: "/videos/projects/phaemos/tour.mp4",
        poster: "/videos/projects/phaemos/tour.webp",
        alt: "A tour of the PHAEMOS dashboard moving from the fleet overview to a machine's live charts, the alert list and the ticket view.",
        caption: "A tour of the dashboard running against simulated machines.",
      },
      { type: "h2", text: "Why I built it" },
      {
        type: "p",
        text: "Machines rarely fail suddenly. A bearing wears, a motor runs a little hotter and vibration creeps up for days before anything breaks. Most of that is visible in sensor data long before it is audible on the shop floor. I wanted a platform that covers the whole path from a sensor wired to a microcontroller to a ticket in a technician's queue. Building every layer myself meant I had to make the hardware, the backend, the model and the interface agree with each other.",
      },
      { type: "h2", text: "Architecture" },
      {
        type: "p",
        text: "Readings start on the nodes. The STM32 and the Nano report to the ESP32 over UART and serial, while the ESP32 and the Pico 2W post to the API over Wi-Fi every 5 seconds. The Rust edge gateway is optional. It reads readings as JSON lines on standard input, from the simulator or a script on a site computer, appends each one to a spool file, syncs it to disk and forwards spooled readings in order. When the API is unreachable it retries with backoff capped at one minute. A reboot loses nothing and an outage loses only the oldest readings once the spool reaches its caps (8 MiB or 7 days by default).",
      },
      {
        type: "diagram",
        code: `flowchart LR
    subgraph NODES["Sensor nodes"]
        STM["STM32 Black Pill<br/>vibration FFT"]
        NANO["Arduino Nano<br/>auxiliary sensors"]
        ESP["ESP32 hub<br/>11 sensors"]
        PICO["Pico 2W<br/>ambient sensors"]
    end
    STM -- "UART" --> ESP
    NANO -- "serial" --> ESP
    SIM["Simulator or a script<br/>JSON lines"] -.-> EDGE["Rust edge gateway<br/>spools through outages"]
    ESP -- "POST every 5 s" --> API
    PICO -- "POST over Wi-Fi" --> API
    EDGE -- "forwards in order" --> API
    API["FastAPI<br/>scoring, rules, tickets"]
    API --> DB[("PostgreSQL 19")]
    API -. "rate limits and locks" .-> REDIS[("Redis 8")]
    API -- "WebSocket" --> UI["Next.js dashboard"]
    API --> OUT["Webhooks, email<br/>and SMS"]`,
        caption: "From the sensor nodes through the edge gateway and the API to storage and the dashboard.",
      },
      {
        type: "p",
        text: "The backend is FastAPI on Python 3.12 with PostgreSQL 19 behind it. Redis 8 holds the rate limit counters and the lock that lets one API worker run each liveness sweep, with a fallback to memory when Redis is down so a request is never blocked. WebSocket fan-out still lives inside the API process. The dashboard is Next.js 16 with Tailwind CSS. It receives live readings over WebSocket and falls back to polling the latest reading every 5 seconds.",
      },
      { type: "h3", text: "Ingesting and scoring a reading" },
      {
        type: "diagram",
        code: `sequenceDiagram
    participant N as Node or edge gateway
    participant A as FastAPI
    participant M as Anomaly model
    participant D as PostgreSQL
    participant W as Dashboard
    N->>A: POST /api/v1/telemetry with X-API-Key
    A->>A: Look up the device by its key
    A->>M: Score with the machine's own model when every feature it needs is there
    M-->>A: Score from 0 to 1, outside normal at 0.7 or above
    A->>D: Save the reading with its score
    A->>A: Check the device's alert rules
    A->>D: A sustained spell of high scores raises one alert and opens a ticket
    A-->>W: Broadcast the reading over WebSocket
    W->>A: Poll the latest reading every 5 s as a fallback`,
        caption: "One reading from arrival to the dashboard. Rules are skipped during a maintenance window.",
      },
      {
        type: "clip",
        src: "/videos/projects/phaemos/machine.mp4",
        poster: "/videos/projects/phaemos/machine.webp",
        alt: "A machine's page in PHAEMOS showing the anomaly score chart with its threshold line above one small chart per sensor, each updating live.",
        caption: "A machine's page: the anomaly score first, then one chart per sensor with its own scale and unit.",
      },
      { type: "h2", text: "Anomaly scoring" },
      {
        type: "p",
        text: "The model is unsupervised, which matters because nobody has a labelled history of faults for a new machine. It learns what normal looks like for each machine and reports how far a reading is from it. Since v2.6.0 every machine with enough history gets three checks of its own. A scikit-learn Isolation Forest judges the combination of sensors. A per-sensor baseline, kept for up to four operating states, catches one sensor far outside its usual range. A change detector predicts each sensor from the machine's other sensors and a daily profile and runs a two-sided CUSUM on what is left, which catches a step or a slow drift that a range cannot.",
      },
      {
        type: "p",
        text: "All three map onto one scale from 0 to 1, where a typical healthy reading is 0 and the boundary is 0.7. A reading's score is the largest of the three. The forest's boundary is measured, not guessed. A machine's clean readings are split by time: the oldest 60% fit the model, the next 20% set the boundary at the score only 1 healthy reading in 1,000 is worse than and the newest 20% are kept back for the figures below.",
      },
      {
        type: "code",
        lang: "python",
        text: `def normalise(model, raw_scores):
    typical = model.phaemos_typical_decision
    decisions = raw_scores - model.offset_
    # a typical reading maps to 0 and the measured boundary to the 0.7 threshold
    return np.clip(0.7 * (typical - decisions) / typical, 0.0, 1.0)`,
      },
      {
        type: "p",
        text: "My first version mapped the raw score onto 0 to 1 with a fixed formula and marked almost every reading as an anomaly once a model was trained. The calibration above fixed that. The second lesson was the 5% contamination setting, which told the model to treat one reading in twenty as abnormal by design. Measuring the boundary on held-back healthy readings replaced it.",
      },
      { type: "h3", text: "A model has to earn its place" },
      {
        type: "p",
        text: "A nightly retrain fits a new model, then replays held-back readings through the real alert decision and injects labelled faults (temperature steps, drifts, a doubled vibration, a current spike). The new model is refused and the one in service kept when it raises more than one false alert per machine per week, catches fewer than 60% of the faults in time or would move the machine's idea of normal further than a set bound. That last check guards against a slow walk, which is what a drifting fault or a forged sensor looks like. A person has to accept a real change. Every model file is signed and a file that does not verify is never loaded.",
      },
      {
        type: "table",
        headers: ["Simulated test", "Result"],
        rows: [
          ["False alerts on a healthy week", "0.67 per machine-week (95% interval 0.40 to 0.96)"],
          ["Temperature step of +5 °C", "Caught in 89% of runs within 30 minutes, median 4 minutes"],
          ["Temperature step of +2 °C", "Caught in 58% of runs within 30 minutes"],
          ["Drift of +2 °C an hour", "Caught in 99% of runs, median 70 minutes"],
          ["Vibration doubling", "Caught in 94% of runs within 30 minutes, median 4 minutes"],
          ["Current up 25%", "Caught in 62% of runs within 30 minutes"],
          ["Drift of +0.5 °C an hour", "Caught in 52% of runs, median 3.6 hours"],
        ],
        caption: "Six test seeds no setting was tuned on, eight simulated machines each, trained on 14 days and tested on the next 7. From the project's architecture guide.",
      },
      {
        type: "p",
        text: "The slow drift is the weakest spot and the guide says so. The model follows a machine's level over two hours so a warmer room or a season does not raise alerts. That same adaptation lets a very slow drift through for a while. A six-hour window caught more drifts on the tuning seeds but raised more false alerts. I kept two hours. False alerts on a healthy machine cost more trust than a drift caught a few hours later.",
      },
      { type: "h3", text: "From score to alert" },
      {
        type: "p",
        text: "One high score is not enough. An alert needs a sustained spell: at least 80% of the scored readings in the last two minutes (or 24 intervals, at least 12 readings) at or over 0.7. A clear excursion at the critical score of 0.85 raises on one minute. The alert opens a maintenance ticket and its message names the sensor and roughly how far it has moved, such as a temperature running roughly 2.4 °C above what the machine normally shows for its load. It resolves only after 30 calm minutes. A fault that comes and goes keeps one alert open. After it resolves a new warning waits 15 minutes and a critical one 5.",
      },
      {
        type: "clip",
        src: "/videos/projects/phaemos/alerts-tickets.mp4",
        poster: "/videos/projects/phaemos/alerts-tickets.webp",
        alt: "The alerts list in PHAEMOS with severity shown as a dot and a word, followed by opening a ticket for a machine picked by name.",
        caption: "Alerts form one list and a ticket opens from a button with the machine picked by name.",
      },
      {
        type: "callout",
        tone: "note",
        text: "Every figure here comes from simulated machines. The next step is training on readings from the real nodes once they are wired, which will show how far the simulator's idea of normal matches a real motor.",
      },
      { type: "h2", text: "Hardware" },
      {
        type: "table",
        headers: ["Board", "Language", "Role"],
        rows: [
          ["ESP32 DevKit", "C++ (Arduino)", "Primary node: 11 sensors, OLED, buzzer, RGB LED, relay and Wi-Fi to the API"],
          ["STM32 Black Pill F411CEU6", "C (STM32 HAL)", "Vibration node: MPU6050 sampled at 100 Hz over I2C, FFT and UART to the ESP32"],
          ["Arduino Nano", "C++ (Arduino)", "Secondary node: BME280, LDR and FC-28 over serial to the ESP32"],
          ["Raspberry Pi Pico 2W", "MicroPython", "Ambient node: BME280, LDR and OLED with Wi-Fi straight to the API"],
        ],
        caption: "The four planned nodes.",
      },
      {
        type: "p",
        text: "The vibration node reports the peak frequency rather than a raw g value, because bearing faults, imbalance and misalignment each show up at characteristic frequencies. My first FFT was a hand-written DFT, which is O(N squared). It now runs a self-contained radix-2 FFT on a 128-point buffer. A CMSIS-DSP path is in the code too but stays switched off until a build with it has been tested. Every node's circuit is simulated in Proteus first and the boards that get manufactured are laid out in KiCad.",
      },
      { type: "h3", text: "The four boards" },
      {
        type: "p",
        text: "Each node has its own carrier board, designed in KiCad and waiting to be made. Pick a board or a case below to turn it in 3D. The board models show the copper, the printed labels and the parts. Every node has a case design too.",
      },
      {
        type: "callout",
        tone: "note",
        text: "Every board here is revision one and has passed the manufacturer's design review. They are waiting to be made, with bench testing and the printed cases to follow, so small details may still change. The ESP32 node case is an early draft: it leaves extra room for the plug-in modules and needs a fit check against the real parts before it is printed.",
      },
      {
        type: "models",
        models: [
          {
            id: "model-esp32-node",
            kind: "board",
            name: "ESP32 primary node board",
            description:
              "The largest of the four boards. An ESP32 DevKit V1 plugs into two rows of sockets and the board around it carries the connectors for the node's eleven sensors, an OLED, a buzzer, an RGB LED and a relay. It collects the readings from the Black Pill and Nano nodes over UART and posts everything to the API over Wi-Fi.",
            src: `${M}/phaemos-esp32-node.glb`,
            still: `${M}/phaemos-esp32-node.webp`,
            stillAlt: "A render of the ESP32 primary node board at an angle: a green rectangular board with the black ESP32 DevKit plugged into its socket strips near one side and rows of connectors for the sensors around it.",
          },
          {
            id: "model-stm32-node",
            kind: "board",
            name: "Black Pill vibration node board",
            description:
              "A carrier for the STM32F411 Black Pill, which plugs into two rows of sockets. It connects the MPU6050 that the node samples at 100 Hz and the UART link that sends the peak frequency to the ESP32.",
            src: `${M}/phaemos-stm32-node.glb`,
            still: `${M}/phaemos-stm32-node.webp`,
            stillAlt: "A render of the Black Pill vibration node board at an angle: a small green board with the black STM32 Black Pill plugged into two socket strips across its middle, its USB-C port at the top and connectors along the edges.",
          },
          {
            id: "model-nano-node",
            kind: "board",
            name: "Nano auxiliary node board",
            description:
              "A carrier for the Arduino Nano, which plugs into two rows of sockets. It has a socket for the BME280 breakout and connectors for the LDR, the FC-28 and the serial link to the ESP32.",
            src: `${M}/phaemos-nano-node.glb`,
            still: `${M}/phaemos-nano-node.webp`,
            stillAlt: "A render of the Nano auxiliary node board at an angle: a small green board with the blue Arduino Nano plugged into two black socket strips near the top edge, its USB port facing outwards, a socket for the BME280 breakout beside it and white connectors along the right side.",
          },
          {
            id: "model-pico-w-node",
            kind: "board",
            name: "Pico 2 W ambient node board",
            description:
              "A carrier for the Raspberry Pi Pico 2 W, which plugs into two rows of sockets. It has a socket for the BME280 breakout and connectors for the LDR and the OLED. This node posts straight to the API over Wi-Fi.",
            src: `${M}/phaemos-pico-w-node.glb`,
            still: `${M}/phaemos-pico-w-node.webp`,
            stillAlt: "A render of the Pico 2 W ambient node board at an angle: a small green board with two rows of sockets for the Pico and a socket for the BME280 breakout.",
          },
          {
            id: "model-stm32-node-case",
            kind: "case",
            name: "Black Pill node case",
            description:
              "A two-part printed case for the Black Pill vibration node: a base about 124 mm by 74 mm by 26 mm that the board screws into and a flat lid. The model shows the two parts side by side.",
            src: `${M}/phaemos-stm32-node-case.glb`,
            still: `${M}/phaemos-stm32-node-case.webp`,
            stillAlt: "A render of the Black Pill node case: an open rectangular base with screw posts at the corners beside its flat lid.",
          },
          {
            id: "model-nano-node-case",
            kind: "case",
            name: "Nano node case",
            description:
              "A two-part printed case for the Nano auxiliary node: a base about 106 mm by 80 mm by 26 mm with slots in the walls for the connectors and a flat lid with a window. The model shows the two parts side by side.",
            src: `${M}/phaemos-nano-node-case.glb`,
            still: `${M}/phaemos-nano-node-case.webp`,
            stillAlt: "A render of the Nano node case: an open rectangular base with screw posts at the corners beside its flat lid, which has a rectangular window and the words Nano node raised on it.",
          },
          {
            id: "model-pico-w-node-case",
            kind: "case",
            name: "Pico 2 W node case",
            description:
              "A two-part printed case for the Pico 2 W ambient node: a base about 124 mm by 74 mm by 26 mm and a flat lid. The model shows the two parts side by side.",
            src: `${M}/phaemos-pico-w-node-case.glb`,
            still: `${M}/phaemos-pico-w-node-case.webp`,
            stillAlt: "A render of the Pico 2 W node case: an open rectangular base with screw posts at the corners beside its flat lid.",
          },
          {
            id: "model-esp32-node-case",
            kind: "case",
            name: "ESP32 node case (draft)",
            description:
              "An early draft of a two-part printed case for the ESP32 primary node: a base about 106 mm by 186 mm by 52 mm with slots in the walls for the terminals and cables, beside a lid with holes for the status lights, a window over the display socket, vents over the gas sensor and the regulators and the PHAEMOS emblem and name sunk into it like the other cases. It is taller than the others on purpose, with room for a module standing upright in its socket, until the real parts can be measured.",
            src: `${M}/phaemos-esp32-node-case.glb`,
          },
          {
            id: "model-nodes-in-place",
            kind: "scene",
            name: "The four nodes around a motor",
            description:
              "A sketch of how the four nodes sit around one machine. The Black Pill vibration node is beside the motor, with a pale cable running to its sensor on the motor's foot. It and the Nano auxiliary node each have a link cable to the larger ESP32 primary node, which sends the readings on. The Pico 2 W ambient node stands apart and reports over Wi-Fi. The boards are the real models. The motor and the bench are plain blocks at roughly real size, there to show the scale and not a real installation.",
            src: `${M}/phaemos-beside-a-motor.glb`,
          },
        ],
      },
      { type: "h2", text: "The dashboard" },
      {
        type: "p",
        text: "The latest redesign came from using the dashboard every day against the simulator. Live readings are drawn as one small chart per sensor with its own scale, unit and latest value, so pressure near 1000 hPa no longer flattens a 23 degree temperature. The anomaly score comes first with the 0.7 threshold and a 10-reading average drawn on it. Filters are single segmented controls and status, severity and priority show as a dot plus a word, so colour is never the only signal. The dashboard opens on the machine with the newest active alert.",
      },
      {
        type: "clip",
        src: "/videos/projects/phaemos/compare.mp4",
        poster: "/videos/projects/phaemos/compare.webp",
        alt: "The Compare page with two machines selected, one showing its anomaly score climbing above the threshold as vibration ramps up while the other stays near zero.",
        caption: "Comparing a compressor with a developing fault against a healthy spindle motor.",
      },
      {
        type: "p",
        text: "The redesign also exposed two quiet bugs. The palette was missing shades such as surface-300 and every -400 step, so much of the text and many borders rendered with no colour, above all in the light theme. Separately, layout classes had been spelt the British way (items-centre, justify-centre, transition-colours), which Tailwind silently ignores, so alignment and transitions were lost on 16 components.",
      },
      { type: "h2", text: "Security and operations" },
      {
        type: "ul",
        items: [
          "Every device authenticates with its own X-API-Key on ingest. People sign in with a password, Google, GitHub or Microsoft and get a 15-minute access token plus a 7-day refresh cookie.",
          "Two-factor authentication, once enrolled, is required at every sign-in through a short-lived challenge. Each code is accepted once and changing the password ends every other session.",
          "A Microsoft email never links to an existing account, since a work or school tenant can set an address it never verified.",
          "Admin, Technician and Viewer roles are enforced on API routes and in the interface. Every significant change is written to an audit log.",
          "Each sign-in is a session the server keeps. A refresh token works once and is swapped on every use. Presenting an old one ends the session. Sign-in with Google, GitHub and Microsoft uses PKCE.",
          "Since v2.9.0 the API counts request bodies as they arrive and stops at its limits instead of trusting the size a client declares. It accepts one signing algorithm, refuses odd paths before they reach a route and serves its metrics only to the machine itself or a named monitoring network.",
          "The dashboard's API client can only ever send the access token to the API's own address. The anomaly model file is signed and a file that does not verify is never loaded.",
          "Every image is pinned by digest and each release publishes a signed backend image with a software bill of materials. CI runs tests, dependency audits, gitleaks and CodeQL, which also covers the Go client and the Rust gateway. JWT handling moved from python-jose to PyJWT when python-jose had no fixed release for a published advisory.",
        ],
      },
      {
        type: "clip",
        src: "/videos/projects/phaemos/overview.mp4",
        poster: "/videos/projects/phaemos/overview.webp",
        alt: "The PHAEMOS fleet overview with health summary cards and a list of devices with their status.",
        caption: "The fleet overview.",
      },
      { type: "h2", text: "Recent releases" },
      {
        type: "table",
        headers: ["Release", "What arrived"],
        rows: [
          ["v2.7.0 (27 November 2026)", "A signed backend container image on every release for amd64 and arm64, with a software bill of materials and build provenance. CI runs in about half the time"],
          ["v2.8.0 (14 December 2026)", "PostgreSQL 15 to 19, rehearsed on a stack holding 60,000 readings with every table unchanged. Three more views of every node board and dependency fixes for published advisories"],
          ["v2.9.0 (22 December 2026)", "A hardening pass across the API, dashboard, edge gateway, clients and firmware. A rehearsal that deploys the whole production stack on any computer with Docker, scripts that check DNS and the live services, browser and accessibility tests for the dashboard, Redis 8 and Grafana 13"],
        ],
        caption: "The three releases since the page was last updated. The changelog in the repository has every change.",
      },
      { type: "h2", text: "What is next" },
      {
        type: "p",
        text: "The Launch milestone, due on 28 February 2027, is the hosted services: the backend on a server, the dashboard at phaemos.com, the documentation site, DNS, email, alert texts, the contact form's bot check, Google and GitHub sign-in and the status page. The Hardware milestone, due on 31 May 2027, tests the full sensor suite on all four nodes, collects readings from real machines and trains the models on them. A sequence model for time-series prediction comes after that.",
      },
    ],
    references: [
      {
        title: "Isolation Forest (Liu, Ting and Zhou, ICDM 2008)",
        url: "https://doi.org/10.1109/ICDM.2008.17",
        note: "The original paper behind the anomaly model: anomalies are few and different, so they are isolated in fewer random splits.",
      },
      {
        title: "Isolation Forest, author's copy (PDF)",
        url: "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/icdm08b.pdf",
        note: "A free copy of the same paper from Zhi-Hua Zhou's publication page.",
      },
      {
        title: "scikit-learn IsolationForest documentation",
        url: "https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html",
        note: "The implementation used, including score_samples, offset_ and contamination, which the calibration builds on.",
      },
      {
        title: "ESP32 Series datasheet (Espressif)",
        url: "https://documentation.espressif.com/esp32_datasheet_en.pdf",
        note: "The primary node's microcontroller.",
      },
      {
        title: "CMSIS-DSP documentation (Arm)",
        url: "https://arm-software.github.io/CMSIS-DSP/latest/",
        note: "The optional real FFT path in the STM32 vibration node's firmware, switched off until it has been tested.",
      },
      {
        title: "FastAPI documentation",
        url: "https://fastapi.tiangolo.com/",
        note: "The backend framework.",
      },
    ],
  }

export default _phaemos
