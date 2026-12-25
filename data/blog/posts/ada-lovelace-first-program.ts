import type { BlogPost } from "../index"

const _ada_lovelace_first_program: BlogPost = {
    slug: "ada-lovelace-first-program",
    title: "Ada Lovelace, Note G and the First Published Program",
    date: "2026-12-24",
    type: "article",
    cover_image: "/images/blog/covers/ada-lovelace-first-program.webp",
    cover_credit: "Photo: Peter Barrett Bryan, Unsplash Licence, via Unsplash",
    cover_alt: "Close-up of brass clockwork gears with engraved scrollwork and red jewel bearings",
    description:
      "In 1843 Ada Lovelace published a step-by-step plan for a machine that was never built to calculate Bernoulli numbers. What Note G actually contains, the bug found in it and why her bigger idea still matters.",
    tags: ["Python", "Research", "Learning", "Software Engineering"],
    published: true,
    content: [
      {
        type: "p",
        text: "Every programming course mentions Ada Lovelace in its first lecture, usually in one sentence: the first computer programmer. That sentence is both too much and too little. Too much, because the history is more complicated and historians still argue about it. Too little, because the most interesting thing she wrote was not the program at all. Over the holidays I finally read her notes properly and reproduced Note G in Python. This is what I found.",
      },
      {
        type: "h2",
        text: "The machine that did not exist",
      },
      {
        type: "p",
        text: "Charles Babbage designed the [Analytical Engine](https://www.computerhistory.org/babbage/) in the 1830s. It was never completed, though a [trial model of part of it](https://collection.sciencemuseumgroup.org.uk/objects/co62245/babbages-analytical-engine-1834-1871-trial-model-analytical-engine) survives at the Science Museum. On paper, though, it had the parts we still recognise in every computer: a store that held numbers (memory), a mill that operated on them (the processor), input and output and control by punched cards borrowed from the Jacquard loom. Crucially, it could make decisions and repeat operations, which is what separates a computer from a calculator.",
      },
      {
        type: "table",
        headers: ["Analytical Engine", "Modern equivalent"],
        rows: [
          ["Store", "Memory holding variables"],
          ["Mill", "Arithmetic unit of the processor"],
          ["Operation cards", "Instructions"],
          ["Variable cards", "Addresses of operands"],
          ["Conditional and repeated card sequences", "Branches and loops"],
        ],
        caption: "Babbage's design mapped onto today's vocabulary.",
      },
      {
        type: "h2",
        text: "A translation that became something else",
      },
      {
        type: "p",
        text: "[Ada Lovelace](https://www.computerhistory.org/babbage/adalovelace/), born in 1815 and the daughter of Lord Byron and Anne Isabella Milbanke, met Babbage in June 1833 when she was 17. Mathematics was a serious part of her education, with tutors who included Mary Somerville and later Augustus De Morgan. In 1842 the Italian engineer Luigi Menabrea published an article in French describing the Analytical Engine. Lovelace [translated it into English](https://www.fourmilab.ch/babbage/sketch.html) and added seven notes, labelled A to G. Published in August 1843 in Taylor's Scientific Memoirs, the notes ended up about three times longer than the article itself.",
      },
      {
        type: "h2",
        text: "What Note G actually is",
      },
      {
        type: "p",
        text: "Note G sets out, in a large table, every operation the engine would perform to calculate a Bernoulli number. [Bernoulli numbers](https://mathworld.wolfram.com/BernoulliNumber.html) are a sequence of fractions that turn up in number theory and in formulas for sums of powers. They were a good showcase because each one depends on the ones before it, so calculating them needs loops and stored intermediate results rather than a single formula.",
      },
      {
        type: "p",
        text: "Each row of her table names the operation (add, subtract, multiply or divide), which variables in the store it reads, where it writes the result and how the variables change. Read it today and it looks like assembly language written out by hand: registers, operations and a trace of the state after each step. The target was the number she called B7, which is B8 in the indexing used now. Its value is minus one thirtieth.",
      },
      {
        type: "h2",
        text: "The same calculation in Python",
      },
      {
        type: "p",
        text: "Her method followed the engine's constraints. A modern version can use a simpler recurrence and Python's exact fractions, so there are no rounding errors to hide mistakes.",
      },
      {
        type: "code",
        lang: "python",
        text: `from fractions import Fraction
from math import comb

def bernoulli(n: int) -> list[Fraction]:
    """bernoulli numbers B0 to Bn from the classic recurrence, with B1 = -1/2."""
    b = [Fraction(0)] * (n + 1)
    b[0] = Fraction(1)
    for m in range(1, n + 1):
        b[m] = -sum(comb(m + 1, k) * b[k] for k in range(m)) / (m + 1)
    return b

for i, value in enumerate(bernoulli(8)):
    print(f"B{i} = {value}")

# B0 = 1, B1 = -1/2, B2 = 1/6, B3 = 0, B4 = -1/30,
# B5 = 0, B6 = 1/42, B7 = 0, B8 = -1/30`,
      },
      {
        type: "p",
        text: "Ten lines with a loop, a list as the store and a running sum. The structure is recognisably the same idea as Note G: compute each new value from the stored earlier ones.",
      },
      {
        type: "h2",
        text: "The first published bug",
      },
      {
        type: "p",
        text: "People who have since [run Note G step by step](https://en.wikipedia.org/wiki/Note_G) found an error in operation 4. Two variables are the wrong way round in a division, so the engine as written would produce the wrong value rather than minus one thirtieth. It is most likely a transcription slip in a huge hand-written table that was then typeset by people who did not know what it meant. I find this oddly reassuring. The first published program also has the first published bug and it is the most common kind: operands in the wrong order.",
      },
      {
        type: "callout",
        tone: "note",
        text: "Whether Lovelace or Babbage deserves credit for the program is still debated. Babbage had written unpublished examples of engine calculations earlier. What is not disputed is that Lovelace published the first detailed, worked example of a general-purpose machine running a non-trivial algorithm, explained for readers who had never seen such a machine.",
      },
      {
        type: "h2",
        text: "The bigger idea",
      },
      {
        type: "p",
        text: "The part of the notes that has aged best is not the table. Lovelace saw that the engine manipulated symbols according to rules and that numbers were just one kind of symbol. She wrote that it 'might act upon other things besides number' and that if the relationships of musical sound could be expressed in that way, the engine 'might compose elaborate and scientific pieces of music of any degree of complexity or extent'.",
      },
      {
        type: "quote",
        text: "The Analytical Engine weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves.",
        source: "Ada Lovelace, Note A, 1843",
      },
      {
        type: "p",
        text: "That is the leap from calculator to computer: text, sound, images and control are all symbols that a general machine can process. Every program that edits a photo, plays music or renders this page depends on that idea. She also warned against overclaiming, writing that the engine could only do what we know how to order it to perform. Debates about what machines can originate still return to that line.",
      },
      {
        type: "h2",
        text: "Why I think it is worth reading",
      },
      {
        type: "ul",
        items: [
          "It shows that programming is a way of thinking before it is a technology. The ideas of a store, operations, loops and tracing state came before any working hardware.",
          "It shows the value of explaining. The notes mattered because they made the machine understandable to people who had never seen one, which is still the job of good documentation.",
          "It is honest about limits, both the machine's and our own. The bug is a reminder to test even the clearest plan.",
        ],
      },
      {
        type: "p",
        text: "Her name lives on in the [Ada programming language](https://www.adaic.org), developed for the US Department of Defense with a military standard number, MIL-STD-1815, chosen to match her birth year. Ada Lovelace Day, on the second Tuesday of October, celebrates women in science, technology, engineering and maths. Reading the notes themselves is the better tribute: they are long, careful and surprisingly modern.",
      },
      {
        type: "h2",
        text: "Further reading",
      },
      {
        type: "ol-links",
        items: [
          { text: "Menabrea's Sketch of the Analytical Engine with Lovelace's notes, full text", url: "https://www.fourmilab.ch/babbage/sketch.html" },
          { text: "Wikipedia: Note G, including the table and the bug in operation 4", url: "https://en.wikipedia.org/wiki/Note_G" },
          { text: "Computer History Museum: Ada Lovelace", url: "https://www.computerhistory.org/babbage/adalovelace/" },
          { text: "Computer History Museum: the Babbage engines", url: "https://www.computerhistory.org/babbage/" },
          { text: "Science Museum Group: Babbage's Analytical Engine trial model", url: "https://collection.sciencemuseumgroup.org.uk/objects/co62245/babbages-analytical-engine-1834-1871-trial-model-analytical-engine" },
          { text: "Clay Mathematics Institute: Ada Lovelace's mathematical papers", url: "https://www.claymath.org/news/ada-lovelace/" },
          { text: "Wolfram MathWorld: Bernoulli number", url: "https://mathworld.wolfram.com/BernoulliNumber.html" },
          { text: "OEIS A027641: numerators of the Bernoulli numbers", url: "https://oeis.org/A027641" },
        ],
      },
      {
        type: "h2",
        text: "Watch or listen",
      },
      {
        type: "video",
        youtubeId: "_JVwyW4zxQ4",
        title: "Tibees: The first computer program, reading Lovelace's notes",
      },
      {
        type: "p",
        text: "Listen to [In Our Time: Ada Lovelace](https://www.bbc.co.uk/programmes/b0092j0x) on BBC Radio 4.",
      },
    ],
  }

export default _ada_lovelace_first_program
