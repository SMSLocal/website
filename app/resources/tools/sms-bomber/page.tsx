import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ShieldCheck, Smartphone } from "lucide-react"
import { SiteHeader } from "@/components/landing/site-header"
import { SiteFooter } from "@/components/landing/site-footer"
import { ProductFinalCta, Section, SectionHeader } from "@/components/product/product-page"
import { BreadcrumbJsonLd } from "@/components/seo/json-ld"
import { getPageMetadata } from "@/lib/seo"

// ─── SEO — edit lib/seo/registry.ts or open /dev/seo to preview ──────────────
export const metadata: Metadata = getPageMetadata("/resources/tools/sms-bomber")

// Victim-first rewrite (Dec 2026). The old demo simulator was removed from
// this page on purpose: most searches that reach it come from people being
// flooded with messages and fake OTPs who want it to stop.

const FIRST_STEPS = [
  {
    title: "Don’t reply and don’t tap links",
    body: "Replying or tapping a link tells the sender the number is live. Leave the messages unread if you can.",
  },
  {
    title: "Never share an OTP",
    body: "No bank, app or government office will ask you to read out an OTP. If someone calls or messages asking for one, it is a scam.",
  },
  {
    title: "Take screenshots",
    body: "Capture the messages with the sender names and times visible. You will need them for a complaint.",
  },
  {
    title: "Check your accounts",
    body: "If the OTPs are for a service you use, someone may be trying to log in. Change that password and turn on app-based two-factor login where offered.",
  },
] as const

const REPORT_ROUTES = [
  {
    where: "Chakshu on Sanchar Saathi",
    // Shown as plain text: the site blocks SEO crawlers, so a link is reported as broken.
    href: null,
    linkLabel: "sancharsaathi.gov.in/sfc",
    use: "Report suspected fraud messages and spam (unsolicited commercial SMS) to the Department of Telecommunications. Also available in the Sanchar Saathi app.",
    note: "Report within 30 days for action.",
  },
  {
    where: "Your operator, on 1909",
    href: "https://www.trai.gov.in/complain-or-report-against-ucc",
    linkLabel: "TRAI: how to complain",
    use: "Complain about unsolicited commercial messages by SMS or call to 1909, through the operator’s app, or the TRAI DND app. You get a complaint ID to track.",
    note: "TRAI says complaints made within 3 days can lead to action against the sender.",
  },
  {
    where: "National Cybercrime Reporting Portal",
    href: "https://cybercrime.gov.in",
    linkLabel: "cybercrime.gov.in",
    use: "File a complaint if the messages harass, threaten or target you, or are part of a scam. Attach your screenshots.",
    note: "If you have lost money, call 1930 straight away.",
  },
] as const

const BUSINESS_LINKS = [
  { title: "Bulk SMS", body: "Send to customers who opted in, using a registered sender ID and approved templates.", href: "/products/bulk-sms/" },
  { title: "SMS API", body: "Send from your own website or app.", href: "/developers/sms-api/" },
  { title: "Transactional SMS in India", body: "What counts as transactional, and how it differs from promotional.", href: "/blog/transactional-sms-india/" },
  { title: "Why DLT templates get rejected", body: "Fix registration and sending problems.", href: "/blog/dlt-template-rejected/" },
  { title: "How to add SMS to your website or app", body: "Send from your server and protect the endpoint.", href: "/blog/add-sms-to-website-app/" },
] as const

const LAWS = [
  {
    name: "IT Act, 2000",
    body: "Abusing other services’ sign-up or OTP forms to flood a number can fall under Sections 43 and 66. Section 66A, which covered offensive messages, was struck down in 2015.",
  },
  {
    name: "Bharatiya Nyaya Sanhita, 2023",
    body: "Messages that carry a threat can be criminal intimidation (Section 351). Repeatedly contacting a woman who has shown no interest can be stalking (Section 78).",
  },
  {
    name: "TRAI TCCCPR, 2018",
    body: "Covers commercial messages. Operators can restrict, disconnect and blacklist senders of unsolicited commercial communication.",
  },
] as const

