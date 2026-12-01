import type { TILEntry } from "../index"

const _css_color_mix: TILEntry = {
    id: "css-color-mix",
    title: "CSS color-mix() blends two colours in the browser",
    date: "2026-12-01",
    category: "CSS",
    published: true,
    body: "[`color-mix()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix) takes a colour space and two colours with optional percentages, then returns the blend. `color-mix(in oklab, var(--accent) 20%, white)` gives a tint of the accent without a second hard-coded value. It is Baseline widely available, so a whole palette of hover states and chart fills can derive from a few tokens. Mixing with `transparent` instead of white gives a translucent version that works on any background.",
    detail: [
      {
        type: "code",
        lang: "css",
        code: `:root {
  --accent: #0057b8;
}

.badge {
  background: color-mix(in oklab, var(--accent) 15%, white);
  color: var(--accent);
}

.badge:hover {
  background: color-mix(in oklab, var(--accent) 25%, white);
}`,
        caption: "A tint and a hover state from one token",
      },
      {
        type: "code",
        lang: "css",
        code: `.overlay {
  /* 40% of the accent, 60% transparent: the same as the accent at 0.4 opacity */
  background: color-mix(in srgb, var(--accent) 40%, transparent);
}`,
        caption: "Mixing with transparent fades a token without a separate rgba value",
      },
      {
        type: "note",
        text: "A mixed colour is still a colour you have to check. Tints for backgrounds are safe, but mixing text towards its background can drop contrast below 4.5:1 without any warning.",
      },
    ],
    tags: ["CSS", "colour", "design tokens"],
    source: { label: "MDN: color-mix()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix" },
  }

export default _css_color_mix
