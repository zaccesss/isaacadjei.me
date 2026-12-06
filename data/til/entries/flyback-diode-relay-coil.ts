import type { TILEntry } from "../index"

const _flyback_diode_relay_coil: TILEntry = {
    id: "flyback-diode-relay-coil",
    title: "A relay coil needs a flyback diode because switching it off can kill the transistor driving it",
    date: "2026-12-06",
    category: "Electronics",
    published: true,
    body: "An inductor resists any change in its current with a voltage V = L x di/dt. When a transistor switches a relay coil off in well under a microsecond, di/dt is enormous and the coil drives the collector far above the supply until something breaks down, usually the transistor. A diode across the coil, cathode to the positive side, is reverse biased in normal use and gives the current a path to circulate when the switch opens, clamping the spike to about 0.7 V above the supply. Driver chips such as the [ULN2003A](https://www.ti.com/lit/ds/symlink/uln2003a.pdf) build these clamp diodes in: tie its COM pin to the coil supply and they work.",
    detail: [
      {
        type: "code",
        lang: "text",
        code: `5 V relay, 70 Ω coil, assume L = 100 mH
  coil current    I = 5 / 70 ≈ 71 mA
  switched off in 1 µs without a diode:
    V = L x di/dt = 0.1 x 0.071 / 1e-6 ≈ 7,100 V demanded

With a diode the current decays through the coil instead:
  τ = L / R = 0.1 / 70 ≈ 1.4 ms`,
        caption: "The coil never reaches 7 kV in practice: the transistor breaks down long before",
      },
      {
        type: "note",
        text: "A plain diode makes the relay release more slowly because the current dies away gently, which can also wear the contacts. Adding a Zener in series with the diode lets the clamp voltage rise higher, so the current collapses faster while still staying inside the transistor's rating.",
      },
    ],
    tags: ["electronics", "inductors", "relays", "protection"],
    source: { label: "Texas Instruments: ULN2003A datasheet", url: "https://www.ti.com/lit/ds/symlink/uln2003a.pdf" },
  }

export default _flyback_diode_relay_coil