const FAQ = [
  {
    q: "What is an SMS bomber?",
    a: "A script or website that fires many messages at one phone number, usually by triggering OTPs from the sign-up and login forms of real apps. The aim is to annoy the person or bury a real message among fake ones.",
  },
  {
    q: "Why am I getting so many OTPs I never asked for?",
    a: "Usually because someone entered your number into many apps’ login or sign-up forms, often with a bomber tool. Sometimes it is a person trying to get into one of your accounts. Do not share any of the codes, and change the password of any service whose OTP you did not request.",
  },
  {
    q: "Can I block fake OTP messages completely?",
    a: "Not completely. Each OTP comes from a different, genuine sender, so blocking one does not stop the rest. Spam filters on your phone hide most of them, and reporting helps operators act on the source.",
  },
  {
    q: "Will DND stop an SMS bomber?",
    a: "DND blocks promotional messages from registered businesses. OTPs are transactional, so DND does not stop them. It is still worth setting so the noise from promotional SMS drops.",
  },
  {
    q: "Is using an SMS bomber illegal in India?",
    a: "No law names SMS bombers, but using one can be illegal. Depending on what it does, it can fall under the IT Act, the Bharatiya Nyaya Sanhita and, for commercial messages, TRAI’s TCCCPR 2018.",
  },
  {
    q: "Does SMSLocal offer an SMS bomber?",
    a: "No, and it never will. SMSLocal sends consented messages for Indian businesses through DLT-registered routes. Accounts that try to abuse the platform are closed.",
  },
] as const

