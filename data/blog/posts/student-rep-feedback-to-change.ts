import type { BlogPost } from "../index"

const _student_rep_feedback_to_change: BlogPost = {
  slug: "student-rep-feedback-to-change",
  title: "Student Rep: Turning Feedback into Real Change",
  date: "2026-12-07",
  type: "journal",
  cover_image: "/images/blog/covers/student-rep-feedback-to-change.webp",
  cover_credit: "Photo: Changbok Ko, Unsplash Licence, via Unsplash",
  cover_alt: "An empty lecture theatre with rows of wooden desks and blue seats under strip lights, with a black office chair at the front",
  description:
    "What I have learned as a student representative: how to gather feedback fairly, turn a pile of comments into issues staff can act on and close the loop so the cohort can see what changed.",
  tags: ["Aston", "University", "Communication", "Career", "Personal"],
  published: true,
  content: [
    {
      type: "p",
      text: "I have been a [student representative](https://www.astonsu.com/voice/representation/) for my programme at [Aston](https://www.aston.ac.uk) since September 2025, sharing the role with a co-rep. The pitch for the job is simple: collect what the cohort thinks about their course and take it to the staff who can change things. The reality is more interesting. Feedback arrives as a mix of complaints, praise, rumours and one-off personal problems. Turning that into something a committee can act on is a skill. So is showing the cohort afterwards that speaking up was worth it.",
    },
    {
      type: "p",
      text: "These are my notes so far. Some of it comes from the [Students' Union](https://www.astonsu.com/) training. Most of it comes from getting things slightly wrong first.",
    },
    {
      type: "h2",
      text: "How the system fits together",
    },
    {
      type: "p",
      text: "Reps raise cohort feedback formally at a Staff Student Committee, a meeting between staff from the programme and the student reps, held at least once a term. Issues that cannot be solved there can go up to school or university committees. The Students' Union runs the rep system, trains reps and holds its own meetings where reps can put questions to senior staff.",
    },
    {
      type: "diagram",
      code: `flowchart LR
    C[Cohort feedback] --> R[Reps group and evidence it]
    R --> S[Staff Student Committee]
    S -->|action agreed| A[Action log with owner and date]
    S -->|needs a wider decision| U[School or university committee]
    A --> L[Report back to the cohort]
    U --> L`,
      caption: "From a comment in a group chat to an action with an owner",
    },
    {
      type: "h2",
      text: "Gathering feedback fairly",
    },
    {
      type: "p",
      text: "My first instinct was to post a question in the cohort group chat and see what came back. That reaches the people who are already loud. It misses students who commute, who work alongside their studies or who would rather not say something critical with their name attached. Now I use several routes at once.",
    },
    {
      type: "ul",
      items: [
        "An anonymous form restricted to university accounts with names not recorded, so people can be honest without being identified.",
        "Quick polls in the cohort's own channel for simple questions.",
        "Conversations before and after labs, which is where the most specific feedback comes from.",
        "Asking about what is working well, not only what is wrong. Good practice is worth reporting so it is kept.",
      ],
    },
    {
      type: "p",
      text: "Every form gets a closing date and the same questions are asked of everyone, so I can compare responses rather than collect anecdotes.",
    },
    {
      type: "h2",
      text: "From a pile of comments to an issue",
    },
    {
      type: "p",
      text: "Raw feedback is not something you can put in front of a committee. The step that made the biggest difference for me was treating it a bit like debugging: group the reports, count them and work out the underlying cause before proposing a fix.",
    },
    {
      type: "ol",
      items: [
        "Group comments by area: teaching, assessment, feedback on work, resources, labs, timetable, facilities and communication.",
        "Put numbers on it. Saying that a number of the responses mentioned something is far stronger than saying some people feel something.",
        "Check whether it is a pattern or a single case. One student's problem with a mark is not a rep issue. It is something to refer to the right service straight away.",
        "Pick the top few issues and suggest a realistic solution for each. Staff respond much better to a proposal than to a complaint.",
        "Report what is going well too.",
      ],
    },
    {
      type: "table",
      headers: ["Weak version", "Stronger version"],
      rows: [
        ["People are unhappy with lab feedback", "Several respondents said lab feedback arrives after the next lab, so they cannot use it. Could marked sheets be returned within a week?"],
        ["The module page is confusing", "Respondents could not find the coursework brief. Could all assessment material sit in one clearly named folder?"],
        ["Lectures are good", "Respondents singled out worked examples in lectures as helpful. Could this continue in the next module?"],
      ],
      caption: "Made-up examples showing the shape of a good issue",
    },
    {
      type: "callout",
      tone: "tip",
      text: "Write each issue so that someone who was not in the room can understand it: what the problem is, how many people raised it, the effect on students and a suggested fix. If it does not survive being read cold, it is not ready.",
    },
    {
      type: "h2",
      text: "In the meeting",
    },
    {
      type: "p",
      text: "Preparation is most of the work. Before a meeting I read the agenda, the last minutes and the open actions, agree with my co-rep who will present what and think about the questions staff are likely to ask. In the room the goal is a clear outcome for each issue: an action with an owner and a date. Failing that, a clear explanation of why it cannot change.",
    },
    {
      type: "p",
      text: "Tone matters. Staff are almost always trying to help and many issues have causes that students cannot see, such as room bookings or university policy. Presenting feedback as a shared problem to solve gets much further than presenting it as a list of grievances.",
    },
    {
      type: "h2",
      text: "Closing the loop",
    },
    {
      type: "p",
      text: "The part of the role that is easiest to skip is telling the cohort what happened. If students give feedback and hear nothing back, they stop giving it. After each meeting I post a short summary in plain language: what was raised, what was agreed and what is still open. Open actions carry over to the next meeting and stay on the list until they are done or clearly closed.",
    },
    {
      type: "p",
      text: "I keep the action log in a simple table with a status for each item: red, amber or green. The status is always written as a word as well as shown as a colour, so it reads clearly for everyone, including people who cannot easily tell those colours apart.",
    },
    {
      type: "h2",
      text: "What came of it so far",
    },
    {
      type: "p",
      text: "Writing this down helped, because the term had more to show for it than I expected. An anonymous check-in gave the cohort a way to speak without being named. I took the results to the Town Hall with senior staff and to the Staff Student Committee, then reported back to the cohort the same evening.",
    },
    {
      type: "p",
      text: "Not everything has changed. Some of it will take longer than a term, but some of it already has:",
    },
    {
      type: "ul",
      items: [
        "Wellbeing support is now signposted to the whole cohort, after students said they did not know where to go.",
        "Students can book one-to-one feedback on a piece of coursework once marks are out.",
        "Staff have committed to a more consistent layout for module pages, so material is easier to find.",
        "Concerns about the timetable are now with the Students' Union and the university's timetabling team, which is the right place for them.",
      ],
    },
    {
      type: "p",
      text: "The Students' Union named me October Rep of the Month. I also took on the School Representative role, which carries the same themes from course reps across the College of Engineering and Physical Sciences to School leadership.",
    },
    {
      type: "h2",
      text: "What I would tell a new rep",
    },
    {
      type: "ul",
      items: [
        "You represent the cohort, not individuals. Know where to refer personal cases and do it kindly and quickly.",
        "Protect anonymity. Never pass on who said what.",
        "Bring evidence and a suggestion, not just a complaint.",
        "Report the good as well as the bad.",
        "Always report back. Closing the loop is what keeps people talking to you.",
      ],
    },
    {
      type: "p",
      text: "The skills overlap more with engineering than I expected. Gathering data without bias, separating a pattern from a one-off, writing a problem down clearly and following an action until it is closed are things I do in projects every week. Doing them with people instead of code has been a good test of whether I really understand them.",
    },
    {
      type: "h2",
      text: "Further reading",
    },
    {
      type: "ol-links",
      items: [
        { text: "Aston Students' Union", url: "https://www.astonsu.com/" },
        { text: "Aston Students' Union: student representation", url: "https://www.astonsu.com/voice/representation/" },
        { text: "QAA: the UK Quality Code for Higher Education, including student engagement", url: "https://www.qaa.ac.uk/the-quality-code" },
        { text: "The National Student Survey", url: "https://www.thestudentsurvey.com/" },
        { text: "Office for Students: National Student Survey data", url: "https://www.officeforstudents.org.uk/data-and-analysis/national-student-survey-data/" },
      ],
    },
  ],
}

export default _student_rep_feedback_to_change
