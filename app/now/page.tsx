import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Separator } from "@/components/ui/separator"
import LiveStatusCards from "@/components/shared/live/LiveStatusCards"
import InspirationWidget from "@/components/shared/live/InspirationWidget"
import PageHeader from "@/components/layout/PageHeader"
import { getPublishedNotes } from "@/data/notes"
import {
  BookOpen,
  Code2,
  GraduationCap,
  Headphones,
  MapPin,
  Wrench,
  Dumbbell,
  ArrowUpRight,
  Lightbulb,
} from "lucide-react"

export const metadata: Metadata = sharePage({
  title: "Now",
  description: "What I am studying, building and thinking about right now.",
  alternates: {
    canonical: "https://isaacadjei.me/now",
  },
}, { image: pageCard("/now") })

const BUILDING_NEXT = ["multi-sport-ai-predictor", "codeforces-auto-push", "prosthetics-health-tech"]

export default function NowPage() {
  const live = getPublishedNotes()
  const buildingNext = BUILDING_NEXT.map((slug) => live.find((n) => n.slug === slug)).filter((n) => n !== undefined)
  return (
    <div className="container max-w-2xl py-24 space-y-14">
      <section className="space-y-6">
        <PageHeader
          title="Now"
          description={
            <>
              A snapshot of what I am doing in my life at this moment. Inspired by{" "}
              <a
                href="https://nownownow.com/about"
                target="_blank"
                rel="noopener noreferrer"
                className="body-link"
              >
                Derek Sivers
              </a>
              . Also listed on{" "}
              <a
                href="https://nownownow.com/p/n4lZ"
                target="_blank"
                rel="noopener noreferrer"
                className="body-link"
              >
                nownownow.com
              </a>
              .
            </>
          }
        >
        </PageHeader>
        <LiveStatusCards alwaysShowDiscord />
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Where I am</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          At Aston, where I study Electronic Engineering and Computer Science and aim for a First.
          The teaching weeks of the autumn term are over. I am resting over the holidays, working
          on projects and preparing for next term.
        </p>
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Studying</h2>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
          <p>
            This term was embedded systems in C on AVR microcontrollers, object-oriented programming
            with data structures and algorithms and artificial intelligence.
          </p>
          <p>
            Next term brings analogue and power electronics, communications systems and control
            systems with robotics. Digital design in VHDL on FPGAs and the team project come then
            too, so I am getting ahead on the VHDL now, building on what I started over the summer.
          </p>
          <p>
            I lead weekly Peer Assisted Learning sessions in Python and electronics, serve as Treasurer
            of the Computing and Electronics Society and represent students as a Student Rep for my
            course and a School Rep.
          </p>
          <p>
            Competitive programming carries on alongside: NeetCode and LeetCode most weeks, Codeforces
            rounds when the timing works.
          </p>
        </div>
      </section>

      <Separator />

      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Wrench className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Building</h2>
        </div>
        <div className="space-y-4 text-sm text-muted-foreground">
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/lidarsat" className="tap inline-block hover:text-primary transition-colors">
                LidarSAT
              </Link>
            </p>
            <p className="leading-relaxed">
              GPS-denied drone navigation with a team of four: matching LiDAR height profiles from a drone against national terrain maps. The step in hand is the first full simulated flight from take-off to landing. I own the tooling, flight paths and the drone build.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/melophos" className="tap inline-block hover:text-primary transition-colors">
                MELOPHOS
              </Link>
            </p>
            <p className="leading-relaxed">
              Lights above the keys of any keyboard that show the next note, then score how it was played. The browser Studio already runs light-guided practice with a demo player. The hub board and the light bars are designed and through the manufacturer&apos;s design review, so having them made and tested on the bench is next.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/vitafolio" className="tap inline-block hover:text-primary transition-colors">
                Vitafolio
              </Link>
            </p>
            <p className="leading-relaxed">
              My CV platform, now live with a CV checker, a student jobs board fed every night and a private application tracker. Polishing it with feedback from the first users.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/phaemos" className="tap inline-block hover:text-primary transition-colors">
                PHAEMOS
              </Link>
            </p>
            <p className="leading-relaxed">
              Predictive maintenance for machines. The anomaly models now raise alerts and maintenance tickets on their own and the dashboard has been redesigned. The four sensor node boards are designed and through the manufacturer&apos;s design review, so having them made and tested on the bench is next.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/avr-zac" className="tap inline-block hover:text-primary transition-colors">
                avr-zac
              </Link>
            </p>
            <p className="leading-relaxed">
              Bare metal AVR C on an ATmega644P, working through a structured curriculum from basic GPIO to a nine-mode state machine with interrupts, PWM, ADC and a Tetris melody. Each session is documented with notes and lab files.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/zacess" className="tap inline-block hover:text-primary transition-colors">
                Zacess
              </Link>
            </p>
            <p className="leading-relaxed">
              A free, open-source app that turns letters, slides, PDFs, photos and web pages into clear text in your own reading profile. It now reads slides and boards through the camera too. Around it is a family built on one contrast-checked palette: code themes in seven stores, a contrast checker for any terminal theme, terminal scenes, games and a profile tool. The app is open to use at{" "}
              <a href="https://app.zacess.com" target="_blank" rel="noopener noreferrer" className="body-link">
                app.zacess.com
              </a>{" "}
              and the project is on{" "}
              <a href="https://zacess.com" target="_blank" rel="noopener noreferrer" className="body-link">
                zacess.com
              </a>
              . Next are the apps for phones and computers and tests with real devices and screen readers.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/open-source?category=accessibility" className="tap inline-block hover:text-primary transition-colors">
                Accessibility fixes in open source
              </Link>
            </p>
            <p className="leading-relaxed">
              Small accessibility fixes sent to projects other people build on: the WCAG techniques, the
              ARIA practices examples, axe-core, Lighthouse, GOV.UK Frontend, React Aria, MDN, VS Code
              and WebKit. Most are open and waiting for review.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">
              <Link href="/projects/footprints" className="tap inline-block hover:text-primary transition-colors">
                Footprints
              </Link>
            </p>
            <p className="leading-relaxed">
              A local record of what AI coding agents do on a machine: every file change, shell command
              and network call, with a diff and a one-step undo for each file change. It now keeps to a
              size budget by itself and adds an agent&apos;s hooks once you have seen the change. Next is a
              signed menu bar app.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-medium text-foreground">This site</p>
            <p className="leading-relaxed">
              The PHAEMOS, MELOPHOS and amplifier pages now show their boards and cases as{" "}
              <Link href="/projects/phaemos#the-four-boards" className="body-link">
                3D models
              </Link>{" "}
              that can be turned and zoomed. There is a{" "}
              <Link href="/projects/map" className="body-link">
                map
              </Link>{" "}
              of every project and which one led to which. There is also a{" "}
              <Link href="/releases" className="body-link">
                Recent releases
              </Link>{" "}
              page listing every release across the tools I publish. The{" "}
              <Link href="/projects/goods-lift#try-the-lift" className="body-link">
                goods lift
              </Link>{" "}
              and{" "}
              <Link href="/projects/cnc-control#try-the-machine" className="body-link">
                CNC
              </Link>{" "}
              pages now run their real firmware in the browser, with a circuit you can press.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Lightbulb className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Building next</h2>
        </div>
        <ul className="space-y-2 text-sm max-sm:space-y-5.5">
          {buildingNext.map((note) => (
            <li key={note.slug}>
              <Link href={`/notes/${note.slug}`} className="group tap inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors">
                {note.title}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Reading</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Dipping in and out of technical papers on retinoblastoma and ocular prosthetics. It is a
          personal research interest that has shaped a lot of how I think about accessible and
          bio-integrated technology. The three books in rotation are{" "}
          <a href="https://openlibrary.org/works/OL39181496W" target="_blank" rel="noopener noreferrer" className="body-link">
            The Let Them Theory<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          by Mel Robbins,{" "}
          <a href="https://openlibrary.org/works/OL17429337W" target="_blank" rel="noopener noreferrer" className="body-link">
            The Concise Mastery<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          by Robert Greene and{" "}
          <a href="https://openlibrary.org/works/OL42346044W" target="_blank" rel="noopener noreferrer" className="body-link">
            Don&apos;t Believe Everything You Think<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          by Joseph Nguyen.{" "}
          I keep a running log of books and content on the{" "}
          <Link href="/consumed" className="body-link">
            /consumed
          </Link>{" "}
          page.
        </p>
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <Code2 className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Thinking about</h2>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
          <p>
            How embedded AI at the edge differs in practice from what is taught in courses. Most
            ML curricula assume cloud inference. I am interested in what it takes to run useful
            models on microcontrollers with tight memory and power constraints.
          </p>
          <p>
            Applying for a year-long placement starting in 2027, with embedded, hardware and
            software teams alike. Roles with real engineering depth matter more to me than the name
            on the door. I go to industry events to meet the people doing that work.
          </p>
          <p>
            Being named a top 40 finalist for the Black Heritage Undergraduate of the Year award this
            year was a good reminder that the work is noticed beyond the code itself.
          </p>
        </div>
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <Dumbbell className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Outside of work</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Back at the gym consistently. Running more regularly too - short routes, building the
          habit. Hiking when I get the chance to get out of the city. Playing piano when I need to
          step away from screens. Getting better at cooking - less eating out, more experimenting
          in the kitchen. Cycling when the weather allows, which in London is actually more often
          than Birmingham.
        </p>
      </section>

      <Separator />

      <section className="space-y-3">
        <div className="flex items-center gap-2.5">
          <Headphones className="h-4 w-4 text-primary shrink-0" />
          <h2 className="text-base font-semibold">Listening</h2>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Whatever Spotify decides I need that day. Heavy rotation of Afrobeats and Afropop, with more gospel and Santan Dave lately. Podcasts too. You can see what I am playing right now in the live status section above.
        </p>
      </section>

      <Separator />

      <p className="text-xs text-muted-foreground font-mono">
        Want to reach me?{" "}
        <Link href="/contact" className="body-link">
          Contact page
        </Link>{" "}
        or{" "}
        <a
          href="https://www.linkedin.com/in/isaacadjei"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 body-link"
        >
          LinkedIn
          <ArrowUpRight className="h-3 w-3" />
        </a>
        .
      </p>
      <InspirationWidget />
    </div>
  )
}
