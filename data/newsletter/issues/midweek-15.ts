import type { NewsletterIssueFile } from "../index"

const issue: NewsletterIssueFile = {
  kind: "midweek",
  number: 15,
  id: "midweek-15-kente-ghana-woven-cloth",
  slug: "kente-the-cloth-ghana-weaves-in-strips",
  title: "Kente: the cloth Ghana weaves in strips",
  subtitle: "The history and craft behind Ghana's best-known textile, woven on narrow looms in Bonwire.",
  tags: ["Ghana", "Culture", "Design"],
  date: "2026-12-09",
  published: true,
  intro: [
    { type: "p", text: "Kente is Ghana's best-known textile: bright, geometric and instantly recognisable. It is made of hand-woven strips of silk and cotton. A weaver builds a long, narrow band of pattern on the loom, then the band is cut into lengths that are sewn side by side to make the finished cloth." },
    { type: "image", src: "/images/newsletter/kente-weaving.jpg", alt: "A man in Bonwire sits at a wooden strip loom weaving a narrow band of brightly coloured kente", caption: "A weaver at work in Bonwire. Photo: Sadads, CC BY-SA 4.0, via Wikimedia Commons" },
    { type: "h2", text: "Where it comes from" },
    { type: "p", text: "According to Asante oral tradition, kente began in Bonwire in the Ashanti Region of Ghana. One account says a man from Bonwire brought the loom to the Asante from Bono Gyaman in the 17th century. Another says weavers in Bonwire were inspired by the web of Anansi the spider, the clever trickster of Akan folklore. Bonwire became the leading centre of kente weaving for the Asantehene (the Asante king) and his court." },
    { type: "p", text: "The colourful cloths that became known as kente were an Asante innovation. Weavers dyed thread and even unravelled imported silk cloth thread by thread so they could weave it again into their own patterns. Each pattern carries its own name and meaning." },
    { type: "h2", text: "Why I find it interesting" },
    { type: "p", text: "As someone who grew up in Ghana I have always seen kente as a symbol. Looking at it as a maker, it is also clever engineering: a narrow loom keeps the tool small and portable. The design only comes together when the strips are aligned and joined. It is modular design worked out by hand centuries ago." },
    { type: "h2", text: "Further reading" },
    {
      type: "ul",
      items: [
        "[Craft stories: kente cloth](https://cabanamagazine.com/blogs/atlas-of-craftsmanship/craft-stories-kente-cloth) from Cabana Magazine",
        "[Kente cloth](https://en.wikipedia.org/wiki/Kente_cloth) on Wikipedia",
      ],
    },
  ],
}

export default issue
