import type { TILEntry } from "../index"

const _kirchhoffs_current_law: TILEntry = {
    id: "kirchhoffs-current-law",
    title: "Kirchhoff's current law: the current flowing into a node equals the current flowing out",
    date: "2026-12-08",
    category: "Electronics",
    published: true,
    body: "[Charge is conserved](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules) and a node cannot store it, so the currents entering any junction must add up to the currents leaving it. Written with signs, the sum of currents at a node is zero. It is the quickest way to find a missing current. It is also the rule that nodal analysis is built on: write KCL at every node except ground, express each current through Ohm's law and the node voltages fall out of the simultaneous equations.",
    detail: [
      {
        type: "code",
        lang: "text",
        code: `A 5 V rail feeds three branches:
  LED            12.0 mA
  sensor          8.0 mA
  pull-up         0.5 mA

KCL at the rail: I_supply = 12.0 + 8.0 + 0.5 = 20.5 mA

Missing branch: 100 mA in, 30 mA and 45 mA out
  I_third = 100 - 30 - 45 = 25 mA out`,
        caption: "Two worked examples: total current and a missing branch",
      },
      {
        type: "note",
        text: "Pick a direction for every unknown current before writing the equation. A negative answer is not an error, it just means the current flows the other way.",
      },
    ],
    tags: ["electronics", "circuits", "fundamentals"],
    source: { label: "OpenStax University Physics Volume 2: Kirchhoff's rules", url: "https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules" },
  }

export default _kirchhoffs_current_law
