import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Info, ShieldCheck } from "lucide-react"
import { SiteHeader } from "@/components/landing/site-header"
import { SiteFooter } from "@/components/landing/site-footer"
import {
  ProductFinalCta,
  Section,
  SectionHeader,
} from "@/components/product/product-page"
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld"
import { SmsLocalForm } from "@/components/forms/sms-local-form"
import { getPageMetadata } from "@/lib/seo"

// ─── SEO — edit lib/seo/registry.ts or open /dev/seo to preview ──────────────
export const metadata: Metadata = getPageMetadata("/resources/tools/free-sms-without-registration")

const PATH = "/resources/tools/free-sms-without-registration"

// Every statement on this page must match what it really does: the form sends no
// SMS, it only passes a visitor's own details to the team.
const WAYS = [
  {
    name: "Google Messages for web",
    who: "Android phones",
    body: "Open messages.google.com/web on your computer and pair it with the Google Messages app on your phone. You type on the computer; the text goes out from your phone and your number.",
  },
  {
    name: "Phone Link on Windows",
    who: "Android phones and iPhones",
    body: "Microsoft’s Phone Link app connects your phone to a Windows PC, so you can read and send texts from the computer. Messages still go from your own number.",
  },
  {
    name: "Messages on a Mac",
    who: "iPhones",
    body: "With Text Message Forwarding turned on in your iPhone’s settings, the Messages app on your Mac can send ordinary SMS through your iPhone.",
  },
  {
    name: "Your mobile plan",
    who: "Any phone",
    body: "Many Indian mobile plans include an SMS allowance. Check your plan or your operator’s app before paying for anything else.",
  },
  {
    name: "Chat apps on the web",
    who: "When the other person uses the app",
    body: "WhatsApp Web and similar apps send messages free over the internet. These are chat messages, not SMS, so the other person needs the same app.",
  },
] as const

const SENDER_IDS = [
  { id: "SHOPXY", text: "Your order has been packed and will ship soon." },
  { id: "CLINIC", text: "Reminder: your appointment is confirmed for tomorrow." },
  { id: "SCHOOL", text: "Fee receipt for this term has been sent to your email." },
] as const

const STEPS = [
  {
    n: "1",
    title: "Create an account",
    body: "Sending happens from an SMSLocal account, not from this page. Use the form above if you want our team to talk you through it first.",
  },
  {
    n: "2",
    title: "Complete DLT registration",
    body: "Register your business, your sender ID and your message templates. Our team tells you which documents you need.",
  },
  {
    n: "3",
    title: "Send and check delivery",
    body: "Send from your account using an approved template, to people who agreed to hear from you, and check the delivery report.",
  },
] as const

const PRODUCTS = [
  { title: "Bulk SMS", body: "For sending one message to many contacts.", href: "/products/bulk-sms/" },
  { title: "Quick SMS", body: "For sending campaigns from your browser.", href: "/products/quick-sms/" },
  { title: "OTP SMS", body: "For one-time passwords sent from your own software.", href: "/products/otp-sms/" },
  { title: "SMS API", body: "For sending from your own website or app.", href: "/developers/sms-api/" },
  { title: "Transactional SMS guide", body: "What counts as transactional, and how to send it in India.", href: "/blog/transactional-sms-india/" },
] as const

