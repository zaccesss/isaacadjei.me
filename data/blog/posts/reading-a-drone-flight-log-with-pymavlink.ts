import type { BlogPost } from "../index"

const _reading_a_drone_flight_log_with_pymavlink: BlogPost = {
  slug: "reading-a-drone-flight-log-with-pymavlink",
  title: "Reading a Drone Flight Log with pymavlink",
  date: "2026-12-19",
  type: "explainer",
  cover_image: "/images/blog/covers/reading-a-drone-flight-log-with-pymavlink-shot.webp",
  cover_image_dark: "/images/blog/covers/reading-a-drone-flight-log-with-pymavlink-shot-dark.webp",
  cover_alt: "Three plots from a simulated LidarSAT square mission: the flown path seen from above, altitude above home and ground speed",
  description:
    "A practical walk through ArduPilot's binary flight logs with pymavlink: opening a .BIN file, pulling out GPS, barometer and attitude records, checking a simulated square mission and cutting a 13 MB log down to 366 KB.",
  tags: ["Python", "Embedded", "Research", "Tools", "Learning"],
  projectSlug: "lidarsat",
  published: true,
  content: [
    {
      type: "p",
      text: "In [my last LidarSAT post](/blog/gps-denied-navigation-lidar-terrain-matching) I explained how [LidarSAT](/projects/lidarsat) matches LiDAR heights against terrain maps to navigate without GPS. Every number that project produces is measured against a flight log: where the drone really was according to GPS, how high it was and which way it was pointing. Before our real drone flies, I needed to be sure I could read those logs reliably. So I flew a scripted mission in [ArduPilot's simulator](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html) and pulled it apart with [pymavlink](https://github.com/ArduPilot/pymavlink). This post is the practical guide I wish I had had at the start.",
    },
    {
      type: "h2",
      text: "Two kinds of log",
    },
    {
      type: "p",
      text: "[ArduPilot](https://ardupilot.org) produces two different logs and it is easy to mix them up. The [DataFlash log](https://ardupilot.org/copter/docs/common-downloading-and-analyzing-data-logs-in-mission-planner.html) (`.BIN`) is written by the autopilot itself and holds hundreds of message types recorded at high rates. The telemetry log (`.tlog`) is written by the ground station and holds the [MAVLink](https://mavlink.io/en/) messages that were sent over the radio link, which is a smaller and slower subset. For analysis you almost always want the `.BIN`.",
    },
    {
      type: "table",
      headers: ["", "DataFlash log (.BIN)", "Telemetry log (.tlog)"],
      rows: [
        ["Written by", "The autopilot", "The ground station"],
        ["Contents", "Hundreds of message types at full rate", "MAVLink messages sent over the link"],
        ["Example names", "GPS, BARO, ATT, MODE, RFND", "GLOBAL_POSITION_INT, VFR_HUD, HEARTBEAT"],
        ["Best for", "Post-flight analysis", "Replaying what the operator saw"],
      ],
    },
    {
      type: "p",
      text: "In SITL the DataFlash logs land in a `logs` folder next to where the simulator was started. They are numbered in order (`00000001.BIN`, `00000002.BIN` and so on) and `LASTLOG.TXT` holds the number of the latest one.",
    },
    {
      type: "h2",
      text: "Opening a log and reading records",
    },
    {
      type: "p",
      text: "pymavlink is the Python library behind most of the ArduPilot ecosystem. The same `mavutil.mavlink_connection` call opens a live connection or a log file. With a file, `recv_match` reads the next record that matches your filter and returns `None` at the end of the file.",
    },
    {
      type: "code",
      lang: "python",
      text: `from pymavlink import mavutil

# the same call opens a live link or a log file, chosen from the path it is given
log = mavutil.mavlink_connection("00000004.BIN")
counts = {}
gps = []

while True:
    # filtering here skips every other record type before Python has to touch it
    msg = log.recv_match(type=["GPS", "BARO", "ATT", "MODE"], blocking=False)
    if msg is None:
        break  # end of the file
    kind = msg.get_type()
    counts[kind] = counts.get(kind, 0) + 1
    if kind == "GPS" and msg.Status >= 3:  # 3 or more is a 3D fix
        # TimeUS is microseconds since boot, so divide to get seconds
        gps.append((msg.TimeUS / 1e6, msg.Lat, msg.Lng, msg.Alt))
    elif kind == "MODE":
        # mode changes mark the take-off, mission and landing phases
        print(f"{msg.TimeUS / 1e6:7.1f} s  mode {msg.Mode}")

print(counts)`,
    },
    {
      type: "p",
      text: "Filtering by type inside `recv_match` matters more than it looks. A full log contains far more records than you need and filtering early saves a lot of Python work on every other record.",
    },
    {
      type: "h3",
      text: "Know your units",
    },
    {
      type: "p",
      text: "Most of my early confusion came from units, not code. In DataFlash logs the reader applies each field's scale factor for you, so `GPS.Lat` and `GPS.Lng` come out in degrees and heights in metres. `TimeUS` is microseconds since the autopilot booted. Live MAVLink messages are different: [`GLOBAL_POSITION_INT`](https://mavlink.io/en/messages/common.html#GLOBAL_POSITION_INT) carries latitude and longitude as integers in units of 1e-7 degrees and `relative_alt` in millimetres.",
    },
    {
      type: "callout",
      tone: "warning",
      text: "Watch which altitude you are reading. VFR_HUD's alt is height above sea level, about 584 m at the default SITL start point, so it barely changes during a 30 m climb. GLOBAL_POSITION_INT's relative_alt is height above home, which is what you usually want.",
    },
    {
      type: "h2",
      text: "Checking the square mission",
    },
    {
      type: "p",
      text: "The mission script took off to 30 m, flew four 200 m legs at 10 m/s (north, east, south and west back to the start) and landed. To check it, I converted each GPS fix to metres north and east of the first fix. Over a few hundred metres a flat-earth approximation is plenty accurate.",
    },
    {
      type: "code",
      lang: "python",
      text: `import math

R = 6_371_000  # mean Earth radius in metres
# the first fix becomes the origin, so every position is metres from the start
t0, lat0, lon0, _ = gps[0]
# a degree of latitude is the same length everywhere
north = [(lat - lat0) * math.pi / 180 * R for _, lat, _, _ in gps]
# a degree of longitude shrinks towards the poles, hence the cosine
east = [(lon - lon0) * math.pi / 180 * R * math.cos(math.radians(lat0)) for _, _, lon, _ in gps]

print(f"north-south span {max(north) - min(north):.1f} m")
print(f"east-west span   {max(east) - min(east):.1f} m")`,
    },
    {
      type: "table",
      headers: ["Check", "Result from the log"],
      rows: [
        ["GPS records", "900"],
        ["Barometer records", "3,600"],
        ["Attitude records", "1,800"],
        ["Mode changes", "3 (GUIDED, GUIDED, LAND)"],
        ["North-south span", "201.7 m"],
        ["East-west span", "201.9 m"],
        ["Barometer height range", "-0.2 m to 30.2 m"],
        ["Battery", "100% at start, 63% at landing"],
      ],
      caption: "The square and the 30 m altitude the task asked for, confirmed from the log rather than from watching the screen.",
    },
    {
      type: "p",
      text: "The record counts also tell you the logging rates. Over the same flight there are four barometer records for every GPS record and twice as many attitude records as GPS records. Knowing the rates matters later, when LiDAR readings have to be lined up with positions that were sampled at a different speed.",
    },
    {
      type: "h2",
      text: "Cutting a 13 MB log down to size",
    },
    {
      type: "p",
      text: "The full log was about 13 MB, almost all of it data we never read. I wanted a small file the whole team could copy around, so I wrote a trimming script. DataFlash files are self-describing: special `FMT` records explain how to decode every other record type, along with `FMTU`, `UNIT` and `MULT` records for units and scale factors. Keep those, keep the record types you need and the trimmed file opens in pymavlink exactly like the original.",
    },
    {
      type: "code",
      lang: "python",
      text: `from pymavlink import DFReader

# FMT, FMTU, UNIT and MULT describe how to decode everything else, so they must stay
KEEP = {"FMT", "FMTU", "UNIT", "MULT", "GPS", "BARO", "ATT", "MODE", "MSG", "POS", "ORGN"}

def trim(source, destination):
    log = DFReader.DFReader_binary(source)
    # collect (offset, length) pairs rather than decoded messages, so nothing is re-encoded
    records = []
    for fmt in log.formats.values():
        if fmt.name in KEEP:
            # each record type has a fixed length, so raw bytes copy across unchanged
            records.extend((offset, fmt.len) for offset in log.offsets[fmt.type])
    records.sort()  # keep the original file order
    # data_map is the whole file mapped into memory, so slicing it is cheap
    with open(destination, "wb") as out:
        for offset, length in records:
            out.write(log.data_map[offset:offset + length])`,
    },
    {
      type: "p",
      text: "The trimmed log came out at 366 KB. Both files gave identical record counts and identical GPS and height ranges, which is the test that proves the trim lost nothing we care about. Raw logs still never go into Git. The repository ignores `*.BIN` and `*.tlog` files and the logs live in a data folder outside version control.",
    },
    {
      type: "h2",
      text: "Lessons from a live connection",
    },
    {
      type: "p",
      text: "Flying the mission from a script taught me two things about live pymavlink connections that are worth knowing before you read a log. First, ArduPilot only sends a heartbeat to a new connection. A ground station normally requests the other message streams, so a bare script must request them itself or every wait for a position times out. Second, messages queue up. If a script reads one message every few seconds while the autopilot sends several a second, it falls further and further behind and acts on stale positions. The fix is to drain the queue and use the newest message of each type.",
    },
    {
      type: "p",
      text: "There is one record we will care about most that the simulation did not produce. ArduPilot logs rangefinder readings as [`RFND`](https://ardupilot.org/copter/docs/logmessages.html) and our simulated drone had no rangefinder. When the real drone flies with its LiDAR, RFND joins the list in `KEEP` and the matchers finally get real heights to work with.",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "pymavlink on GitHub", url: "https://github.com/ArduPilot/pymavlink" },
        { text: "ArduPilot Copter: onboard log message reference", url: "https://ardupilot.org/copter/docs/logmessages.html" },
        { text: "MAVLink common message set", url: "https://mavlink.io/en/messages/common.html" },
        { text: "ArduPilot: SITL simulator documentation", url: "https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html" },
        { text: "ArduPilot: downloading and analysing DataFlash logs", url: "https://ardupilot.org/copter/docs/common-downloading-and-analyzing-data-logs-in-mission-planner.html" },
        { text: "UAV Log Viewer: browse a DataFlash log in the browser", url: "https://plot.ardupilot.org" },
        { text: "ENGINERDS on GitHub", url: "https://github.com/ENGNERDS" },
      ],
    },
    {
      type: "h2",
      text: "Watch or listen",
    },
    {
      type: "video",
      youtubeId: "62TmGiwFiDU",
      title: "Randy Mackay: DataFlash overview",
    },
    {
      type: "video",
      youtubeId: "WcfLTW_qZ08",
      title: "ArduPilot: log analysis seminar, August 2021",
    },
  ],
}

export default _reading_a_drone_flight_log_with_pymavlink
