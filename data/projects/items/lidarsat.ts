import type { Project } from "../index"

const _lidarsat: Project = {
    id: "lidarsat",
    title: "LidarSAT: GPS-Denied Drone Navigation",
    description:
      "A four-person research project on locating a drone without GPS by matching LiDAR height profiles to public terrain maps, comparing a classic matcher with a learned one. I own the repository and tooling, the LiDAR simulator, the matcher test bench, the particle filter, error measurement and the drone side.",
    longDescription:
      "GPS can be jammed, spoofed or blocked. A drone without it only knows roughly how it has moved since take-off and that estimate drifts further every second. LidarSAT tests terrain-referenced navigation instead: a downward LiDAR measures the shape of the ground under the drone and that height profile is searched for on a very accurate public height map. The map data is the Environment Agency National LIDAR Programme, which covers England at one height value per square metre.\n\nThe research compares two ways of doing the matching on the same data. A classic template matcher follows the approach of a published winning system from the SPRIN-D challenge. A small neural network is trained only on readings from our own simulator. Three questions drive the work: whether the learned matcher beats the classic one, how much accuracy a cheap single-point LiDAR loses against a scanning one and whether a system trained in simulation still works on real flight data from a low-cost drone.\n\nIt is a team project of four under the ENGINERDS organisation, run in one-week cycles over about 20 weeks. I own the repository and its tooling, the flight path generator, the LiDAR simulator, the matcher test bench, the particle filter, error measurement, the drone build and its flight logs. My first milestone was a simulated drone flying a measured mission and producing a log the rest of the pipeline can read. Since then the simulator flies over real terrain, the drift of odometry alone is measured and the bench and filter that every matcher will run through are built.",
    technologies: [
      "Python",
      "ArduPilot",
      "SITL",
      "pymavlink",
      "MAVLink",
      "NumPy",
      "Matplotlib",
      "rasterio",
      "uv",
      "pytest",
      "Ruff",
      "GitHub Actions",
      "Ubuntu",
      "UTM",
    ],
    github: "https://github.com/ENGNERDS",
    category: "other",
    featured: false,
    images: [
      "/images/projects/lidarsat/cover-build-log.webp",
      "/images/projects/lidarsat/simulator-level1.webp",
      "/images/projects/lidarsat/measurement-grid.webp",
      "/images/projects/lidarsat/map-crops.webp",
      "/images/projects/lidarsat/tercom-chilterns.webp",
      "/images/projects/lidarsat/flight-dark.webp",
      "/images/projects/lidarsat/flight-light.webp",
      "/images/projects/lidarsat/sitl-build.webp",
      "/images/projects/lidarsat/sitl-configure.webp",
    ],
    date: "2026",
    highlights: [
      "A LiDAR simulator that flies generated flights over real one-metre height maps of England, with a straight-down beam, ray marching for tilted beams and the range noise of a real sensor",
      "The first number to beat: over 160 simulated flights on four real map tiles, odometry alone is a median 37.9 m off after 2 km",
      "A test bench that scores every matcher on the same seeded samples, with two stand-in matchers that prove the scoring is right",
      "A particle filter over position and heading that holds a 2 km flight to 0.3 m in the median when given a perfect matcher, against 20.2 m for odometry alone",
      "Simulated ArduPilot Copter mission: a 200 m square at 30 m altitude and 10 m/s, holding 30.0 m on every leg and landing with 63% battery",
      "Built ArduPilot Copter 4.7.1 SITL natively on an Ubuntu ARM64 virtual machine on Apple silicon, with the full setup written up as a guide",
      "Troubleshooting log of 29 real problems with the exact error text and the fix for each, three of them bugs in the mission script's own MAVLink handling",
      "Log trimming that cuts a 13 MB ArduPilot log to 366 KB while keeping every GPS, barometer, attitude and mode record the pipeline needs",
      "Repository tooling: uv lock file, Ruff and pytest in CI, pre-commit, CODEOWNERS by area, Gitleaks scanning and each folder published to its own read-only repository",
      "Team workflow: Linear cycles mirrored to GitHub issues and milestones, shared labels, a project board and Discord feeds with slash commands",
    ],
    cover: "/images/projects/lidarsat/cover-terrain-flight.webp",
    order: 7,
    status: "research",
    links: [
      { label: "SPRIN-D baseline paper", url: "https://arxiv.org/abs/2510.01348" },
    ],
    team: [
      { name: "Louis Mensah", github: "Louisomeg", role: "Project lead: issues, code review and key decisions" },
      { name: "Isaac Adjei", github: "zaccesss", role: "Repository and tooling, flight path generator, LiDAR simulator, matcher test bench, particle filter, error measurement, drone build and flight logs" },
      { name: "Emmanuel Ofori Mensah", github: "mannycodes20", role: "Data pipeline, the prior height map and project docs, later the particle filter" },
      { name: "Emmanuel Boachie", github: "EB-Glitch08", role: "Simulator, classic matcher and learned matcher" },
    ],
    sections: [
      {
        type: "image",
        src: "/images/projects/lidarsat/flight-dark.webp",
        alt: "Three plots of a simulated flight. Left: the flown path seen from above, a near-perfect 200 m square with take-off and landing at the origin. Top right: altitude above home climbing to 30 m, holding for about 95 seconds and descending to land. Bottom right: ground speed reaching 10 m/s on each of the four legs with a dip to near zero at each corner.",
        caption: "The LID-23 mission in ArduPilot SITL: a 200 m square flown at 30 m altitude and 10 m/s, plotted from the flight log.",
      },
      { type: "h2", text: "The idea" },
      {
        type: "p",
        text: "One measurement works like this. The drone flies at a known height, say 30 m above take-off. The LiDAR pointing down reads 22 m to whatever is below, so the surface there is 8 m high, which could be a house. As the drone flies on, those heights form a profile, a fingerprint of the ground. The system searches the map for the place where the same fingerprint appears, then a particle filter tracks that position over time.",
      },
      {
        type: "diagram",
        code: `flowchart LR
    EA["Environment Agency<br/>National LIDAR Programme"] --> DATA["Data pipeline<br/>height map tiles"]
    DATA --> SIM["Simulator<br/>synthetic LiDAR readings"]
    SIM --> CLASSIC["Classic matcher<br/>template matching"]
    SIM --> LEARNED["Learned matcher<br/>small neural network"]
    DRONE["Drone flight logs<br/>GPS as ground truth"] --> CLASSIC
    DRONE --> LEARNED
    CLASSIC -- "heat map" --> PF["Particle filter<br/>position over time"]
    LEARNED -- "heat map" --> PF
    PF --> EVAL["Evaluation<br/>error against ground truth"]
    DRONE --> EVAL`,
        caption: "The research pipeline. The two matchers share one input and output format, so they can be swapped and compared fairly.",
      },
      {
        type: "p",
        text: "The classic matcher slides a measurement over the map and scores every position, producing a heat map of where the drone probably is. The learned matcher has the same input and output but learns which ground features are stable, such as building edges and hills. It also learns which are not, such as tree tops and parked cars. The simulator adds noise, beam width, missing readings and drift, randomised per sample, so the network learns to ignore them. Version 1 deliberately leaves out obstacle avoidance and on-board inference: flights are recorded and processed on a laptop afterwards.",
      },
      { type: "h2", text: "My part: from a simulated flight to a usable log" },
      {
        type: "p",
        text: "The software never waits for the drone. If parts arrive late or a flight goes wrong, the research still moves in simulation. My first job on the drone side was to prove the whole path from a flight to numbers on a laptop before any hardware exists, using [ArduPilot's software-in-the-loop simulator](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html). The real drone will run the same ArduPilot firmware, so everything learned here carries over.",
      },
      {
        type: "image",
        src: "/images/projects/lidarsat/sitl-build.webp",
        alt: "A terminal showing the last ArduCopter source files compiling, the build summary for bin/arducopter and the message that the copter build finished successfully in 1 minute 30 seconds.",
        caption: "ArduPilot Copter 4.7.1 SITL building natively on an ARM64 Ubuntu virtual machine in 1 minute 30 seconds.",
      },
      {
        type: "p",
        text: "I ran ArduPilot at the stable Copter 4.7.1 tag on an Ubuntu ARM64 virtual machine in UTM on an Apple silicon Mac, with 8 GB of memory and 4 cores. SITL builds natively on ARM64, so nothing is emulated. The mission itself is a Python script using pymavlink. It waits for a GPS fix, arms, takes off to 30 m, flies four 200 m legs (north, east, south, then west back to the start) and lands, with a battery floor and a timeout on each leg so a stuck flight lands instead of hovering until the battery is empty.",
      },
      {
        type: "diagram",
        code: `flowchart TD
    VM["Ubuntu ARM64 VM<br/>ArduPilot SITL Copter 4.7.1"] --> MISSION["Mission script<br/>pymavlink over TCP 5760"]
    MISSION --> BIN["ArduPilot flight log<br/>about 13 MB"]
    BIN --> TRIM["Trim the log<br/>GPS, BARO, ATT, MODE, MSG, POS"]
    TRIM --> SMALL["Trimmed log<br/>366 KB, kept out of Git"]
    SMALL --> READ["Log reader<br/>NumPy arrays and plots"]
    READ --> CHECK["Check the mission<br/>square size and height"]
    READ --> EVAL["Error measurement<br/>estimate against GPS"]`,
        caption: "My flight-log workflow, from the simulator to the evaluation stage.",
      },
      {
        type: "table",
        headers: ["Check", "Result"],
        rows: [
          ["GPS fix", "Type 6 with 10 satellites"],
          ["Height held", "30.0 m on every leg"],
          ["Ground speed", "10 m/s on each leg"],
          ["GPS track span", "201.7 m north to south, 201.9 m east to west"],
          ["Barometer height", "-0.2 m to 30.2 m"],
          ["Records in the log", "900 GPS, 3,600 barometer, 1,800 attitude and 3 mode changes"],
          ["Battery", "100% at start, 63% after landing"],
        ],
        caption: "The verified run that produced the mission log.",
      },
      {
        type: "p",
        text: "A full ArduPilot log is about 13 MB because it records hundreds of message types. The pipeline only needs a few, so I wrote a trimming script that keeps the GPS, barometer, attitude, mode, message and position records plus the format records needed to decode them. The trimmed file is 366 KB and gave exactly the same record counts and GPS and height ranges as the original when read back with pymavlink. Raw logs never go into Git. A log reader turns these records into NumPy arrays with a height plot and a path plot.",
      },
      { type: "h3", text: "What went wrong along the way" },
      {
        type: "p",
        text: "I logged every problem with its exact error text and fix, 29 in total, so the next person needs about 30 minutes instead of a day. A few were worth more than the rest. ArduPilot only sends a heartbeat to a new connection, so a bare pymavlink script has to request the other data streams itself or every wait times out. Reading one message per loop fell further and further behind, so the script acted on positions that were minutes old until it drained the queue and used the newest message (there is [a short note on waiting for one message type](/til/pymavlink-recv-match-type)). Setting the old waypoint speed parameter silently did nothing on 4.7.1, which names it WP_SPD. The flight only looked right because 10 m/s was already the default.",
      },
      {
        type: "p",
        text: "Several of these were gaps in ArduPilot's own documentation, so I fixed them at the source. Five corrections to the ArduPilot wiki are merged, among them the 4.7 parameter and stream rate names that caught me out. A change that adds timeouts to pymavlink's waits for a GPS fix and for arming is in review. All of it is on the [open source page](/open-source?q=ardupilot).",
      },
      {
        type: "callout",
        tone: "tip",
        text: "A parameter set from a script that the firmware does not recognise produces no error at all. Read the parameter back after setting it.",
      },
      { type: "h2", text: "Simulating the LiDAR on real terrain" },
      {
        type: "p",
        text: "The matchers need thousands of measurements with a known right answer, long before a drone flies. So I built the simulator in levels. Level 0 flies a generated flight over a real map tile and reads the surface straight below the drone at every step. Level 1 adds ray marching, so a beam that tilts when the drone leans lands where a real one would, behind the drone and outwards in a turn. A noise model for the TF02-Pro, the single-point LiDAR we expect to fly, adds range error and drops the readings a real sensor would lose.",
      },
      {
        type: "image",
        src: "/images/projects/lidarsat/simulator-level0.webp",
        alt: "Two plots. Top: a shaded height map of fields, hedges, trees and buildings with a straight 1 km flight line drawn across it. Bottom: the drone's level height at about 210 m above sea level and under it the surface the LiDAR saw along the flight, rising gently, dipping into a valley and spiking over trees and buildings.",
        caption: "Simulator Level 0: a 1 km flight over a real tile and the height profile the LiDAR reads along it. Contains Environment Agency data, Open Government Licence v3.0.",
      },
      {
        type: "p",
        text: "A helper downloads the tiles for any area straight from the [Environment Agency portal](https://environment.data.gov.uk/dataset/2e8d0733-4f43-48b4-9e51-631c25d1b0a9) and a crop loader cuts a square of map around any point, even one on the corner where four tiles meet. One finding changed the flight plan: at a fixed 30 m above take-off the sensor gets an echo on only 48.3% of steps over hilly ground, so the real flights will follow the terrain.",
      },
      { type: "h2", text: "The number to beat" },
      {
        type: "p",
        text: "Without a map, a drone only has odometry, its own estimate of how it has moved. I measured how far that drifts before anything else was built, so every later result has something honest to be compared with. Over 160 simulated flights of 2 km on four real tiles, odometry alone is a median 37.9 m from the truth at the end. Across the whole flight the median error is 17.9 m and the worst 5% is 51.9 m.",
      },
      {
        type: "image",
        src: "/images/projects/lidarsat/odometry-baseline.webp",
        alt: "A line chart of position error against distance flown for 160 flights. Thin orange lines fan out from zero as distance grows, some passing 100 m by 2 km. A thick black line, the median, climbs steadily to about 38 m at 2 km.",
        caption: "Odometry alone over 2 km: each thin line is one flight and the black line is the median.",
      },
      { type: "h2", text: "One grid, one bench, every matcher" },
      {
        type: "p",
        text: "A cheap single-point LiDAR gives one height at a time and a scanning one gives thousands. To compare matchers fairly, both are turned into the same input: a 128 m square grid of measured heights with a second layer marking which cells were measured at all. A matcher takes that grid and a 256 m crop of map around the drone's guessed position and gives back a heat map, one score for every place the grid could sit.",
      },
      {
        type: "image",
        src: "/images/projects/lidarsat/three-grids-thirsk.webp",
        alt: "Three panels of the same 128 m square of the town of Thirsk. Left: the height map with buildings and streets, a flight line and a 30 m circle. Middle: the single-point LiDAR's view, a thin line of readings along the last 128 m flown, 0.4% of the cells. Right: the scanning stand-in's view, a filled 30 m circle of the same buildings, 17.6% of the cells.",
        caption: "The same square three ways: the map, what a single-point LiDAR measures along a flight and what a scan measures from one hover. Contains Environment Agency data, Open Government Licence v3.0.",
      },
      {
        type: "p",
        text: "The bench scores any matcher on the same seeded samples and reports the median error, the worst 5% and the share within 5 m and 10 m. Two stand-in matchers prove the scoring itself. An oracle that is told the truth must score 0 m. A matcher that always answers \"where we guessed\" must score the odometry error, which is within 10 m on only 15% of scanning samples. Anything near that has found nothing. The bench also showed how little a single-point sample holds: a median of 79 measured cells out of 16,384, against 2,186 for a scan.",
      },
      {
        type: "image",
        src: "/images/projects/lidarsat/matcher-bench.webp",
        alt: "Three panels from the test bench. Left: a 256 m map crop with the grid's square drawn at the true position. Middle: the measurement grid, a patch of measured heights with the rest blank. Right: the heat map, brightest exactly on the true position, 47.5 m from the guess at the centre.",
        caption: "One scanning sample through the bench: the map crop, the measurement grid and the oracle's heat map with its peak on the truth.",
      },
      { type: "h2", text: "The particle filter" },
      {
        type: "p",
        text: "One match is a guess. The filter joins many matches with the odometry over a whole flight. It holds 1,000 particles, each a possible position and heading. Every odometry step moves them with noise, every heat map weighs them by the score where they stand and they are drawn again when too few still count.",
      },
      {
        type: "image",
        src: "/images/projects/lidarsat/particle-filter.webp",
        alt: "Top: four scatter plots of the particle cloud around the true position, spread over about 60 m at the start, a little tighter after one update and collapsed onto the truth after three and after ten. Bottom: position error over a 2 km flight, where odometry alone climbs to about 22 m while the filter with the oracle matcher stays near zero.",
        caption: "The particle cloud closing on the true position, then the error over a 2 km flight with and without the filter.",
      },
      {
        type: "table",
        headers: ["Run over 40 flights of 2 km", "Median error", "Worst 5%"],
        rows: [
          ["Odometry alone", "20.2 m", "56.2 m"],
          ["Filter with a matcher that adds nothing", "20.0 m", "56.2 m"],
          ["Filter with a perfect matcher", "0.3 m", "0.7 m"],
        ],
        caption: "The two ends of what the filter can do. A real matcher will land between them.",
      },
      {
        type: "p",
        text: "The perfect-matcher row is the ceiling, not a result for our method. The useful finding was that the filter needs more noise than the odometry model has. Odometry's scale error stays the same for a whole flight, which fresh noise at every step cannot follow, so with the odometry's own noise alone the filter still lost the drone. A small extra position noise fixed it.",
      },
      { type: "h2", text: "Error measurement" },
      {
        type: "p",
        text: "Evaluation is the end of the pipeline. It compares an estimated path with ground truth, which on early flights is GPS kept switched on. The first function measures the straight-line error between an estimate and the truth in map metres and is tested with a normal case, an edge case and an error case. The tools report error over a whole path including the worst 5%, plot paths over the height map and produce the numbers behind each research question.",
      },
      { type: "h2", text: "Repository and team tooling" },
      {
        type: "p",
        text: "I set up the repository so four people could work in it from day one: a uv lock file, Ruff and pytest in CI with pre-commit locally, Dependabot, Gitleaks scanning, issue and pull request templates and CODEOWNERS that request review from whoever owns a folder. Each top-level folder is also published to its own read-only repository on every merge. Setup guides cover macOS, Linux and Windows, with troubleshooting pages for Python, Git, CI and the planning tools.",
      },
      {
        type: "ul",
        items: [
          "Weekly Linear cycles, each issue with a goal, a check anyone can run, what to show in the meeting and what to learn first.",
          "Every Linear issue has a GitHub twin with matching status, cycle and assignee, plus shared labels for area, kind, phase, priority and status.",
          "A GitHub project board with table, board and roadmap views plus milestones for each cycle.",
          "A Discord server with feeds for GitHub and Linear activity, a relay for announcements and slash commands for the team.",
        ],
      },
      { type: "h2", text: "What is next" },
      {
        type: "p",
        text: "Next is the classic matcher on the bench, then a runner that flies it through the particle filter over full simulated flights. That gives the first real error number for the project's first review gate and decides the drone's hardware, most likely a cheap single-point LiDAR. After that the learned matcher trains, the drone is built and flown by hand with GPS on as a data recorder and both matchers run on real flight logs.",
      },
    ],
    references: [
      {
        title: "Kilometer-Scale GNSS-Denied UAV Navigation via Heightmap Gradients: A Winning System from the SPRIN-D Challenge",
        url: "https://arxiv.org/abs/2510.01348",
        note: "The closest existing system. Our classic baseline follows its approach.",
      },
      {
        title: "Environment Agency National LIDAR Programme",
        url: "https://environment.data.gov.uk/dataset/2e8d0733-4f43-48b4-9e51-631c25d1b0a9",
        note: "The height map data for England, free under the Open Government Licence.",
      },
      {
        title: "ArduPilot SITL simulator (software in the loop)",
        url: "https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html",
        note: "The simulated drone the mission flies on.",
      },
      {
        title: "pymavlink (MAVLink Python library)",
        url: "https://mavlink.io/en/mavgen_python/",
        note: "How the mission script talks to the autopilot and how the logs are read.",
      },
    ],
  }

export default _lidarsat
