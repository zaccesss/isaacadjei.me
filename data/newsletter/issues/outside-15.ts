import type { NewsletterIssueFile } from "../index"

const issue: NewsletterIssueFile = {
  kind: "outside",
  number: 15,
  id: "outside-15-chicago-pile-1-chain-reaction",
  slug: "chicago-pile-1-and-the-first-chain-reaction",
  title: "Chicago Pile-1 and the first chain reaction",
  subtitle: "This week marks the anniversary of the first controlled, self-sustaining nuclear chain reaction, on 2 December 1942.",
  tags: ["Physics", "History", "Engineering"],
  date: "2026-12-02",
  published: true,
  intro: [
    { type: "p", text: "On 2 December 1942, under the stands of a sports field at the University of Chicago, a team led by Enrico Fermi achieved the first controlled, self-sustaining nuclear chain reaction. Their reactor was called Chicago Pile-1." },
    { type: "image", src: "/images/newsletter/chicago-pile-1.jpg", alt: "A drawing of Chicago Pile-1: a large block of stacked graphite layers inside a timber frame, with a ladder and a balcony on the left", caption: "Chicago Pile-1, drawn by Melvin A. Miller of Argonne National Laboratory. Public domain, via Wikimedia Commons" },
    { type: "h2", text: "A reactor in a squash court" },
    { type: "p", text: "The pile was built in an abandoned squash court under the west stands of the old Stagg Field. It was made of 40,000 graphite blocks enclosing 19,000 pieces of uranium metal and uranium oxide fuel, laid in layers inside a 24-foot-square frame of timbers. Working in twelve-hour shifts in an unheated room, the team cut and moved the graphite blocks in careful patterns to find the best arrangement." },
    { type: "p", text: "Fermi controlled the reaction with cadmium rods, which absorb neutrons. On the day, he directed a young scientist named George Weil to pull out the final cadmium control rod while a group of dignitaries watched. With that check removed, the pile sustained a chain reaction for twenty-eight minutes." },
    { type: "h2", text: "Why I find it interesting" },
    { type: "p", text: "Strip away the history and Chicago Pile-1 was a control problem. The whole experiment depended on being able to stop the reaction as surely as start it, using a simple physical mechanism: rods that soak up neutrons. Every control system I study, from a motor speed loop to a robot, comes back to the same question of how to keep something powerful inside safe limits." },
    { type: "h2", text: "Further reading" },
    {
      type: "ul",
      items: [
        "[Chicago Pile-1](https://ethw.org/Chicago_Pile-1) from the IEEE Engineering and Technology History Wiki",
        "[Chicago Pile-1](https://ahf.nuclearmuseum.org/ranger/tour-stop/chicago-pile-1/) from the Atomic Heritage Foundation",
      ],
    },
  ],
}

export default issue