const FAQ = [
  {
    q: "Can I send an SMS from this page?",
    a: "No. This page does not send any SMS. The form only passes your details to the SMSLocal team, after you tick the consent box, so they can contact you about business SMS.",
  },
  {
    q: "How can I send an SMS from my computer for free?",
    a: "Pair your phone with your computer. Android users can use Google Messages for web, Windows users can use Phone Link, and iPhone users can send SMS from the Messages app on a Mac. The message goes from your own number, using your mobile plan.",
  },
  {
    q: "Can I send an SMS without showing my number?",
    a: "A personal SMS always comes from your own number. Businesses can send from a registered sender ID, such as a short brand name, instead of a mobile number. That needs DLT registration in India.",
  },
  {
    q: "Can a business send SMS in India without registration?",
    a: "Business SMS in India is covered by TRAI’s commercial communication rules, which use DLT registration for the sending business, its sender ID and its message templates. Be careful with websites that promise unlimited business SMS with no registration.",
  },
  {
    q: "Are anonymous SMS websites safe?",
    a: "We can’t check how those sites work. Some collect the numbers you type in. Sending a message that pretends to come from someone else, or that harasses someone, can be against the law.",
  },
  {
    q: "What happens to the details I enter?",
    a: "If you tick the box and submit, your name, number and what you want to send are emailed to our team so they can contact you. No SMS is sent to your number from this page.",
  },
  {
    q: "Why is there a maths check and a submission limit?",
    a: "They help stop bots and repeated submissions. The form accepts up to 5 requests from one network, and 2 for one number, in 7 days.",
  },
] as const

