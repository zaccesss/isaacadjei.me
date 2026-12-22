import type { BlogPost } from "../index"

const _millennium_bridge_wobble: BlogPost = {
    slug: "millennium-bridge-wobble",
    title: "The Millennium Bridge Wobble: When the People Became Part of the System",
    date: "2026-12-21",
    type: "article",
    cover_image: "/images/blog/covers/millennium-bridge-wobble.webp",
    cover_credit: "Photo: James Padolsey, Unsplash Licence, via Unsplash",
    cover_alt: "Low view along the deck of London's Millennium Bridge at dusk, towards the dome of St Paul's Cathedral under a pink sky",
    description:
      "London's Millennium Bridge closed two days after opening because pedestrians fell into step with its sway. What synchronous lateral excitation is, how dampers fixed it and why it matters to anyone who designs feedback loops.",
    tags: ["Engineering", "Research", "Learning", "Notes"],
    published: true,
    content: [
      {
        type: "p",
        text: "On 10 June 2000 London opened its first new bridge across the Thames in central London since Tower Bridge. The [Millennium Bridge](https://en.wikipedia.org/wiki/Millennium_Bridge,_London), a slim steel suspension footbridge between St Paul's Cathedral and [Tate Modern](https://www.tate.org.uk/visit/tate-modern), was designed by Arup, Foster + Partners and the sculptor Anthony Caro. Around 90,000 people walked across it on the first day, with up to 2,000 on the deck at once. Almost immediately it started to sway from side to side. Two days later it was closed. It did not reopen until February 2002. Nothing was structurally unsafe and nothing broke. The bridge simply moved in a way nobody had designed for, because its users had become part of the system.",
      },
      {
        type: "h2",
        text: "What people saw",
      },
      {
        type: "p",
        text: "The movement was sideways rather than up and down. It reached around 70 mm. That does not sound like much. On a narrow deck, though, it is enough for people to grab the handrails and walk with their feet apart to keep their balance. Video from the opening shows exactly that: a crowd shuffling in the same rhythm across a bridge that rocks with them.",
      },
      {
        type: "h2",
        text: "Why it happened",
      },
      {
        type: "p",
        text: "When you walk, your weight shifts slightly left and right with each step. The vertical force has a frequency of about two steps per second. The sideways force has half that, around 1 Hz, because a full left-right cycle takes two steps. Most of the time the sideways forces of a crowd cancel out, since everyone walks at their own pace with their own timing.",
      },
      {
        type: "p",
        text: "The Millennium Bridge had sideways vibration modes close to that 1 Hz walking frequency. Once the deck started to move a little, people reacted to keep their balance. They widened their stance and, without meaning to, timed their steps with the sway. That pushed the bridge in phase with its own motion, which made it sway more, which made even more people fall into step. Engineers call this synchronous lateral excitation.",
      },
      {
        type: "diagram",
        code: `flowchart LR
    A["Small random sway"] --> B["People adjust their step<br/>to keep balance"]
    B --> C["More footsteps in time<br/>with the sway"]
    C --> D["Larger sideways force<br/>in phase with motion"]
    D --> E["Bigger sway"]
    E --> B`,
        caption: "A positive feedback loop between a structure and the people on it.",
      },
      {
        type: "p",
        text: "The important detail is that this is not ordinary resonance from a fixed force. The crowd's force depends on the bridge's motion. Below a certain number of people the effect stays small. Above it the feedback wins and the sway grows quickly. Arup's crowd tests on the bridge showed exactly this kind of threshold. Later work by [Strogatz and colleagues in Nature](https://doi.org/10.1038/438043a) modelled it as crowd synchronisation, the same mathematics used for fireflies flashing together. A [2021 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8664840/) argues the instability can start even before walkers synchronise, with the coherence following the sway rather than causing it.",
      },
      {
        type: "h2",
        text: "Why it was missed",
      },
      {
        type: "p",
        text: "Design codes of the time covered vertical footfall loads well and said little about sideways loads from crowds. The phenomenon was not completely unknown: the Auckland Harbour Bridge had swayed with a lateral frequency of 0.67 Hz during a demonstration in 1975 and a few other cases existed in the literature. But it was not part of standard practice, so a design that met the rules could still behave badly. That gap is the uncomfortable lesson. Following the standard is necessary, not sufficient.",
      },
      {
        type: "h2",
        text: "How it was fixed",
      },
      {
        type: "p",
        text: "Stiffening the bridge enough to push its sideways frequencies away from walking pace would have changed its slim design completely. Instead the engineers added damping, which removes energy from the motion so it cannot build up.",
      },
      {
        type: "table",
        headers: ["Device", "Number", "What it does"],
        rows: [
          ["Viscous fluid dampers", "37 (chevron, vertical-to-ground and pier dampers)", "Act like large shock absorbers, turning movement into heat in a fluid"],
          ["Tuned mass dampers", "52", "Masses on springs tuned to a vibration mode, moving against the bridge to cancel it"],
        ],
        caption: "The retrofit, carried out between May 2001 and January 2002 at a cost of about £5 million.",
      },
      {
        type: "p",
        text: "Before reopening, the bridge was tested with crowds of volunteers walking across it. It reopened on 22 February 2002 and has not had significant vibration problems since. Many people still call it the Wobbly Bridge.",
      },
      {
        type: "h2",
        text: "Why damping matters so much",
      },
      {
        type: "p",
        text: "When a force pushes a structure at its natural frequency, the response is limited mainly by damping. For a simple oscillator the peak amplification at resonance is roughly one divided by twice the damping ratio. Steel footbridges are lightly damped, often with damping ratios around 1% or less, so small rhythmic forces can produce surprisingly large movement.",
      },
      {
        type: "code",
        lang: "python",
        text: `# peak dynamic amplification of a single-degree-of-freedom oscillator at resonance
for damping_ratio in (0.005, 0.01, 0.02, 0.05):
    amplification = 1 / (2 * damping_ratio)
    print(f"damping {damping_ratio:.1%}: about {amplification:.0f}x the static response")

# damping 0.5%: about 100x the static response
# damping 1.0%: about 50x the static response
# damping 2.0%: about 25x the static response
# damping 5.0%: about 10x the static response`,
      },
      {
        type: "p",
        text: "Going from 0.5% to 5% damping cuts the peak response tenfold. That is why adding dampers was enough, without rebuilding the structure.",
      },
      {
        type: "h2",
        text: "What it teaches beyond bridges",
      },
      {
        type: "h3",
        text: "Users can close a feedback loop you did not draw",
      },
      {
        type: "p",
        text: "The bridge was analysed as a structure under a load. In reality the load responded to the structure. The same thing happens in software and electronics: users retry when a page is slow, which makes it slower; a control loop meets a sensor whose reading depends on the actuator. Whenever the input to a system depends on its output, look for the loop and ask what happens when it gains strength.",
      },
      {
        type: "h3",
        text: "Thresholds hide in testing",
      },
      {
        type: "p",
        text: "With a small group the bridge was fine. It took a crowd to cross the threshold. Load tests that stop below real usage can pass while the real system fails. In web terms, ten test users tell you very little about what happens with ten thousand.",
      },
      {
        type: "h3",
        text: "Add damping instead of fighting the design",
      },
      {
        type: "p",
        text: "The fix kept the bridge's form and added a way to dissipate energy. In control systems that is adding damping to a loop. In software it can be as simple as backoff with jitter, so a crowd of clients does not retry in step.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "If you study control or signals, model the bridge as a lightly damped second-order system and drive it with a force proportional to its own velocity. Watching the response grow once that feedback beats the damping is the clearest demonstration of instability I know.",
      },
      {
        type: "p",
        text: "The Millennium Bridge is now a well-loved crossing and a standard case study in footbridge design guidance. Its legacy is a design rule that every footbridge since has had to consider and a reminder that people are rarely a passive load on anything we build.",
      },
      {
        type: "h2",
        text: "Further reading",
      },
      {
        type: "ol-links",
        items: [
          { text: "Wikipedia: Millennium Bridge, London, including the closure and retrofit", url: "https://en.wikipedia.org/wiki/Millennium_Bridge,_London" },
          { text: "Strogatz et al. (2005), Crowd synchrony on the Millennium Bridge, Nature 438", url: "https://doi.org/10.1038/438043a" },
          { text: "Belykh et al. (2021): Emergence of the London Millennium Bridge instability without synchronisation, Nature Communications", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8664840/" },
        ],
      },
      {
        type: "h2",
        text: "Watch or listen",
      },
      {
        type: "video",
        youtubeId: "O4pMQCxKz3Q",
        title: "RWDI: an engineer demonstrates a tuned mass damper",
      },
    ],
  }

export default _millennium_bridge_wobble
