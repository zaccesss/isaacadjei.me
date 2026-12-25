import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import Link from "@/components/shared/IntentLink"
import { Separator } from "@/components/ui/separator"
import AnalyticsChoice from "@/components/shared/AnalyticsChoice"
import PageHeader from "@/components/layout/PageHeader"

export const metadata: Metadata = sharePage({
  title: "Privacy Policy",
  description:
    "Privacy Policy and legal terms for isaacadjei.me. How this site handles data, intellectual property, cookies and analytics.",
  alternates: {
    canonical: "https://isaacadjei.me/privacy",
  },
  robots: {
    index: false,
  },
  twitter: {
    card: "summary_large_image",
  },
}, { image: pageCard("/privacy") })

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="body-link"
    >
      {children}
    </a>
  )
}

export default function PrivacyPage() {
  return (
    <div className="container max-w-3xl py-24 space-y-12">
      <PageHeader title="Privacy Policy">
        <p className="text-sm text-muted-foreground tabular-nums">Last updated: December 2026</p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          This page covers how Isaac Adjei handles your data, who owns the content on this site
          and the terms under which you access it. By using this site you agree to the terms
          described here. If you have any concerns, please reach out through the{" "}
          <Link
            href="/contact"
            className="body-link"
          >
            contact page
          </Link>
          .
        </p>
      </PageHeader>

      <Separator />

      <section className="space-y-10 text-muted-foreground [&_h2]:text-foreground [&_h2]:font-bold [&_h2]:text-xl [&_h2]:mb-3 [&_p]:leading-relaxed [&_p]:text-[0.95rem]">
        <div>
          <h2>Intellectual property</h2>
          <p>
            All content on this site, including text, images, code samples, project write-ups,
            design and branding, is the intellectual property of Isaac Adjei unless otherwise
            credited. You may not reproduce, redistribute or repurpose any part of this site
            without explicit written permission. You are welcome to share links to this site with
            appropriate attribution.
          </p>
        </div>

        <div>
          <h2>Use of content</h2>
          <p>
            The content on this site is provided for informational and educational purposes only.
            It reflects my personal work, views and experiences. No warranty is made regarding the
            accuracy, completeness or fitness of any information for a particular purpose. This
            site and its content are provided in good faith on an &ldquo;as is&rdquo; basis. I am
            not liable for any loss or damage arising from your use of this site or reliance on any
            information found here.
          </p>
        </div>

        <div>
          <h2>Analytics</h2>
          <p>
            This site uses analytics services to understand general usage patterns such as page
            views, device type and geographic region. The data is collected in aggregate. No
            individual visitor is identified by name, tracked across other websites or profiled in any way.
            The purpose is solely to understand which parts of the site are useful and to improve
            the content accordingly.
          </p>
          <p className="mt-3">
            Visitor analytics are provided in part by{" "}
            <a
              href="https://www.cloudflare.com/web-analytics/"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Cloudflare Web Analytics
            </a>
            , which is privacy-first by design: it sets no cookies, stores no client-side state and
            does not fingerprint visitors or track them across other sites. It is governed by{" "}
            <a
              href="https://www.cloudflare.com/privacypolicy/"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Cloudflare&apos;s Privacy Policy
            </a>
            .
          </p>
          <p className="mt-3">
            The public pages also use{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Google Analytics
            </a>
            , which reports aggregate page views and audience information and sets analytics cookies
            in your browser, and{" "}
            <a
              href="https://vercel.com/docs/analytics/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Vercel Web Analytics
            </a>
            , which is cookieless and anonymous. None of these run on the private parts of the site. The{" "}
            <a href="#analytics-choice" className="body-link">switch at the end of this page</a> turns Google Analytics
            off in this browser and removes its cookies. The site works the same without it.
          </p>
          <p className="mt-3">
            Blog posts, Today I Learned entries, notes and newsletter issues also record anonymous
            scroll-depth events at the 25%, 50%, 75% and 100% read marks. These are stored alongside
            a one-way hashed representation of the visitor IP address so that duplicate events from
            the same session are not counted. No raw IP address is retained. This data is used only
            to understand which pieces are read in full and to guide future writing.
          </p>
          <p className="mt-3">
            Under each piece of writing there are links to comment on Bluesky, Substack, Mastodon
            or X. When you press one, the site adds one to a count for that page and that network.
            The count holds no name, no account and no time. To stop one visitor being counted
            twice, a one-way hashed representation of your IP address is kept beside the page and
            the network for 24 hours and then deleted. To stop presses being sent in bulk, your IP
            address itself is also held for about two minutes after a press and then deleted. The
            site only knows that a link was pressed.
            It does not know whether you posted anything. What you write on that network is
            covered by that network&apos;s own privacy policy.
          </p>
        </div>

        <div>
          <h2>Contact form</h2>
          <p>
            When you use the contact form, your name, email address and message are used solely to
            respond to your enquiry. This information is handled by a third-party email delivery
            service (see{" "}
            <a
              href="https://resend.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Resend Privacy Policy
            </a>
            ) and is not stored in any database on my end. It is not shared with any other party.
          </p>
          <p className="mt-3">
            The contact form, the guestbook and the friends form are also protected by{" "}
            <a
              href="https://www.cloudflare.com/products/turnstile/"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Cloudflare Turnstile
            </a>
            , a silent bot-detection service. Turnstile analyses browser signals to determine
            whether a submission is from a human. No personal data is collected by this check and
            it is governed by{" "}
            <a
              href="https://www.cloudflare.com/privacypolicy/"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Cloudflare&apos;s Privacy Policy
            </a>
            .
          </p>
        </div>

        <div>
          <h2>Newsletter</h2>
          <p>
            If you subscribe to the newsletter, you first get an email asking you to confirm. Only
            once you confirm is your email address stored, with the email provider that sends the
            newsletter (see{" "}
            <a
              href="https://resend.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Resend&apos;s Privacy Policy
            </a>
            ). Your address is used only to send the newsletter and is never shared or sold. Every
            issue includes a one-click unsubscribe link at the bottom so you can leave at any time
            with no questions asked.
          </p>
          <p className="mt-3">
            Images in the newsletter email load when your mail app shows them. Photos in the letter come
            from media.isaacadjei.me (served by Cloudflare R2) and the logo in the signature comes from
            GitHub&rsquo;s servers, so Cloudflare and GitHub receive your IP address and browser details in
            the normal way. Many mail apps fetch images through their own proxy, in which case those
            services only see the proxy. Turning images off in your mail app stops these requests.
          </p>
        </div>

        <div>
          <h2>Booking a call</h2>
          <p>
            The <Link href="/book" className="body-link">book a call</Link>{" "}
            page embeds a calendar from <Ext href="https://cal.com/privacy">Cal.com</Ext>. Loading it contacts Cal.com, which
            may set its own cookies. If you book a call, the name, email address and any notes you enter go to Cal.com, which
            checks my calendar for clashes. Cal.com may ask you to confirm your email address with a code first. Once the
            booking is confirmed it sends us both the invitation with a video call link. I use those details only
            to hold the call and reply to you.
          </p>
        </div>

        <div>
          <h2>Guestbook</h2>
          <p>
            If you sign the guestbook, I store the name, message and optional website you enter, the time you signed
            and a one-way code made from your network address. The code is only used to spot repeated abuse and cannot
            be turned back into the address. If you add a hand signature or a drawing, I store it as the pen strokes
            you made (points, colours and line widths, not a picture file). Nothing is shown publicly until I approve
            it. Your name, message, website, signature, drawing and the date appear on the guestbook page once
            approved. An entry stays until I remove it or you ask me to. To have an entry removed, ask through the{" "}
            <Link
              href="/contact"
              className="body-link"
            >
              contact page
            </Link>
            .
          </p>
        </div>

        <div>
          <h2>Friend and pen pal requests</h2>
          <p>
            If you ask to be friends or pen pals on the friends page, I store your name, email address, the optional
            website and note you enter, your choices and the same one-way code as the guestbook. Your email address and
            note are never shown publicly. If you are a friend who asked to be listed, only your name and website appear
            on the friends page once I approve the request. If you asked for the monthly letter, you join the list only
            after you confirm your address from the email I send. The letters are sent through Resend, the same
            service as the newsletter. Every letter has an unsubscribe link. A request stays until I remove it or you
            ask me to. To have a request removed, ask through the{" "}
            <Link
              href="/contact"
              className="body-link"
            >
              contact page
            </Link>
            .
          </p>
        </div>

        <div>
          <h2>Comments</h2>
          <p>
            Blog posts, notes and newsletter issues on this site use{" "}
            <a
              href="https://giscus.app"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Giscus
            </a>
            , a comments system powered by GitHub Discussions. If you choose to leave a comment,
            you will be asked to sign in with your GitHub account. That authentication is handled
            entirely by GitHub and your credentials are never shared with or stored by this site.
            Your comments are stored in a public GitHub repository and are subject to{" "}
            <a
              href="https://github.com/giscus/giscus/blob/main/PRIVACY-POLICY.md"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Giscus&apos;s Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              GitHub&apos;s Privacy Statement
            </a>
            . You can view or delete your comments directly on GitHub at any time.
          </p>
        </div>

        <div>
          <h2>Hosting and error reports</h2>
          <p>
            The site is hosted by <Ext href="https://vercel.com/legal/privacy-policy">Vercel</Ext> behind Cloudflare. Both
            receive your IP address and browser details with each page you open, as any web host does. Guestbook
            entries, friend requests and scroll-depth events are stored in a database run by{" "}
            <Ext href="https://supabase.com/privacy">Supabase</Ext>. Counts and rate limits are kept by{" "}
            <Ext href="https://upstash.com/trust/privacy.pdf">Upstash</Ext>. When you
            react to a piece of writing, only the page, the emoji and the time are kept. Cloudflare turns away crawlers that copy the site in bulk, by the name they give. That does not affect
            anyone reading it.
          </p>
          <p className="mt-3">
            If a page breaks in your browser, a report of the error goes to{" "}
            <Ext href="https://sentry.io/privacy/">Sentry</Ext>, which stores it in the EU. It holds the error, the address of the page,
            the kind of browser and device and the last few steps before it, such as a button pressed. It never holds what
            you type.
          </p>
        </div>

        <div>
          <h2>Maps, embeds, live status and rate limiting</h2>
          <p>
            The public stats pages include a map of where my job search has reached. Loading it
            fetches map styles, tiles and satellite imagery from{" "}
            <Ext href="https://openfreemap.org/">OpenFreeMap</Ext> and{" "}
            <Ext href="https://www.esri.com/en-us/privacy/overview">Esri</Ext>, so those providers
            receive your IP address and browser details in the normal way any request to them does.
            The map only ever shows the number of opportunities per city and nothing about individual
            applications. Some pages also embed{" "}
            <Ext href="https://www.spotify.com/uk/legal/privacy-policy/">Spotify</Ext> and{" "}
            <Ext href="https://policies.google.com/privacy">YouTube</Ext> players, which contact those
            services when they load and may set their own cookies under their own policies.
          </p>
          <p className="mt-3">
            The cards that show what I am doing now connect your browser to{" "}
            <Ext href="https://github.com/Phineas/lanyard">Lanyard</Ext>, a service that shares my Discord status. Their
            pictures come from Discord and Spotify. Those services receive your IP address in the normal way. The cards show
            my status and send nothing about you.
          </p>
          <p className="mt-3">
            The simulations on the goods lift and CNC pages run inside your browser. What you press stays on your device.
          </p>
          <p className="mt-3">
            The photos, covers and demo clips on this site load from media.isaacadjei.me, which is
            stored and served by <Ext href="https://developers.cloudflare.com/r2/">Cloudflare R2</Ext>.
            Cloudflare receives your IP address and browser details for each request in the normal way
            any web server does. Its bot protection may set a short-lived security cookie to tell
            people from automated traffic (see{" "}
            <Ext href="https://www.cloudflare.com/privacypolicy/">Cloudflare&apos;s Privacy Policy</Ext>).
            I do not receive any record of who loaded which image. The scenes and recordings on the Zacess page load
            from media.zacess.com, which Cloudflare serves in the same way.
          </p>
          <p className="mt-3">
            The Consumed pages show book covers from{" "}
            <Ext href="https://openlibrary.org/">Open Library</Ext> (run by the{" "}
            <Ext href="https://archive.org/about/terms">Internet Archive</Ext>), video thumbnails from
            YouTube, preview images from the sites each entry links to and small site icons from
            Google&rsquo;s favicon service (see{" "}
            <Ext href="https://policies.google.com/privacy">Google&apos;s Privacy Policy</Ext>). Your
            browser loads these images directly from those servers, which receive your IP address and
            browser details in the normal way. The Skills and Uses pages show logos from{" "}
            <Ext href="https://simpleicons.org/">Simple Icons</Ext>,{" "}
            <Ext href="https://www.jsdelivr.com/terms/privacy-policy">jsDelivr</Ext>,{" "}
            <Ext href="https://skillicons.dev">skillicons.dev</Ext>,{" "}
            <Ext href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy">Wikimedia Commons</Ext>,{" "}
            <Ext href="https://www.jetbrains.com">JetBrains</Ext> and{" "}
            <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</Ext> in
            the same way. Each publication page reads view and download counts from{" "}
            <Ext href="https://about.zenodo.org/privacy-policy/">Zenodo</Ext> on my server, so that
            request never involves your browser.
          </p>
          <p className="mt-3">
            To protect forms and public endpoints from abuse I rate limit requests by IP address.
            The address is used only as a short-lived counter key and is not kept as a record of
            who visited.
          </p>
        </div>

        <div>
          <h2>Cookies</h2>
          <p>
            This site remembers your theme preference (light, dark or system) and a few small
            choices, such as a map style you picked, a list&apos;s page size and the reactions you
            gave a post, a note, a TIL or a newsletter issue, in your browser&apos;s local storage rather than a cookie. It stays on your
            device, contains no personal information and is not sent to me or any third party.
            One flag in the tab&apos;s session storage, which your browser clears when the tab closes, notes that the
            faint drawing behind the homepage has already played, so it does not play twice in a visit.
            When I ask for my own visits to be left out of the scroll-depth events and the comment
            link counts described above, the site sets a cookie named no_count in my browser. It
            holds only that choice and it is never set in a visitor&apos;s browser.
            Google Analytics sets its own analytics cookies as
            described above, unless you turn it off at the end of this page. Cloudflare, which sits in front of this site and its images, may set a
            short-lived security cookie (__cf_bm) to tell people from automated traffic; it holds no
            personal details. No advertising cookies are used. If
            you sign in with GitHub to leave a comment via the embedded{" "}
            <a
              href="https://giscus.app"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              Giscus
            </a>{" "}
            widget, GitHub may set additional cookies within that widget. Those are governed by{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noopener noreferrer"
              className="body-link"
            >
              GitHub&apos;s Privacy Statement
            </a>
            , not this one. You can clear cookies at any time through your browser settings.
          </p>
        </div>

        <div>
          <h2>External links</h2>
          <p>
            This site contains links to external platforms including{" "}
            <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub</Ext>,{" "}
            <Ext href="https://www.linkedin.com/legal/privacy-policy">LinkedIn</Ext>,{" "}
            <Ext href="https://policies.google.com/privacy">YouTube</Ext> and others. Each name links to
            that platform&apos;s privacy policy. I am not responsible for the content, availability or privacy practices of
            those sites. I recommend reading their respective privacy policies before sharing any
            personal information with them.
          </p>
        </div>

        <div>
          <h2>Your rights</h2>
          <p>
            I keep very little personal data on my own systems: there are no visitor accounts or
            profiles, only the guestbook entries, the friend and pen pal requests with their email
            addresses and the one-way codes described above. If you have a question about data you
            may have submitted through the contact form, the newsletter, the guestbook or the
            friends form, feel free to get in touch and I will respond as quickly as I can.
            If you believe any content on this site infringes your rights or if you have any other
            concern, you can raise it through the{" "}
            <Link
              href="/contact"
              className="body-link"
            >
              contact page
            </Link>{" "}
            and it will be addressed promptly.
          </p>
        </div>

        <div>
          <h2>Changes to this policy</h2>
          <p>
            This policy will be updated in the future as the site evolves. The date at the top of
            this page will always reflect the most recent revision. Continued use of the site after
            any update constitutes acceptance of the revised policy in effect at that time, not any
            previous version. If data collection practices change significantly, all users and
            subscribers will be notified before those changes come into effect.
          </p>
        </div>

        <div>
          <h2>Contact</h2>
          <p>
            If you have any questions about this policy, please reach out at{" "}
            <a
              href="mailto:contact@isaacadjei.me"
              className="body-link"
            >
              contact@isaacadjei.me
            </a>{" "}
            or use the{" "}
            <Link
              href="/contact"
              className="body-link"
            >
              contact page
            </Link>
            .
          </p>
        </div>

        <div>
          <h2>Turn off Google Analytics</h2>
          <p>Tick this if you do not want to be counted. The choice stays in this browser.</p>
          <AnalyticsChoice />
        </div>
      </section>
    </div>
  )
}
