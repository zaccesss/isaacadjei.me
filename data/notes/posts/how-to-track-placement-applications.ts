import type { NotePost } from "../index"

const post: NotePost = {
  slug: "how-to-track-placement-applications",
  title: "How to track placement applications",
  date: "2026-11-13",
  description:
    "Stages, deadlines, which CV version went where and what to do next. Tracking habits that keep placement season under control and why they ended up inside Vitafolio.",
  tags: ["Placements", "Careers", "Vitafolio", "Planning"],
  published: true,
  content: [
    {
      type: "p",
      text: "Placement season is a pipeline problem. Every application moves through the same stages, each stage has its own deadline and the number in flight grows faster than you expect. [What to look for in a placement](/notes/what-to-look-for-in-a-placement) covers choosing where to apply. This note is about the less glamorous part: keeping track of it all without dropping anything.",
    },
    { type: "h2", text: "The stages" },
    {
      type: "p",
      text: "Almost every application goes through some version of the same path:",
    },
    {
      type: "ol",
      items: [
        "Spotted: you have seen the advert and it passes your criteria.",
        "Preparing: tailoring the CV and cover letter.",
        "Applied: submitted, with the date.",
        "Online tests: aptitude, coding or situational judgement tests, each with a deadline.",
        "Interview or assessment centre.",
        "Outcome: offer, rejection or no reply.",
      ],
    },
    {
      type: "p",
      text: "Writing the stages down sounds trivial, but it means every application has exactly one status at any time. A glance at the list shows how many are waiting on you and how many are waiting on the employer.",
    },
    { type: "h2", text: "What to record for each one" },
    {
      type: "ul",
      items: [
        "Company, role and a link to the advert, because adverts disappear once they close.",
        "The closing date, plus your own earlier target date.",
        "Which version of your CV and cover letter you sent.",
        "Any contact names, events or conversations that led to it.",
        "The next action and when it is due.",
      ],
    },
    {
      type: "p",
      text: "The CV version is the one people forget. When an interviewer asks about something on your CV, you want to know exactly which version they are holding. If you tailor each one slightly, the differences are real.",
    },
    { type: "h2", text: "From a spreadsheet to Vitafolio" },
    {
      type: "p",
      text: "Most people start with a spreadsheet and it works until the number of applications grows and the CV versions live somewhere else entirely. Linking a row to the exact file you sent is clumsy and the same notes get rewritten again and again.",
    },
    {
      type: "p",
      text: "That frustration is a big part of why I built [Vitafolio](https://vitafolio.isaacadjei.me). It stores every version of a CV and its application tracker links each application to the version that went with it. The [features page](https://vitafolio.isaacadjei.me/features) covers the details.",
    },
    {
      type: "callout",
      tone: "note",
      text: "You do not need a dedicated tool to do this well. A spreadsheet with the columns above will get you most of the way. The important part is that every application has a status and a next action.",
    },
    { type: "h2", text: "Deadlines before they are deadlines" },
    {
      type: "p",
      text: "Many placement schemes close early or review applications as they arrive, so the advertised closing date is a ceiling, not a target. Set your own target well before it and treat that as the real deadline. Online tests deserve the same treatment: book a time to sit each one as soon as the invitation arrives, rather than leaving the email in your inbox.",
    },
    { type: "h2", text: "A weekly look at the pipeline" },
    {
      type: "p",
      text: "Make applications part of a weekly review. Look for anything that has been sitting in one stage for too long, anything due in the coming week and whether you are applying to roles that actually match your list. Applying everywhere out of panic is a sign to slow down and write fewer, better applications.",
    },
    { type: "h2", text: "Handling rejections" },
    {
      type: "p",
      text: "Rejections are part of the process, so record them like any other outcome. When there is feedback, write it down next to the application, because patterns across several rejections are far more useful than any single one. A rejection marked with a reason is information. One you just try to forget is wasted.",
    },
    {
      type: "p",
      text: "The whole system takes a few minutes a day. In return, you never miss a test deadline, you always know what you sent and you can talk about every application with confidence when the phone rings.",
    },
  ],
}

export default post
