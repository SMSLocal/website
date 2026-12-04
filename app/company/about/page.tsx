import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Award,
  Bot,
  Languages,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react"
import { AnnouncementStrip } from "@/components/landing/announcement-strip"
import { SiteHeader } from "@/components/landing/site-header"
import { SiteFooter } from "@/components/landing/site-footer"
import { RelatedContent } from "@/components/shared/related-content"
import { ProductFinalCta, Section, SectionHeader } from "@/components/product/product-page"
import { BreadcrumbJsonLd } from "@/components/seo/json-ld"
import { getPageMetadata } from "@/lib/seo"

// ─── SEO — edit lib/seo/registry.ts or open /dev/seo to preview ──────────────
export const metadata: Metadata = getPageMetadata("/company/about")

// Only facts the product pages already support. No uptime, speed or age claims
// unless there is proof to show.
const BUILT_FOR_INDIA = [
  { title: "DLT in the dashboard", body: "Entity, sender ID and template registration tracked in one place, across Jio, Airtel, Vi and BSNL.", icon: ShieldCheck },
  { title: "10+ Indian scripts on SMS", body: "Hindi, Tamil, Telugu, Bengali, Marathi and more, with Unicode character counts done for you.", icon: Languages },
  { title: "AI agents in 8 Indian languages", body: "The WhatsApp AI agent replies in whichever of eight Indian languages the customer writes in.", icon: Bot },
  { title: "A team in Mumbai", body: "Our office is in Borivali West, Mumbai, and our team helps you through DLT onboarding.", icon: MessageSquare },
]

const WHAT_WE_DO = [
  {
    title: "Bulk SMS that respects DLT",
    description:
      "Template governance, DND handling, smart route failover, and transactional priority — in one dashboard.",
    href: "/products/bulk-sms/",
    icon: MessageSquare,
  },
  {
    title: "WhatsApp Business API + AI agents",
    description:
      "Broadcasts, visual chatbot builder, team inbox, and AI agents that reply in 8 Indian languages.",
    href: "/products/whatsapp-business-api/",
    icon: MessageCircle,
  },
  {
    title: "OTP & transactional SMS",
    description:
      "Dedicated priority routes, retry logic, DLT-approved templates, and SDKs in six languages.",
    href: "/products/otp-sms/",
    icon: ShieldCheck,
  },
  {
    title: "Quick SMS for non-technical teams",
    description:
      "Upload a CSV, pick a template, preview, send. No code, full compliance, real-time delivery reports.",
    href: "/products/quick-sms/",
    icon: Zap,
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Company", path: "/company/about" },
          { name: "About", path: "/company/about" },
        ]}
      />      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-foreground/5 bg-gradient-to-b from-[#061b17] via-[#061b17] to-[#031411] py-20 text-white sm:py-28">
          <div
            aria-hidden
            className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          />
          <div
            aria-hidden
            className="absolute -top-20 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-3xl"
          />

          <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
            <nav className="mb-6 flex items-center justify-center gap-2 text-xs text-white/50" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white/80">Home</Link>
              <span>/</span>
              <span className="text-white/80">About</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white/70">
              <Sparkles className="h-3 w-3 text-primary" />
              Built in Mumbai, for India
            </div>

            <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Messaging built for{" "}
              <span className="bg-gradient-to-r from-primary via-primary to-[#25D366] bg-clip-text text-transparent">
                Indian business
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base text-white/70 sm:text-lg">
              One dashboard for SMS, WhatsApp, OTP, and AI agents. Built in India, compliant with DLT and DPDPA, ready
              for the volumes and languages Indian businesses actually run.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/signup/"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-xl shadow-primary/25 transition hover:brightness-110"
              >
                Start your trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/company/contact/"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/10"
              >
                Talk to the team
              </Link>
            </div>
          </div>
        </section>

        {/* What we do today */}
        <Section className="bg-muted/30 border-b border-foreground/5">
          <SectionHeader
            eyebrow="What we do"
            title="Four products. One wallet. One API."
            subtitle="Every channel shares a single inbox, a single billing ledger, and a single set of compliance controls."
            center
          />
          <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2">
            {WHAT_WE_DO.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex items-start gap-4 rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm transition hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold">{item.title}</h3>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {/* Built for India */}
        <Section className="border-b border-foreground/5">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
            <div>
              <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">Built for how India sends messages</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                What we focus on, so Indian businesses can send without fighting the rules or the scripts.
              </p>
            </div>
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-2">
              {BUILT_FOR_INDIA.map((item) => (
                <li key={item.title} className="border-l-2 border-primary/40 pl-5">
                  <item.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Careers */}
        <Section>
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-[#041715] p-8 text-white">
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-primary/30 to-transparent blur-3xl"
              />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-primary ring-1 ring-white/10">
                    <Award className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">Careers at SMSLocal</h3>
                </div>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70">
                  We&apos;re a small, opinionated team that ships weekly. If you care about Indian languages, carrier
                  routing, or building infrastructure people actually rely on, we&apos;d like to hear from you.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/company/careers/"
                    className="group inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110"
                  >
                    See open roles
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <RelatedContent path="/company/about" />

        <ProductFinalCta
          title="See why Indian businesses pick SMSLocal."
          subtitle="Full DLT onboarding support from our team."
          primaryCta={{ label: "Start your trial", href: "/signup/" }}
          secondaryCta={{ label: "Book a demo", href: "/company/contact/" }}
        />
      </main>

      <SiteFooter />
    </div>
  )
}
