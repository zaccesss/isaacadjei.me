import type { BlogPost } from "../index"

const _apollo_guidance_computer: BlogPost = {
  slug: "apollo-guidance-computer",
  title: "The Apollo Guidance Computer and the 1202 Alarm",
  date: "2026-11-28",
  type: "article",
  cover_image: "/images/blog/covers/apollo-guidance-computer.webp",
  cover_credit: "Photo: Neil Armstrong, NASA, public domain, via the NASA Image Library",
  cover_alt: "An astronaut in a white spacesuit standing on the grey surface of the Moon, with the photographer reflected in the gold visor",
  description:
    "What the computer that landed Apollo 11 could actually do, why it threw alarms seconds before landing and why its priority scheduler is still the best argument I know for designing embedded software to fail gracefully.",
  tags: ["Embedded", "RTOS", "Engineering", "Learning", "Scheduling"],
  published: true,
  content: [
    {
      type: "p",
      text: "A few minutes before Apollo 11 touched down on the Moon in July 1969, the guidance computer in the lunar module started flashing a program alarm: 1202. Neil Armstrong asked Mission Control what it meant. Nobody in the cockpit knew. Within seconds a young guidance officer gave the call to carry on and the landing went ahead.",
    },
    {
      type: "p",
      text: "I first read about this while studying real-time operating systems and it changed how I think about embedded software. The computer did not crash. It ran out of capacity, dropped the work that did not matter and kept flying the spacecraft. That behaviour was designed in, years before the landing.",
    },
    {
      type: "h2",
      text: "What the machine was",
    },
    {
      type: "p",
      text: "The [Apollo Guidance Computer](https://www.ibiblio.org/apollo/) was designed at the MIT Instrumentation Laboratory, now [Draper](https://www.draper.com). One flew in the command module and one in the lunar module. By today's standards it was tiny. By the standards of the 1960s it was remarkable, partly because it was one of the first computers built from integrated circuits.",
    },
    {
      type: "table",
      headers: ["Property", "Apollo Guidance Computer (Block II)"],
      rows: [
        ["Word length", "16 bits: 15 data bits and 1 parity bit"],
        ["Clock", "2.048 MHz, divided into a four-phase 1.024 MHz internal clock"],
        ["Erasable memory (RAM)", "2,048 words of magnetic core"],
        ["Fixed memory (ROM)", "36,864 words of core rope"],
        ["Logic", "About 2,800 integrated circuits, mostly dual three-input NOR gates"],
        ["Mass", "About 32 kg"],
        ["Interface", "The DSKY: a numeric keypad and display driven by Verb and Noun codes"],
      ],
      caption: "Figures from the Block II computer used on the crewed missions",
    },
    {
      type: "p",
      text: "Two details stand out to me as an electronics student. First, the logic was built almost entirely from one kind of gate. Every NOR gate is a universal gate, so the designers could build every circuit they needed from a single part, which simplified testing and supply. Second, the program memory was [core rope](https://www.righto.com/2019/07/software-woven-into-wire-core-rope-and.html): wires threaded through or around tiny magnetic cores, where a wire passing through a core stores a 1 and a wire passing around it stores a 0. The software was literally woven into hardware by hand. Changing it meant building a new rope.",
    },
    {
      type: "h2",
      text: "How the software was organised",
    },
    {
      type: "p",
      text: "The flight software team, with [Margaret Hamilton](https://news.mit.edu/2016/scene-at-mit-margaret-hamilton-apollo-code-0817) leading software engineering for the onboard flight software, built a small real-time operating system with two main parts. The Executive ran jobs using cooperative multitasking with priorities. The Waitlist ran short tasks at set times from timer interrupts. Every job that wanted to run needed a block of erasable memory to hold its state. There were only a handful of these blocks, called core sets, plus a few larger work areas called VAC areas.",
    },
    {
      type: "diagram",
      code: `flowchart TD
    T[Timer interrupt] --> W[Waitlist: short timed tasks]
    W --> E[Executive]
    E -->|highest priority job with a free core set| J1[Guidance and navigation]
    E --> J2[Engine and attitude control]
    E --> J3[Display jobs for the crew]
    E -->|no core set free| A[Alarm 1202, restart, shed low priority work]`,
      caption: "A simplified view of the AGC Executive",
    },
    {
      type: "h2",
      text: "What caused the 1202",
    },
    {
      type: "p",
      text: "During the descent the computer was already busy. In normal conditions it ran at about 85 percent load. The rendezvous radar, which would be needed later to find the command module, had been left powered on during the descent. Because of a mismatch in how the radar's electronics and the computer were powered and synchronised, the radar interface fired a steady stream of spurious requests at the computer, each one stealing a memory cycle. About 6,400 of these a second added the equivalent of roughly 13 percent load.",
    },
    {
      type: "p",
      text: "Then Buzz Aldrin entered a command to display the difference between the radar altitude and the computer's estimate. That display job added about another 10 percent. The total went over 100 percent. Jobs began to queue up faster than they finished, the Executive ran out of core sets and raised alarm 1202. A related alarm, 1201, meant it had run out of VAC areas.",
    },
    {
      type: "h2",
      text: "Why it did not crash",
    },
    {
      type: "p",
      text: "When the Executive ran out of resources it did not hang or carry on with corrupted state. It performed a software restart, cleared out the queued jobs and restarted only the important ones from saved checkpoints. Low priority work such as the extra display job was dropped. Guidance, navigation and engine control carried on. To the crew it looked like an alarm light and a short pause. To the spacecraft it was a controlled shedding of load.",
    },
    {
      type: "p",
      text: "On the ground, guidance officer Steve Bales and his support team, including Jack Garman, had studied the [alarm codes](https://apollojournals.org/alsj/a11/a11.1201-pa.html) in simulations. They knew that occasional 1202 alarms meant the computer was protecting its important work. As long as they did not come continuously, it was safe to land. They gave the go calls and Armstrong landed.",
    },
    {
      type: "h2",
      text: "Lessons I take into my own embedded work",
    },
    {
      type: "ol",
      items: [
        "Assume you will run out of something. CPU time, RAM, queue slots and stack space are all finite on a microcontroller. Decide in advance what happens when they run out.",
        "Prioritise explicitly. In [FreeRTOS](https://www.freertos.org) that means giving tasks real priorities based on what must never miss a deadline, not leaving everything at the default.",
        "Prefer a clean restart to undefined behaviour. A watchdog that resets a stuck system into a known state is better than a system that limps on with corrupted data.",
        "Keep state you need after a restart somewhere safe. The AGC restarted jobs from checkpoints. On a microcontroller that might mean a small structure in memory that survives a soft reset.",
        "Interfaces are where surprises live. The radar problem came from a mismatch between two systems that each worked on their own.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "The AGC source code for Apollo 11 has been transcribed from printouts and is [on GitHub](https://github.com/chrislgarry/Apollo-11). Reading the comments is worthwhile: it is careful engineering with a sense of humour.",
    },
    {
      type: "h2",
      text: "Why it still matters",
    },
    {
      type: "p",
      text: "Modern flight controllers, car ECUs and the drone autopilots I have worked with in simulation all face the same question the AGC answered in the 1960s: what should the system do when it cannot do everything? The answer it gave, keep the vital work running and drop the rest, is still the right one. It is also a good example of software engineering being treated as engineering, at a time when that idea was new.",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "Apollo Lunar Surface Journal: the 1201 and 1202 program alarms", url: "https://apollojournals.org/alsj/a11/a11.1201-pa.html" },
        { text: "Virtual AGC: documentation, schematics and an emulator for the Apollo Guidance Computer", url: "https://www.ibiblio.org/apollo/" },
        { text: "Ken Shirriff: software woven into wire, core rope and the Apollo Guidance Computer", url: "https://www.righto.com/2019/07/software-woven-into-wire-core-rope-and.html" },
        { text: "MIT News: Margaret Hamilton and the Apollo code", url: "https://news.mit.edu/2016/scene-at-mit-margaret-hamilton-apollo-code-0817" },
        { text: "The original Apollo 11 guidance computer source code on GitHub", url: "https://github.com/chrislgarry/Apollo-11" },
      ],
    },
    {
      type: "h2",
      text: "Watch or listen",
    },
    {
      type: "video",
      youtubeId: "Jltx6GrNlV0",
      title: "Hack the Moon (Draper): the 1202 alarm",
    },
    {
      type: "video",
      youtubeId: "4Qx_XqnJtJw",
      title: "Vintage Computer Federation: restoring and running an Apollo Guidance Computer, with CuriousMarc and Ken Shirriff",
    },
    {
      type: "spotify",
      episodeId: "09PMdMBFYgYzuT5FwII2qX",
      title: "13 Minutes to the Moon: Kids in control, the 1202 alarm",
    },
  ],
}

export default _apollo_guidance_computer
