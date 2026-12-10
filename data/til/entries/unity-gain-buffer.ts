import type { TILEntry } from "../index"

const _unity_gain_buffer: TILEntry = {
    id: "unity-gain-buffer",
    title: "A unity-gain buffer stops a load from dragging a filter down",
    date: "2026-12-09",
    category: "Electronics",
    published: true,
    body: "An op-amp voltage follower, with its output wired straight to its inverting input, has a gain of 1, a very high input impedance and a low output impedance. Put one after an RC filter and the filter sees almost no load, so its cutoff stays where you designed it. Without the buffer the next stage's input resistance becomes part of the filter and shifts both the gain and the cutoff. TI's [op-amp applications handbook](https://www.ti.com/lit/an/sboa092b/sboa092b.pdf) opens its buffer section with exactly this circuit.",
    detail: [
      {
        type: "code",
        lang: "text",
        code: `RC low-pass: R = 10 kΩ, C = 15 nF
  fc = 1 / (2π R C) = 1 / (2π x 10k x 15n) ≈ 1061 Hz, passband gain 1

Same filter driving a 10 kΩ load directly:
  passband gain = 10k / (10k + 10k) = 0.5
  R seen by C   = 10k || 10k = 5 kΩ
  fc ≈ 1 / (2π x 5k x 15n) ≈ 2122 Hz

With a voltage follower between them:
  the follower draws next to no current, so fc stays ≈ 1061 Hz with gain 1`,
        caption: "Loading halves the signal and doubles the cutoff in this example",
      },
      {
        type: "note",
        text: "Check the op-amp can swing close enough to its rails and has enough bandwidth and slew rate for the signal. A buffer that clips or rolls off early just moves the problem.",
      },
    ],
    tags: ["electronics", "op-amps", "filters", "analogue"],
    source: { label: "Texas Instruments: Handbook of Operational Amplifier Applications (SBOA092B)", url: "https://www.ti.com/lit/an/sboa092b/sboa092b.pdf" },
    series: "Op-amp basics",
    seriesPart: 2,
  }

export default _unity_gain_buffer