export default function FreeSmsPage() {
  return (
    <>
      <SiteHeader />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources/" },
          { name: "Tools", path: "/resources/tools" },
          { name: "Free SMS without registration", path: PATH },
        ]}
      />
      <FaqJsonLd items={[...FAQ]} path={PATH} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[oklch(0.14_0.02_230)] text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(1200px 520px at 15% 5%, oklch(0.62 0.18 145 / 0.22), transparent 60%), radial-gradient(1000px 480px at 85% 30%, oklch(0.55 0.16 230 / 0.2), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-[12px] text-white/60">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/resources/" className="hover:text-white">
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
              <li className="text-white/85">Free SMS without registration</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div>
              <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
                Send SMS online without registration: what actually works.
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed text-white/80">
                The free, honest ways to send a text from your computer, how
                businesses send SMS from a name instead of a number, and what to
                watch out for on “free SMS” websites.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#ways"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110"
                >
                  See the free ways<ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#business"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-white/10"
                >
                  Sending as a business
                </a>
              </div>

              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/75">
                {["Free options that use your own phone", "Sender IDs for businesses", "No SMS is sent from this page"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enquiry form — sends no SMS */}
            <div className="lg:pt-1">
              <SmsLocalForm />
            </div>
          </div>
        </div>
      </section>

      {/* Free ways to send a text online */}
      <Section id="ways">
        <div className="mx-auto max-w-5xl">
          <h2 className="max-w-2xl text-balance text-2xl font-semibold sm:text-3xl">
            Free ways to send an SMS from your computer
          </h2>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
            None of these needs a new account with a website. They link your
            computer to your own phone, so messages go from your number and use
            your mobile plan.
          </p>
          <ol className="mt-10 divide-y divide-foreground/10 border-y border-foreground/10">
            {WAYS.map((w, i) => (
              <li key={w.name} className="grid gap-2 py-6 md:grid-cols-3 md:gap-10">
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-semibold tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-base font-semibold">{w.name}</h3>
                    <p className="mt-0.5 text-[12.5px] text-muted-foreground">{w.who}</p>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-foreground/85 md:col-span-2">{w.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13.5px] text-muted-foreground">
            More detail:{" "}
            <Link href="/blog/send-sms-online/" className="font-medium text-primary hover:underline">send SMS online</Link>
            {" · "}
            <Link href="/blog/free-sms/" className="font-medium text-primary hover:underline">free SMS options in India</Link>
            {" · "}
            <Link href="/blog/sms-message-app/" className="font-medium text-primary hover:underline">messaging apps</Link>
          </p>
        </div>
      </Section>

      {/* Sender IDs instead of a number */}
      <Section tone="muted" id="business">
        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-balance text-2xl font-semibold sm:text-3xl">
              Sending without a mobile number, the right way
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-foreground/85">
              A personal SMS always shows your own number. Businesses in India
              can send from a <strong>sender ID</strong> instead: a short name,
              usually six letters, that appears where a number would. Your
              customers see your brand, not a phone number.
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/85">
              Sender IDs are registered on DLT under TRAI’s rules, together with
              your business and the message templates you plan to send. That is
              why business SMS needs registration.
            </p>
            <Link href="/blog/dlt-registration-guide/" className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-primary hover:underline">
              Read the DLT registration guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div aria-label="Example business messages arriving from sender IDs" className="mx-auto w-full max-w-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">How they arrive</p>
            <ul className="mt-4 space-y-5">
              {SENDER_IDS.map((s) => (
                <li key={s.id} className="border-l-2 border-primary/40 pl-4">
                  <p className="font-mono text-[13px] font-semibold text-foreground">{s.id}</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] text-muted-foreground">Examples only. Your phone may show a few extra letters with the name.</p>
          </div>
        </div>
      </Section>

      {/* Be careful */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            <Info className="h-4 w-4" /> Before you use a “free SMS” website
          </div>
          <h2 className="mt-3 text-balance text-2xl font-semibold sm:text-3xl">
            Why we don’t offer an open SMS box
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-foreground/85">
            A box where anyone can type any message to any number, with no
            registration, gets used for spam, fake OTPs and SMS bombing. That is
            why we don’t offer one.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-foreground/85">
            <li>Some sites that promise free, unregistered SMS collect the numbers you type in.</li>
            <li>Messages that pretend to come from someone else, or harass someone, can be against the law.</li>
            <li>
              If someone is flooding your phone with SMS, see{" "}
              <Link href="/resources/tools/sms-bomber/" className="font-medium text-primary hover:underline">how to stop SMS bombing</Link>.
            </li>
          </ul>
        </div>
      </Section>

      {/* Sending as a business */}
      <Section tone="muted">
        <SectionHeader eyebrow="For businesses" title="How business sending works." />
        <ol className="mx-auto mt-10 max-w-2xl space-y-6">
          {STEPS.map((s) => (
            <li key={s.n} className="flex gap-4">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground">{s.n}</span>
              <div>
                <h3 className="text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul className="mx-auto mt-10 max-w-2xl divide-y divide-foreground/10 border-y border-foreground/10">
          {PRODUCTS.map((p) => (
            <li key={p.title}>
              <Link href={p.href} className="group flex items-center justify-between gap-4 py-3.5">
                <span className="text-[14px]"><strong>{p.title}</strong> <span className="text-muted-foreground">— {p.body}</span></span>
                <ArrowRight className="h-4 w-4 flex-none text-primary transition group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Your details */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            <ShieldCheck className="h-4 w-4" /> Your details
          </div>
          <h2 className="mt-3 text-balance text-2xl font-semibold sm:text-3xl">
            What happens when you use the form.
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-foreground/85">
            <li>Your name, number and what you want to send go to our team by email, only if you tick the box and submit.</li>
            <li>Our team may use them to contact you. This page does not send your number an SMS.</li>
            <li>Your IP address and the number are used to limit repeat submissions. Our server log records the IP address and part of the number.</li>
            <li>For how we handle personal data, read our <Link href="/legal/privacy/" className="font-medium text-primary hover:underline">privacy policy</Link>.</li>
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="muted">
        <SectionHeader eyebrow="FAQ" title="Frequently asked questions." />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-foreground/10">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <span className="text-[15px] font-semibold text-foreground/90">
                  {f.q}
                </span>
                <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary/10 text-primary transition group-open:rotate-45">
                  <span className="text-[14px] leading-none">+</span>
                </span>
              </summary>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <ProductFinalCta
        title="Need to send business SMS?"
        description="Create an account, or leave your details above and our team will contact you."
        primaryCta={{ label: "Create an account", href: "/signup/" }}
        secondaryCta={{ label: "Book a demo", href: "/company/contact/" }}
      />
      <SiteFooter />
    </>
  )
}
