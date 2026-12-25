import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Separator } from "@/components/ui/separator"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "Copyright",
  description: "Who owns the content on isaacadjei.me, the licence for the site's code and the third-party material it uses.",
  alternates: { canonical: "https://isaacadjei.me/copyright" },
  twitter: {
    card: "summary_large_image",
  },
}, { image: pageCard("/copyright") })

const link = "body-link"

export default function CopyrightPage() {
  return (
    <div className="container max-w-3xl py-24 space-y-12">
      <PageHeader title="Copyright">
        <p className="text-sm text-muted-foreground tabular-nums">Last updated: December 2026</p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Who owns what on this site and how you can use it. For anything not covered here, ask me through the{" "}
          <Link href="/contact" className={link}>contact page</Link>.
        </p>
      </PageHeader>

      <Separator />

      <section className="space-y-10 text-muted-foreground [&_h2]:text-foreground [&_h2]:font-bold [&_h2]:text-xl [&_h2]:mb-3 [&_p]:leading-relaxed [&_p]:text-[0.95rem] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_li]:text-[0.95rem]">
        <div>
          <h2>My content</h2>
          <p>
            <strong className="font-semibold text-primary">&copy; 2026 Isaac Adjei</strong>. All rights reserved. This covers my writing, blog posts, project and research
            write-ups, photos, diagrams, my logo and the design of the site. You are welcome to link to any page and
            to quote short passages with a credit and a link back. Anything beyond that, such as republishing a post
            or using my photos, needs my written permission first.
          </p>
        </div>

        <div>
          <h2>The site&rsquo;s code</h2>
          <p>
            The code behind this site is published in my{" "}
            <a href="https://github.com/zaccesss/isaacadjei.me" className={link}>public showcase repository</a> under
            the PolyForm Noncommercial License 1.0.0. You can read it, learn from it and reuse it for anything
            noncommercial, provided you keep the licence and copyright notice. Commercial use needs my permission.
            The licence covers the code only, not the content above. My other repositories each carry a licence of their
            own. The firmware behind the goods lift and CNC simulations is under the MIT Licence.
          </p>
        </div>

        <div>
          <h2>Trade marks and logos</h2>
          <p>
            Names and logos of other companies and products shown on this site, such as Spotify, PlayStation, Steam,
            GitHub and the tools in my tech stack, belong to their owners. They appear only to show what I use or what
            I have been listening to and playing. Their use does not mean any of those companies endorse me or this
            site.
          </p>
        </div>

        <div>
          <h2>Third-party material</h2>
          <ul>
            <li>Fonts: Geist and Geist Mono by Vercel and IBM Plex Sans by IBM, all under the SIL Open Font License 1.1.</li>
            <li>Icons: Lucide under the ISC Licence, react-icons under the MIT Licence, Simple Icons under CC0 1.0 and Devicon under the MIT Licence.</li>
            <li>Maps: MapLibre GL JS under the BSD 3-Clause Licence, with tiles from OpenFreeMap and satellite pictures from Esri. Map data &copy; OpenStreetMap contributors, available under the Open Database License.</li>
            <li>Charts and diagrams: Recharts and visx under the MIT Licence, Apache ECharts under the Apache License 2.0 and Mermaid under the MIT Licence.</li>
            <li>3D models: three.js, React Three Fiber and drei, all under the MIT Licence.</li>
            <li>Simulations: avr8js runs the firmware. The Arduino Uno, display, button, buzzer, light and resistor drawings are from Wokwi Elements, &copy; 2020 Uri Shaked, with small changes. Both are under the MIT Licence.</li>
            <li>Album art and track details come from Spotify. Game names and artwork come from PlayStation, Steam and IGDB. Each belongs to its owner.</li>
            <li>Code highlighting: Shiki under the MIT Licence, using the colours of Visual Studio Code&rsquo;s Light Modern and Dark Modern themes.</li>
            <li>Some blog covers are photographs from Unsplash, used under the Unsplash Licence. Each photo belongs to its photographer.</li>
            <li>Photographs in newsletter issues are public domain or freely licensed. Each one is credited in its caption. The Bell X-1 photograph in the Outside issue of 23 October 2026 is by NASA, in the public domain, via Wikimedia Commons.</li>
            <li>Book covers come from Open Library, video thumbnails from YouTube and page preview images from the sites they link to. Film posters and other promotional images are courtesy of their studios. All of these belong to their owners and are shown only to identify and discuss the work.</li>
          </ul>
        </div>

        <div>
          <h2>Images and credits</h2>
          <p>
            Third-party images are credited directly under the image, with the author, the licence and a link to the
            source. My own photos, screenshots and diagrams are mine and fall under My content above. If you find an
            image that is not credited or is credited wrongly, email{" "}
            <a href="mailto:contact@isaacadjei.me" className={link}>contact@isaacadjei.me</a> with a link to the page
            and I will fix the credit or remove the image.
          </p>
        </div>

        <div>
          <h2>Reporting a problem</h2>
          <p>
            If you believe something on this site uses your work without permission, tell me through the{" "}
            <Link href="/contact" className={link}>contact page</Link> with a link to the page and I will look at it
            straight away. See also the <Link href="/disclaimer" className={link}>disclaimer</Link> and the{" "}
            <Link href="/privacy" className={link}>privacy policy</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
