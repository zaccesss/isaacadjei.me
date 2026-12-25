import type { NewsletterIssueFile } from "../index"

const issue: NewsletterIssueFile = {
  kind: "midweek",
  number: 16,
  id: "midweek-16-new-years-resolutions-research",
  slug: "what-the-research-says-about-new-years-resolutions",
  title: "What the research says about New Year's resolutions",
  subtitle: "A year-long study of more than a thousand people found that how you phrase a resolution changes whether you keep it.",
  tags: ["Psychology", "Habits", "Research"],
  date: "2026-12-23",
  published: true,
  intro: [
    { type: "p", text: "With the new year a week away, many of us are about to make resolutions. Most people assume they fail quickly. One of the largest studies of resolutions suggests the picture is more hopeful, as long as you phrase them well." },
    { type: "h2", text: "The study" },
    { type: "p", text: "Researchers at Stockholm University and Linköping University followed 1,066 members of the public through a year of resolutions. They randomly placed them into three groups that got different amounts of support. A year later 55 per cent of those who answered considered themselves successful in keeping their resolution." },
    { type: "p", text: "The biggest difference came from how the goal was framed. People with an approach goal, starting something new such as going for a walk every day, were more successful than people with an avoidance goal such as stopping sitting so much: 58.9 per cent against 47.1 per cent." },
    { type: "h2", text: "Why I find it interesting" },
    { type: "p", text: "It is a small change with a measurable effect. Telling yourself what to do gives you something to act on every day, while a rule about what not to do only gives you something to fail at. So if you make a resolution this year, try writing it as something you will start rather than something you will stop." },
    { type: "h2", text: "Further reading" },
    {
      type: "ul",
      items: [
        "[A large-scale experiment on New Year's resolutions](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0234097) in PLOS ONE",
        "[How to succeed in keeping your New Year's resolution](https://www.su.se/english/news/articles/2022-02-07-how-to-succeed-in-keeping-your-new-years-resolution) from Stockholm University",
      ],
    },
  ],
}

export default issue
