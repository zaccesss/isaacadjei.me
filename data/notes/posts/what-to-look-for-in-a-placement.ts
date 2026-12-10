import type { NotePost } from "../index"

const post: NotePost = {
  slug: "what-to-look-for-in-a-placement",
  title: "What to look for in a placement",
  date: "2026-11-06",
  description:
    "A placement is a year of your degree, so it is worth knowing what matters before the adverts open. These are the things worth weighing when you decide where to apply, ranked honestly.",
  tags: ["Placements", "Careers", "University"],
  published: true,
  content: [
    {
      type: "p",
      text: "A placement is a year of your degree, so it is worth deciding what you want from one before the adverts open. An engineering course that spans electronics and computer science makes that harder, because the roles range from embedded firmware and hardware teams to software engineering and you could apply almost anywhere. Writing down what actually matters stops you spraying applications at every advert. This is the list I would give anyone, in roughly the order I weigh it.",
    },
    { type: "h2", text: "Real work on a real product" },
    {
      type: "p",
      text: "The first question to ask is what a placement student actually does. The best years end with something shipped: code that runs in a product, a board that gets built, a test rig someone keeps using after you leave. Some schemes rotate students through shadowing and training for most of the year. That has value, but a year is long enough to own a piece of real work.",
    },
    {
      type: "p",
      text: "Good signs in an advert are specific: it names the team, the product area and the tools. Vague adverts are not always bad, but they are the ones to ask about at interview.",
    },
    { type: "h2", text: "Hardware and software together" },
    {
      type: "p",
      text: "Some of the most interesting work happens where the two meet: firmware talking to a sensor, a backend making sense of data from a device, a dashboard showing what a machine is doing. That is exactly what my own projects PHAEMOS and MELOPHOS are about. A team where you can touch both sides, even if your main role is one of them, is worth a lot. Embedded and hardware companies deserve as much attention as the big software names for that reason.",
    },
    { type: "h2", text: "A mentor who has time" },
    {
      type: "p",
      text: "A year goes far better with someone who reviews your work honestly and explains why. Look for any sign of how placement students are supported: a named mentor, regular reviews, previous students who stayed on or came back as graduates. Reviews on sites like [Higherin](https://higherin.com/) (formerly RateMyPlacement) help here, as long as you read the recent ones rather than the average score.",
    },
    {
      type: "p",
      text: "Being a student judge for the targetjobs awards showed me how differently employers describe their schemes. The strongest submissions talked about what students built and how they were supported, not just how many events they attended.",
    },
    { type: "h2", text: "Engineering culture" },
    {
      type: "p",
      text: "How a team works matters: code review, testing, documentation and whether people are encouraged to ask questions. If you run your own projects with issues, pull requests and changelogs, you will notice quickly when that culture is missing. A place that values clear documentation and careful review is a place you will learn the most.",
    },
    { type: "h2", text: "Accessibility in practice" },
    {
      type: "p",
      text: "If you need adjustments, notice how a company talks about accessibility before you ever have to ask. Screen setup, assistive tools and a manager who does not treat a reasonable adjustment as a nuisance all make a real difference over a year.",
    },
    { type: "h2", text: "Location, pay and the practical bits" },
    {
      type: "p",
      text: "These are lower on the list but not unimportant. A placement has to be affordable to live on and the commute or relocation has to be realistic. A slightly lower salary at a team that ticks the boxes above is often a better year than the highest number.",
    },
    { type: "h2", text: "What not to weigh too heavily" },
    {
      type: "ul",
      items: [
        "Brand name on its own. A famous company with an unclear role loses to a smaller one with a clear one.",
        "Perks. Free lunch is nice. It is not a reason to spend a year somewhere.",
        "How competitive a scheme is. Hard to get into does not mean good for you.",
        "What everyone else is applying for. Your coursemates' list is not your list.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Writing the list down is the useful part. It makes it much easier to decide quickly when a new advert appears and it keeps cover letters honest, because you can say exactly why a role fits.",
    },
    {
      type: "p",
      text: "Once the applications start, [keeping track of them](/notes/how-to-track-placement-applications) matters as much as choosing well.",
    },
  ],
}

export default post
