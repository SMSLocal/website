import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Info,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import { AnnouncementStrip } from "@/components/landing/announcement-strip"
import { SiteHeader } from "@/components/landing/site-header"
import { SiteFooter } from "@/components/landing/site-footer"
import {
  ProductFinalCta,
  Section,
  SectionHeader,
} from "@/components/product/product-page"
import { BreadcrumbJsonLd } from "@/components/seo/json-ld"
import { SmsLocalForm } from "@/components/forms/sms-local-form"
import { getPageMetadata } from "@/lib/seo"

// ─── SEO — edit lib/seo/registry.ts or open /dev/seo to preview ──────────────
export const metadata: Metadata = getPageMetadata("/resources/tools/free-sms-without-registration")

// Every statement on this page must match what it really does: the form sends no
// SMS, it only passes a visitor's own number to the team.
const OPTIONS = [
  {
    icon: Smartphone,
    title: "A personal text",
    body: "Use the messaging app on your phone. Many mobile plans include some SMS, so check your plan or your operator’s app first. The message goes from your own number.",
    href: "/blog/sms-message-app/",
    link: "About messaging apps",
  },
  {
    icon: Building2,
    title: "Messages from a business",
    body: "Business SMS in India goes through DLT registration: your business, your sender ID and your message templates. You send from an account, not from an open web form.",
    href: "/blog/dlt-registration-guide/",
    link: "Read about DLT registration",
  },
  {
    icon: BookOpen,
    title: "Still comparing",
    body: "Our article looks at ways of sending SMS free, including plan allowances, web services and trial accounts, and their limits.",
    href: "/blog/free-sms/",
    link: "Free SMS options in India",
  },
] as const

const STEPS = [
  {
    n: "1",
    title: "Create an account",
    body: "Sending happens from an SMSLocal account, not from this page. Contact our team first if you want to know what a new account can send.",
  },
  {
    n: "2",
    title: "Complete DLT registration",
    body: "For business messages, register your business, a sender ID and your message templates. Ask our team which documents you need.",
  },
  {
    n: "3",
    title: "Send and check delivery",
    body: "Send from your account using an approved template, to people you are allowed to message, and check the delivery report.",
  },
] as const

const PRODUCTS = [
  { title: "Bulk SMS", body: "For sending one message to many contacts.", href: "/products/bulk-sms/" },
  { title: "Quick SMS", body: "For getting a campaign started.", href: "/products/quick-sms/" },
  { title: "OTP SMS", body: "For one-time passwords sent from your own software.", href: "/products/otp-sms/" },
] as const

const FAQ = [
  {
    q: "Can I send an SMS from this page?",
    a: "No. This page does not send any SMS. The form only passes your own mobile number to the SMSLocal team, after you tick the consent box, so they can contact you.",
  },
  {
    q: "Can a business send SMS in India without registration?",
    a: "Business SMS in India is covered by TRAI’s commercial communication rules, which use DLT registration for the sending business, its sender ID and its message templates. Be careful with websites that promise unlimited business SMS with no registration.",
  },
  {
    q: "How can I send a free personal SMS?",
    a: "Use your phone’s messaging app and check whether your mobile plan includes SMS. Allowances and charges depend on your operator and plan.",
  },
  {
    q: "Can I hide my number or send as someone else?",
    a: "We do not offer that. Sending a message that pretends to come from another person can break the law.",
  },
  {
    q: "What happens to the number I enter?",
    a: "If you tick the box and submit, your number is emailed to our team so they can contact you. No SMS is sent to it from this page. Your IP address and the number are also used to limit repeat submissions.",
  },
  {
    q: "Why is there a maths check and a submission limit?",
    a: "They help stop bots and repeated submissions. The form accepts up to 5 requests from one network, and 2 for one number, in 7 days.",
  },
] as const

export default function FreeSmsPage() {
  return (
    <>      <SiteHeader />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources/" },
          { name: "Tools", path: "/resources/tools" },
          {
            name: "Free SMS without registration",
            path: "/resources/tools/free-sms-without-registration",
          },
        ]}
      />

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
              <li className="text-white/85">Free SMS without registration</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            {/* Copy column */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-200">
                <Info className="h-3.5 w-3.5" /> No SMS is sent from this page
              </div>

              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
                Free SMS without registration: what you can really do.
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-[15.5px] leading-relaxed text-white/80">
                You cannot send a message from this page. Here is why we offer
                no open “no registration” sender, what you can do instead, and
                how to ask our team about business SMS.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/signup/"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[13.5px] font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110"
                >Create an account<ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/company/contact/"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-white/10"
                >
                  Contact our team
                </Link>
              </div>

              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-white/75">
                {["No SMS is sent from this page", "Sending needs an account", "Our team gets your number only if you agree"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact form — sends no SMS */}
            <div className="lg:pt-1">
              <SmsLocalForm />
            </div>
          </div>
        </div>
      </section>

      {/* Why there is no open free sender */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-balance text-2xl font-semibold sm:text-3xl">
            About “free SMS without registration”
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-foreground/85">
            Business SMS in India falls under TRAI’s commercial communication
            rules. They use <strong>DLT registration</strong> for the business
            sending the message, its sender ID and its templates. We do not offer
            a box where anyone can type any message and send it to any number
            without registering.
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/85">
            If you only want to text a friend or family member, your phone is the
            simplest route.
          </p>
        </div>
      </Section>

      {/* What to do instead */}
      <Section tone="muted">
        <SectionHeader eyebrow="Your options" title="What you can do instead." />
        <div className="mx-auto mt-10 grid max-w-5xl gap-8 md:grid-cols-3">
          {OPTIONS.map((o) => {
            const Icon = o.icon
            return (
              <div key={o.title} className="flex flex-col">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-base font-semibold">{o.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{o.body}</p>
                <Link href={o.href} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:underline">
                  {o.link} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )
          })}
        </div>
      </Section>

      {/* Sending as a business */}
      <Section>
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
      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            <ShieldCheck className="h-4 w-4" /> Your details
          </div>
          <h2 className="mt-3 text-balance text-2xl font-semibold sm:text-3xl">
            What happens to your number.
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[14.5px] leading-relaxed text-foreground/85">
            <li>It goes to our team by email only if you tick the box and submit the form.</li>
            <li>Our team may use it to contact you. This page does not send it an SMS.</li>
            <li>Your IP address and the number are used to limit repeat submissions. Our server log records the IP address and part of the number.</li>
            <li>For how we handle personal data, read our <Link href="/legal/privacy/" className="font-medium text-primary hover:underline">privacy policy</Link>.</li>
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeader eyebrow="FAQ" title="Frequently asked questions." />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-foreground/10 rounded-2xl border border-foreground/10 bg-background shadow-sm">
          {FAQ.map((f) => (
            <details key={f.q} className="group p-5 sm:p-6">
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
        description="Create an account, or ask our team what you need before your first message."
        primaryCta={{ label: "Create an account", href: "/signup/" }}
        secondaryCta={{ label: "Contact our team", href: "/company/contact/" }}
      />
      <SiteFooter />
    </>
  )
}