export default function SmsBomberPage() {
  return (
    <>
      <SiteHeader />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources/" },
          { name: "Tools", path: "/resources/tools" },
          { name: "SMS Bomber", path: "/resources/tools/sms-bomber" },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[oklch(0.14_0.02_230)] text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(1100px 480px at 20% 10%, oklch(0.55 0.16 230 / 0.22), transparent 60%), radial-gradient(900px 420px at 85% 40%, oklch(0.62 0.14 160 / 0.14), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-[12px] text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/resources/help/" className="hover:text-white">
                  Resources
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/resources/tools/" className="hover:text-white">
                  Tools
                </Link>
              </li>
              <li>/</li>
              <li className="text-white/85">SMS Bomber</li>
            </ol>
          </nav>

          <p className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-emerald-300">
            <ShieldCheck className="h-4 w-4" /> Help for people being targeted
          </p>

          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Being flooded with SMS or fake OTPs? Here’s how to stop it.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-white/80">
            An SMS bomber sends a burst of messages, often OTPs from real apps, to one phone number.
            This page shows what to do first, how to filter the messages on your phone, and where to
            report it in India.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#first-steps"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110"
            >
              What to do now <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#report"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-white/10"
            >
              Where to report
            </a>
          </div>
        </div>
      </section>

      {/* First steps — numbered two-column list */}
      <Section>
        <div id="first-steps" className="mx-auto max-w-5xl scroll-mt-24">
          <SectionHeader
            eyebrow="Right now"
            title="Four things to do first."
            subtitle="These keep you safe while the messages are still arriving."
          />
          <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {FIRST_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="text-3xl font-semibold tabular-nums text-primary/70">{i + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Filter on your phone — side-by-side columns */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="On your phone"
          title="Filter the messages on Android and iPhone."
          subtitle="Bombers use many different senders, so blocking one number rarely helps. Spam filters do more."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-12 md:grid-cols-2">
          <div className="border-l-2 border-primary/40 pl-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Smartphone className="h-5 w-5 text-primary" /> Android (Google Messages)
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-foreground/85">
              <li>Open Messages, tap your profile picture, then Messages settings.</li>
              <li>Go to Spam protection and turn it on.</li>
              <li>Long-press a spam conversation and choose Block, then tick Report spam.</li>
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
              Menu names can differ on Samsung and other phones that use their own messaging app.
            </p>
          </div>
          <div className="border-l-2 border-primary/40 pl-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Smartphone className="h-5 w-5 text-primary" /> iPhone
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-foreground/85">
              <li>Open Settings, then Messages (Settings, Apps, Messages on newer iOS).</li>
              <li>Turn on Filter Unknown Senders so messages from unknown numbers go to a separate list.</li>
              <li>To block a sender, open the message, tap the name at the top and choose Block Caller.</li>
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
              Filtering does not delete OTPs. You can still find a real code when you need one.
            </p>
          </div>
        </div>
      </Section>

      {/* Report — row list */}
      <Section>
        <div id="report" className="mx-auto max-w-5xl scroll-mt-24">
          <SectionHeader
            eyebrow="Report it"
            title="Where to report SMS bombing in India."
            subtitle="Use the route that fits what is happening. You can use more than one."
          />
          <div className="mt-12 divide-y divide-foreground/10 border-y border-foreground/10">
            {REPORT_ROUTES.map((r) => (
              <div key={r.where} className="grid gap-3 py-7 md:grid-cols-3 md:gap-10">
                <div>
                  <h3 className="text-base font-semibold text-foreground">{r.where}</h3>
                  {r.href ? (
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener"
                      className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
                    >
                      {r.linkLabel} <ArrowRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <p className="mt-1 text-[13px] font-semibold text-primary">{r.linkLabel}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <p className="text-[14px] leading-relaxed text-foreground/85">{r.use}</p>
                  <p className="mt-2 text-[13px] text-muted-foreground">{r.note}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[12.5px] leading-relaxed text-muted-foreground">
            Details checked on 2 December 2026 on the Sanchar Saathi, TRAI and cybercrime.gov.in websites.
          </p>
        </div>
      </Section>

      {/* Law — short prose with a definition list */}
      <Section tone="muted">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-primary">The law</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight">
              Is SMS bombing illegal in India?
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
              No law names SMS bombers, but using one can break several. Operators keep subscriber and
              traffic records, so the sender is often traceable after a complaint.
            </p>
          </div>
          <dl className="space-y-6">
            {LAWS.map((l) => (
              <div key={l.name}>
                <dt className="text-[15px] font-semibold text-foreground">{l.name}</dt>
                <dd className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{l.body}</dd>
              </div>
            ))}
            <p className="text-[12.5px] leading-relaxed text-muted-foreground">
              Sources:{" "}
              <a
                href="https://indiacode.gov.in/act/d41fe391-b9c0-40b1-afdc-ad034c7ac62f/sections"
                target="_blank"
                rel="noopener"
                className="font-semibold text-primary hover:underline"
              >
                IT Act, 2000
              </a>
              ,{" "}
              <a
                href="https://egazette.gov.in/WriteReadData/2023/250883.pdf"
                target="_blank"
                rel="noopener"
                className="font-semibold text-primary hover:underline"
              >
                Bharatiya Nyaya Sanhita, 2023
              </a>{" "}
              and{" "}
              <a
                href="https://www.trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf"
                target="_blank"
                rel="noopener"
                className="font-semibold text-primary hover:underline"
              >
                TRAI’s TCCCPR amendment, 2025
              </a>
              . General information, not legal advice.
            </p>
          </dl>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader eyebrow="FAQ" title="Common questions." />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-foreground/10 border-y border-foreground/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <span className="text-[15px] font-semibold text-foreground/90">{f.q}</span>
                <span className="mt-0.5 text-lg leading-none text-primary transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* For businesses */}
      <Section tone="muted">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-primary">For businesses</p>
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Sending SMS the legal way.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
              Guides for businesses that message customers who agreed to hear from them.
            </p>
          </div>
          <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
            {BUSINESS_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex items-center justify-between gap-4 py-4">
                  <span className="text-[14.5px]">
                    <strong>{l.title}</strong>
                    <span className="mt-0.5 block text-[13.5px] text-muted-foreground">{l.body}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 flex-none text-primary transition group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ProductFinalCta
        title="Need to send SMS to many people, legally?"
        description="Businesses send bulk SMS to customers who opted in, through DLT-registered Sender IDs and approved templates."
        primaryCta={{ label: "See Bulk SMS", href: "/products/bulk-sms/" }}
        secondaryCta={{ label: "Read DLT guide", href: "/blog/dlt-registration-guide/" }}
      />
      <SiteFooter />
    </>
  )
}
