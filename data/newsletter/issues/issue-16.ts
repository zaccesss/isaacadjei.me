import type { NewsletterIssueFile } from "../index"

const issue: NewsletterIssueFile = {
  number: 16,
  id: "issue-16-1202-alarm",
  slug: "the-1202-alarm-2038-and-a-guide-to-placements",
  title: "The 1202 alarm, 2038 and a guide to placements",
  subtitle: "The Apollo Guidance Computer, the year 2038 problem, lithium-ion cells, small multiples for PHAEMOS, placement years and turning feedback into change.",
  tags: ["Embedded", "Engineering", "Electronics", "Career", "University", "IoT"],
  date: "2026-12-11",
  published: true,
  intro: [
    { type: "p", text: "With term almost over, this fortnight balanced the technical with the people side of university. Three posts are about systems that run out of something, one is about a chart and two are about helping other students." },
    { type: "h2", text: "When systems run out" },
    { type: "p", text: "[The Apollo Guidance Computer and the 1202 Alarm](/blog/apollo-guidance-computer) is about the program alarm that flashed minutes before Apollo 11 landed. The computer did not crash. It ran out of capacity, dropped the work that did not matter and kept flying, which is still the best argument I know for designing embedded software to fail gracefully. [The Year 2038 Problem](/blog/year-2038-problem) explains what breaks when a signed 32-bit count of seconds since 1970 overflows at 03:14:07 UTC on 19 January 2038, why embedded systems are most at risk and how I check my own code." },
    { type: "p", text: "[How Lithium-Ion Batteries Work](/blog/how-lithium-ion-batteries-work) is the explainer I wanted when I first wired a cell to a microcontroller. It covers what moves inside the cell, why the charge curve looks the way it does, the SEI layer, thermal runaway and the rules I follow when a project runs on one." },
    { type: "h2", text: "From PHAEMOS" },
    { type: "p", text: "[Small Multiples Beat One Crowded Chart](/blog/small-multiples-charts) is why the PHAEMOS live readings stopped sharing one set of axes. Air pressure sat around 1000 hPa and squashed every other sensor flat. Each sensor now gets its own small chart with its own scale. The post includes the React code and the rules I follow when designing one." },
    { type: "h2", text: "Helping other students" },
    { type: "p", text: "[Placements, Internships and Spring Weeks](/blog/engineering-placements-internships-guide) is the guide I wish I had read earlier. It covers who each route is for, why the timeline catches people out, the assessment rounds and what each one tests, asking for adjustments, following up without pestering and keeping going when feeds fill up with other people's offers. [Student Rep: Turning Feedback into Real Change](/blog/student-rep-feedback-to-change) and the note [What being a course rep teaches me](/notes/what-being-a-course-rep-teaches-me) cover the rep role: gathering feedback fairly, keeping it anonymous, turning a pile of comments into issues staff can act on and closing the loop so the cohort sees what changed." },
    { type: "h2", text: "Small things I learned" },
    {
      type: "ul",
      items: [
        "[A unity-gain buffer](/til/unity-gain-buffer) stops a load from dragging a filter's cutoff away from where you designed it.",
        "[Kirchhoff's current law](/til/kirchhoffs-current-law): the current flowing into a node equals the current flowing out.",
        "[A relay coil needs a flyback diode](/til/flyback-diode-relay-coil) because switching it off can kill the transistor driving it.",
        "[Mermaid's strict securityLevel](/til/mermaid-security-level-strict) encodes HTML in labels and turns click events off by default.",
        "[CSS color-mix()](/til/css-color-mix) blends two colours in the browser without a second hard-coded value.",
        "[gh api](/til/gh-api-any-endpoint) can call any GitHub REST endpoint with your existing login.",
      ],
    },
  ],
}

export default issue
