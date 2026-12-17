import type { NewsletterIssueFile } from "../index"

const issue: NewsletterIssueFile = {
  kind: "outside",
  number: 16,
  id: "outside-16-marconi-transatlantic-radio",
  slug: "the-first-radio-signal-across-the-atlantic",
  title: "The first radio signal across the Atlantic",
  subtitle: "125 years ago this month, on 12 December 1901, Marconi heard a signal sent from Cornwall at Signal Hill in Newfoundland.",
  tags: ["Radio", "History", "Engineering"],
  date: "2026-12-16",
  published: true,
  intro: [
    { type: "p", text: "On 12 December 1901, at Signal Hill in St John's, Newfoundland, Guglielmo Marconi and his assistant George Kemp heard the faint clicks of Morse code for the letter S. It had been sent without wires from Poldhu in Cornwall, on the other side of the Atlantic." },
    { type: "image", src: "/images/newsletter/marconi-signal-hill.jpg", alt: "Guglielmo Marconi and his assistants standing outside the stone Cabot Tower on Signal Hill in 1901", caption: "Marconi and his assistants at Cabot Tower, St John's, in 1901. Photo: James Vey, public domain, via Wikimedia Commons" },
    { type: "h2", text: "Two ends of one experiment" },
    { type: "p", text: "At Poldhu, John Ambrose Fleming designed the heavy transmitting equipment while Marconi devised the aerial circuits. The station sent the letter S over and over. In Newfoundland, Marconi listened with a telephone receiver connected to a wire antenna held up by a kite." },
    { type: "p", text: "The experiment showed that radio signals could travel far beyond the horizon. That gave radio a new global reach for communication in the twentieth century. Both ends of the link are now marked by IEEE Milestone plaques." },
    { type: "h2", text: "Why I find it interesting" },
    { type: "p", text: "Next term I study communications systems. This is where long-distance radio starts: one letter, repeated over and over, picked out of the noise by a person with a headset and a kite. It is a reminder that a first result does not have to be clean to change everything." },
    { type: "h2", text: "Further reading" },
    {
      type: "ul",
      items: [
        "[Reception of Transatlantic Radio Signals, 1901](https://ethw.org/Milestones:Reception_of_Transatlantic_Radio_Signals,_1901) from the IEEE Engineering and Technology History Wiki",
        "[Transmission of Transatlantic Radio Signals, 1901](https://ethw.org/Milestones:Transmission_of_Transatlantic_Radio_Signals,_1901) from the IEEE Engineering and Technology History Wiki",
      ],
    },
  ],
}

export default issue
