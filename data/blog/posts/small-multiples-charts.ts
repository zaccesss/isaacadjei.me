import type { BlogPost } from "../index"

const _small_multiples_charts: BlogPost = {
  slug: "small-multiples-charts",
  title: "Small Multiples Beat One Crowded Chart",
  date: "2026-11-30",
  type: "blog",
  cover_image: "/images/blog/covers/small-multiples-charts-shot.webp",
  cover_image_dark: "/images/blog/covers/small-multiples-charts-shot-dark.webp",
  cover_alt: "PHAEMOS compare view with two machines side by side, each with a column of small charts for anomaly score and vibration",
  description:
    "Why the PHAEMOS dashboard stopped drawing every sensor on one chart and now gives each sensor its own small chart with its own scale, plus the React code and the rules I follow when I design one.",
  tags: ["IoT", "React", "TypeScript", "Web", "Accessibility"],
  projectSlug: "phaemos",
  published: true,
  content: [
    {
      type: "p",
      text: "The first version of the live readings chart in [PHAEMOS](https://phaemos.com) put everything on one set of axes. Temperature, humidity, vibration, current, pressure and the rest, each as a coloured line. It looked busy, which I mistook for impressive. Then I tried to answer a simple question from it: is this machine's temperature rising? I could not tell. The temperature line was a flat stripe along the bottom.",
    },
    {
      type: "p",
      text: "The reason was pressure. A [BME280](https://www.bosch-sensortec.com/en/products/environmental-sensors/humidity-sensors-bme280) reports air pressure in hectopascals, so its line sat around 1000 while the temperature sat around 23. On a shared y axis from 0 to about 1000, a few degrees of change is invisible. Every sensor with small values was crushed flat by the one with large values.",
    },
    {
      type: "h2",
      text: "What small multiples are",
    },
    {
      type: "p",
      text: "Small multiples are a grid of small charts that share a design but each show one slice of the data. Edward Tufte popularised the term in books such as [The Visual Display of Quantitative Information](https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/). The idea is that the eye learns how to read the first chart and then reads the rest almost for free, comparing shapes across the grid. Each chart gets its own scale, so each series uses the full height available to it.",
    },
    {
      type: "table",
      headers: ["", "One crowded chart", "Small multiples"],
      rows: [
        ["Scale", "Shared, so large values flatten small ones", "Each series has its own"],
        ["Legend", "Needed so readers can match colour to line", "The title is the label, so no legend"],
        ["Colour", "Carries the identity of every series", "Optional, used only as a hint"],
        ["Comparing shape", "Lines overlap and hide each other", "Shapes sit side by side"],
        ["Comparing absolute values", "Easy if the units match", "Harder, so show the latest value as a number"],
      ],
    },
    {
      type: "h2",
      text: "How the PHAEMOS version works",
    },
    {
      type: "p",
      text: "Each device page now shows a grid. The anomaly score comes first and spans the full width, because it is the one number that says whether the machine needs attention. Below it, each sensor that has data gets its own small area chart with a label, a unit and the latest value printed in the corner.",
    },
    {
      type: "clip",
      src: "/videos/projects/phaemos/machine.mp4",
      poster: "/videos/projects/phaemos/machine.webp",
      alt: "A machine's page in PHAEMOS showing the anomaly score chart with its threshold line above one small chart per sensor, each updating live.",
      caption: "The anomaly score first, then one small chart per sensor with its own scale and unit.",
    },
    {
      type: "code",
      lang: "tsx",
      text: `interface Metric {
  key: keyof Telemetry
  label: string
  unit: string
  colour: string
  digits: number
}

const METRICS: Metric[] = [
  { key: "vib_magnitude", label: "Vibration", unit: "g", colour: "#2563eb", digits: 2 },
  { key: "temperature", label: "Temperature", unit: "°C", colour: "#f97316", digits: 1 },
  { key: "pressure", label: "Pressure", unit: "hPa", colour: "#8b5cf6", digits: 1 },
  // ...one entry per sensor
]

// only draw a chart for sensors this node actually has
const shown = METRICS.filter((m) =>
  readings.some((r) => r[m.key] !== null && r[m.key] !== undefined),
)

return (
  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
    {hasScore && <MetricChart metric={SCORE} data={data} threshold={0.7} wide />}
    {shown.map((m) => <MetricChart key={m.key} metric={m} data={data} />)}
  </div>
)`,
    },
    {
      type: "p",
      text: "Filtering to the sensors a node really has turned out to matter. PHAEMOS has four kinds of node: an ESP32 hub with many sensors, an STM32 focused on vibration, an Arduino Nano and a Pico. Drawing ten empty charts for a node with four sensors would be its own kind of clutter.",
    },
    {
      type: "h3",
      text: "Letting each chart choose its own scale",
    },
    {
      type: "p",
      text: "In [Recharts](https://recharts.org) the important line is the [y axis domain](https://recharts.github.io/en-US/api/YAxis/). For sensors it is set to auto at both ends, so a temperature chart ranges over a few degrees and a pressure chart over a few hectopascals. The anomaly score is the exception. It is fixed from 0 to 1 so that the alert threshold line at 0.7 always sits in the same place and a reader learns where danger is.",
    },
    {
      type: "code",
      lang: "tsx",
      text: `<YAxis
  width={48}
  tick={{ fontSize: 10 }}
  domain={threshold !== undefined ? [0, 1] : ["auto", "auto"]}
/>
{threshold !== undefined && (
  <ReferenceLine y={threshold} strokeDasharray="4 4" label="alert threshold" />
)}`,
    },
    {
      type: "callout",
      tone: "warning",
      text: "Independent scales are a strength and a trap. Two charts can look equally dramatic when one moved by 0.1 and the other by 50. That is why every small chart prints its latest value and unit as text. The shape tells you the trend and the number tells you the size.",
    },
    {
      type: "h3",
      text: "Showing the trend, not just the noise",
    },
    {
      type: "p",
      text: "The anomaly score is noisy by design. With a 5 percent contamination setting, a healthy machine is expected to have a few flagged readings. So the score chart draws each reading as a faint line and a 10-reading rolling average as a solid one on top. One spike is expected. A rising average is the thing worth acting on, which matches how [the alerting works](/blog/alerts-that-do-not-cry-wolf) too: an alert needs three anomalous readings in a row.",
    },
    {
      type: "h2",
      text: "Rules I now follow for small multiples",
    },
    {
      type: "ol",
      items: [
        "Keep every chart in the grid the same size and style, so differences come from the data and not the layout.",
        "Share the x axis. All the PHAEMOS charts cover the same time range, picked once with a 1h, 6h, 24h or 7d control at the top.",
        "Put the label and unit in the title. No legends.",
        "Print the latest value as text, so the reader never has to estimate from the axis.",
        "Put the most important chart first and make it bigger.",
        "Never rely on colour alone. Each series is identified by its title, so the colours are a bonus for those who can tell them apart.",
      ],
    },
    {
      type: "h2",
      text: "When one chart is still the right answer",
    },
    {
      type: "p",
      text: "Small multiples are not always better. If you need to compare exact values of a few series in the same unit at the same moment, such as current drawn by three motors, one chart with a shared axis does that more directly. My rough test: if the series share a unit and a range, overlay them. If they do not, split them.",
    },
    {
      type: "p",
      text: "The result is a dashboard where I can glance at a machine and tell what is moving. That is the whole point of a chart. The rest of the dashboard is on the [PHAEMOS project page](/projects/phaemos).",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "Datawrapper: what to consider when creating small multiple line charts", url: "https://www.datawrapper.de/blog/what-to-consider-when-creating-small-multiple-line-charts" },
        { text: "ONS Service Manual: small multiple charts", url: "https://service-manual.ons.gov.uk/data-visualisation/chart-types/small-multiple-charts" },
        { text: "Pew Research Center: how we use small multiple charts", url: "https://www.pewresearch.org/decoded/2018/12/20/how-pew-research-center-uses-small-multiple-charts/" },
        { text: "Edward Tufte: The Visual Display of Quantitative Information", url: "https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/" },
        { text: "Recharts documentation", url: "https://recharts.org" },
        { text: "PHAEMOS project site", url: "https://phaemos.com" },
      ],
    },
  ],
}

export default _small_multiples_charts
