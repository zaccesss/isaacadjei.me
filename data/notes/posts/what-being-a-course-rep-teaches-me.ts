import type { NotePost } from "../index"

const post: NotePost = {
  slug: "what-being-a-course-rep-teaches-me",
  title: "What being a course rep teaches me",
  date: "2026-12-11",
  description:
    "Gathering feedback fairly, keeping it anonymous, turning complaints into specific issues and closing the loop with the cohort. Notes from another year as a course representative.",
  tags: ["Student Rep", "Leadership", "University"],
  published: true,
  content: [
    {
      type: "p",
      text: "I was re-elected as a course representative for Electronic Engineering and Computer Science this year. A course rep is the link between the students on a course and the staff who run it. We collect feedback, bring it to the Staff-Student Liaison Committee and make sure something comes back. On paper that sounds simple. In practice it is one of the roles that has taught me the most about communication.",
    },
    {
      type: "p",
      text: "With the term almost over, here is what I have learned so far.",
    },
    { type: "h2", text: "Feedback has to be fair to be useful" },
    {
      type: "p",
      text: "The loudest voices are not always the most representative. If I only passed on what people said to me in person, the committee would hear from my friends and the people who sit near me. So I gather feedback in ways that give everyone the same chance: a short anonymous form, a message to the whole cohort and time to respond. When I take something to a meeting, I want to be able to say how many people raised it, not just that someone did.",
    },
    { type: "h2", text: "Anonymity is a promise" },
    {
      type: "p",
      text: "Students will only be honest if they trust that what they say will not be traced back to them. I never name anyone in a meeting or in minutes and I strip details from comments that would make a person identifiable. That trust is easy to lose and very hard to rebuild, so I treat it as the most important rule of the role.",
    },
    { type: "h2", text: "Turn complaints into specific issues" },
    {
      type: "p",
      text: "Feedback often arrives as frustration: a module is confusing, a deadline is unfair, something is badly organised. Staff cannot act on frustration. They can act on a specific issue with evidence and a suggestion. Before a meeting I rewrite each point into that shape:",
    },
    {
      type: "ul",
      items: [
        "What is the issue, stated plainly and without blame?",
        "How many students raised it and how consistently?",
        "What effect is it having on learning or wellbeing?",
        "What would a reasonable fix look like?",
      ],
    },
    {
      type: "p",
      text: "It is the same skill as writing a good bug report. A clear description, how to reproduce it, the impact and a proposed fix get far more attention than a complaint that something is broken.",
    },
    { type: "h2", text: "Positive feedback matters too" },
    {
      type: "p",
      text: "It is easy for a rep to become a channel only for problems. When a lecturer does something that works really well, I pass that on as well. It is fair to the staff and it helps them know what to keep doing rather than only what to change.",
    },
    { type: "h2", text: "Close the loop" },
    {
      type: "p",
      text: "The step reps most often skip is going back to the cohort. If students raise something and hear nothing, they stop raising things. After each committee meeting I send a short summary of what was discussed, what was agreed and what is still open. Even when the answer is no, explaining why is better than silence.",
    },
    {
      type: "callout",
      tone: "note",
      text: "An action log helps. Every agreed action gets a line with who owns it and when it should be done, so it can be checked at the next meeting instead of quietly forgotten.",
    },
    { type: "h2", text: "Tone carries as much as content" },
    {
      type: "p",
      text: "Staff are far more receptive when feedback is presented as a shared problem to solve rather than an accusation. Being calm, specific and constructive has got more changes made than any amount of pressure would have. The same applies in reverse: messages to the cohort work best when they are short, clear and honest about what a rep can and cannot change.",
    },
    { type: "h2", text: "Why I keep doing it" },
    {
      type: "p",
      text: "The role takes time, alongside PAL, the society and my projects. But it has made me better at listening, at writing clearly and at working with people who have different priorities from mine. Those are exactly the skills that matter in an engineering team and I get to practise them while helping make the course better for the people on it.",
    },
  ],
}

export default post
