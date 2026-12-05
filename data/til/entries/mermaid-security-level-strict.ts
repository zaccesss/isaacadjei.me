import type { TILEntry } from "../index"

const _mermaid_security_level_strict: TILEntry = {
    id: "mermaid-security-level-strict",
    title: "Mermaid's default securityLevel encodes HTML in labels and turns click events off",
    date: "2026-12-04",
    category: "Web",
    published: true,
    body: "Mermaid's [`securityLevel`](https://mermaid.js.org/config/usage.html) defaults to `strict`, which encodes any HTML tags in diagram text and disables click handlers. `antiscript` allows HTML but strips script elements, `loose` allows both HTML and clicks. `sandbox` renders inside a sandboxed iframe so no script runs in the page. When diagram text can come from anyone else, leaving it on `strict` is the safe choice. Vitafolio draws the Mermaid blocks in its docs and changelog pages with `strict` set explicitly.",
    detail: [
      {
        type: "code",
        lang: "ts",
        code: `import mermaid from "mermaid"

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",   // the default, stated so nobody loosens it by accident
  theme: "neutral",
})`,
        caption: "Set it explicitly so a later change shows up in review",
      },
      {
        type: "note",
        text: "Interactive diagrams with `click` callbacks need `loose`. If that is the only reason to loosen it, a list of links under the diagram is often the more accessible option anyway.",
      },
    ],
    tags: ["Mermaid", "security", "diagrams"],
    source: { label: "Mermaid docs: usage and securityLevel", url: "https://mermaid.js.org/config/usage.html" },
    project: { name: "Vitafolio", url: "https://vitafolio.isaacadjei.me", slug: "vitafolio" },
  }

export default _mermaid_security_level_strict
