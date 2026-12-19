import type { Metadata } from "next"
import { getPageMetadata } from "@/lib/seo"
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Home,
  Languages,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SplitSquareHorizontal,
  Truck,
  Waypoints,
  Zap,
} from "lucide-react"
import { AnnouncementStrip } from "@/components/landing/announcement-strip"
import { SiteHeader } from "@/components/landing/site-header"
import { SiteFooter } from "@/components/landing/site-footer"
import { RelatedContent } from "@/components/shared/related-content"
import {
  CapabilityGrid,
  CompareLinks,
  DeepDiveFeatures,
  Faq,
  HowItWorks,
  ProductEditorialBand,
  ProductFinalCta,
  ProductHero,
  Section,
  SectionHeader,
  TechnicalBlock,
  UseCasesGrid,
} from "@/components/product/product-page"
import { BulkSmsVisual } from "@/components/lazy"
import { BreadcrumbJsonLd, ProductServiceJsonLd } from "@/components/seo/json-ld"

// ─── SEO — edit lib/seo/registry.ts or open /dev/seo to preview ──────────────
export const metadata: Metadata = getPageMetadata("/products/bulk-sms")

const CHOOSING = [
  { ask: "Will they help with DLT registration?", answer: "You cannot send business SMS in India without it. Our team helps you register your business, sender ID and templates on the operator portals." },
  { ask: "Can you see what was delivered?", answer: "Ask for a report on every message, not only a total. Yours update live while a campaign sends, with a breakdown by operator." },
  { ask: "What happens to messages that fail?", answer: "Messages that fail on the main route are retried on a backup route. Wrong numbers are flagged before you send." },
  { ask: "Can you write in your customers’ language?", answer: "Send in Hindi, Tamil, Telugu, Bengali, Marathi and other Indian languages. Regional-language templates use the same DLT approval." },
  { ask: "Can your software send SMS too?", answer: "Upload a contact list in the dashboard, or connect your own app through the API." },
] as const

const MESSAGE_TYPES = [
  { name: "Promotional SMS", sample: "Diwali sale is live. Get 20% off this week at our Pune store.", rule: "For offers and ads. It does not reach people who have blocked promotions, unless they gave you consent.", indent: "" },
  { name: "Service SMS", sample: "Your order has been shipped and should reach you on Friday.", rule: "For updates a customer expects, such as orders, deliveries and bookings.", indent: "lg:pl-24" },
  { name: "Transactional SMS", sample: "482913 is your OTP to approve this payment. Do not share it.", rule: "For OTPs and alerts such as bank transaction messages.", indent: "lg:pl-48" },
] as const

const DLT_READY = [
  "Your business registration proof, such as a Certificate of Incorporation or Partnership Deed",
  "Your GSTIN certificate",
  "The business PAN card",
  "A letter naming your authorised representative, with that person’s ID",
  "A six-letter sender ID that matches your brand",
  "The wording of each message you plan to send",
] as const

export default function BulkSmsPage() {
  return (
    <>
      <ProductServiceJsonLd
        name="Bulk SMS India"
        description="DLT-compliant bulk SMS with smart route failover, AI-powered routing, wrong-number detection and real-time delivery reports for Indian businesses."
        path="/products/bulk-sms"
        category="Bulk SMS marketing and notifications"
      />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Bulk SMS", path: "/products/bulk-sms" },
        ]}
      />      <SiteHeader />
      <main>
        <ProductHero
          compact
          eyebrow="Bulk SMS"
          title={<>Bulk SMS service in India, with DLT registration help</>}
          subtitle="Send promotional, transactional and service SMS to customers on Jio, Airtel, Vi and BSNL. We help with DLT registration, and you see a delivery report for every campaign."
          primaryCta={{ label: "Start your trial", href: "/signup/" }}
          secondaryCta={{ label: "Book a demo", href: "/company/contact/" }}
          trustBar={[
            { icon: Zap, label: "Real-time delivery reports" },
            { icon: ShieldCheck, label: "Smart route failover" },
            { icon: ShieldCheck, label: "DLT-compliant templates" },
            { icon: Languages, label: "10+ Indian languages (Unicode)" },
          ]}
          visual={<BulkSmsVisual />}
        />

        <CapabilityGrid
          eyebrow="Capabilities"
          title="Built so more of your messages actually arrive"
          subtitle="Four systems that quietly protect your delivery rate — turned on by default for every tier."
          items={[
            {
              icon: SplitSquareHorizontal,
              title: "Smart route failover",
              body: "Primary carrier slows down or fails? Traffic automatically switches to a backup route in real time, keeping your delivery rate high even during peak hours like festival sales.",
            },
            {
              icon: Search,
              title: "Wrong-number detection",
              body: "Invalid numbers are flagged before send, so your credits aren't wasted on numbers that will never receive.",
            },
            {
              icon: RefreshCw,
              title: "Failed-campaign resend",
              body: "Messages that fail on the primary route are automatically retried on an alternate route.",
            },
            {
              icon: Waypoints,
              title: "Real-time analytics",
              body: "Live delivery feed during sends. Per-carrier breakdown. Click tracking on links. Export reports for stakeholders in one click.",
            },
          ]}
        />

        <HowItWorks
          eyebrow="How it works"
          title="From signup to your first campaign"
          subtitle="DLT registration support is included — our team handles the portal dance across Jio, Airtel, Vi and BSNL."
          steps={[
            {
              title: "Sign up free",
              body: "Create your account and start your trial to test every feature.",
            },
            {
              title: "Register your DLT entity",
              body: "Add your DLT-approved entity and upload your PE certificate. Our team helps across every major operator portal.",
            },
            {
              title: "Upload, template, send",
              body: "Import your CSV, choose a DLT-approved template, schedule or send immediately.",
            },
            {
              title: "Watch live, optimise, repeat",
              body: "Real-time delivery reports. Per-carrier breakdown. Click tracking. Export for stakeholders.",
            },
          ]}
        />

        <Section>
          <SectionHeader
            eyebrow="Message types"
            title="Promotional, service or transactional SMS: which are you sending?"
            subtitle="The type decides who can receive the message and which DLT template it needs. The messages below are examples."
          />
          <ul className="mt-10 space-y-10">
            {MESSAGE_TYPES.map((m) => (
              <li key={m.name} className={m.indent}>
                <h3 className="text-sm font-semibold text-primary">{m.name}</h3>
                <p className="mt-2 max-w-2xl text-balance text-xl font-medium leading-snug text-foreground sm:text-2xl">
                  &ldquo;{m.sample}&rdquo;
                </p>
                <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">{m.rule}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted">
          <SectionHeader
            eyebrow="DLT checklist"
            title="What to keep ready for DLT registration"
            subtitle="Gathering these first saves rejected applications. Operators can ask for more."
          />
          <ol className="mt-8 list-decimal gap-x-16 pl-5 text-[15px] leading-relaxed text-foreground marker:font-semibold marker:text-primary sm:columns-2">
            {DLT_READY.map((item) => (
              <li key={item} className="mb-4 break-inside-avoid pl-2">{item}</li>
            ))}
          </ol>
          <p className="mt-4 text-[14.5px] text-muted-foreground">
            The full steps are in our{" "}
            <a href="/blog/dlt-registration-guide/" className="font-medium text-primary underline underline-offset-4">
              DLT registration guide
            </a>
            .
          </p>
        </Section>

        <DeepDiveFeatures
          eyebrow="Under the hood"
          title="Three things that make Indian SMS actually work at scale"
          items={[
            {
              title: "DLT in the dashboard, not outside it",
              body: "Every step of DLT compliance — entity registration, Sender ID approval, template submission and PE-TM binding — is tracked inside your SMSLocal dashboard. You don't have to juggle tabs between Jio's DLT portal, Airtel's, and ours. We handle the portal dance for you and surface approvals in one status view.",
              image: "/products/bulk-sms-dlt-compliance-dashboard.png",
              imageAlt:
                "SMSLocal dashboard showing DLT compliance status — entity registration, Sender ID approval and template submission tracked across Jio, Airtel, Vi and BSNL in one view.",
            },
            {
              title: "10+ Indian languages, one Unicode engine",
              body: "Send SMS in Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia and more. Unicode support is built in, character counts are calculated correctly, and regional-language templates are approved through the same DLT flow.",
              image: "/products/bulk-sms-indian-language-unicode-sms.png",
              imageAlt:
                "Bulk SMS composer rendering regional-language messages in Hindi, Tamil and Telugu with a live Unicode character count on the SMSLocal platform.",
              href: "/long-sms-messages/",
              linkLabel: "How long SMS messages are billed",
            },
            {
              title: "Built for Indian scale, not global dashboards",
              body: "We're not a US or European platform adapted for India — we're built for India from day one. Direct operator connections with every major Indian telecom, TRAI time windows enforced automatically, and regional-language rendering tested on popular Indian handsets.",
              image: "/products/bulk-sms-built-for-indian-scale.png",
              imageAlt:
                "SMSLocal's India-first bulk SMS infrastructure with direct operator connections to Jio, Airtel, Vi and BSNL and automatic TRAI time-window enforcement.",
            },
          ]}
        />

        <ProductEditorialBand
          layout="split"
          src="/products/bulk-sms-delivery-reports-dashboard.png"
          imageWidth={1400}
          imageHeight={500}
          alt="SMSLocal bulk SMS delivery dashboard showing every send, real-time delivery receipts, per-carrier breakdown and automatic retries in a single view."
          eyebrow="Built for scale"
          headline="Every send, every delivery receipt, every retry — in one view."
          caption="Teams sending large campaigns need to see what shipped, what bounced, and what&apos;s still in the queue without opening five tools."
        />

        <UseCasesGrid
          eyebrow="Use cases"
          title="What Indian businesses send with Bulk SMS"
          subtitle="Every industry has its own delivery profile — explore the playbooks."
          items={[
            { industry: "E-commerce", use: "Order confirmations, cart recovery, festive sales", icon: ShoppingBag, href: "/solutions/ecommerce/" },
            { industry: "Banking & Fintech", use: "Transaction alerts, account notifications", icon: Building2, href: "/solutions/banking-fintech/" },
            { industry: "Healthcare", use: "Appointment reminders, lab results, prescription refills", icon: HeartPulse, href: "/solutions/healthcare/" },
            { industry: "Education", use: "Fee reminders, results, exam schedules", icon: GraduationCap, href: "/solutions/education/" },
            { industry: "Logistics", use: "Dispatch alerts, delivery OTPs", icon: Truck, href: "/solutions/logistics/" },
            { industry: "Real Estate", use: "Listing alerts, open-house invites", icon: Home, href: "/solutions/real-estate/" },
          ]}
        />

        <Section>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <SectionHeader
              eyebrow="Before you choose"
              title="How to choose a bulk SMS service provider in India"
              subtitle="Five things to ask any provider, and how SMSLocal handles each one."
            />
            <dl className="divide-y divide-border border-y border-border">
              {CHOOSING.map((c) => (
                <div key={c.ask} className="space-y-1.5 py-5">
                  <dt className="text-[15px] font-semibold text-foreground">{c.ask}</dt>
                  <dd className="text-[14.5px] leading-relaxed text-muted-foreground">{c.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <TechnicalBlock
          eyebrow="For developers"
          title="Drop-in REST API, six SDKs, webhook DLRs"
          subtitle="Sandbox mode for free testing. Full delivery receipts for every message."
          items={[
            { label: "Endpoint", value: "GET /api/smsapi" },
            { label: "Authentication", value: "API key" },
            { label: "SDKs", value: "PHP · Java · Python · Node.js · C# · JavaScript" },
            { label: "Webhooks", value: "Delivery receipts in real time" },
            { label: "Sandbox", value: "Free mock route for integration testing" },
            { label: "Docs", value: "/developers/api-docs" },
          ]}
          cta={{ label: "View API docs", href: "/developers/api-docs/" }}
        />

        <Faq
          eyebrow="FAQs"
          title="Bulk SMS — the common questions"
          schemaPath="/products/bulk-sms"
          items={[
            { q: "Do I need DLT registration to send bulk SMS in India?", a: "Yes — DLT is mandatory under TRAI rules. Our team helps you register across every operator." },
            { q: "What's the difference between promotional, transactional and service SMS?", a: "Promotional SMS carries offers and ads, and does not reach people who have blocked promotions. Transactional SMS covers OTPs and alerts such as bank transaction messages. Service SMS covers updates a customer expects, like order, delivery or booking confirmations. Each type needs its own DLT-approved template." },
            { q: "Can I send promotional SMS to DND numbers?", a: "Only with the customer's explicit digital consent. Without it, promotional SMS goes only to customers who have not blocked promotions, between 9 AM and 9 PM IST. Transactional and service SMS are not blocked by DND and are not limited to those hours." },
            { q: "Can I send transactional SMS and OTPs from my own app?", a: "Yes. The REST API sends SMS from your own software using your DLT-approved templates, and webhooks return a delivery receipt for every message. For login and payment codes, see the OTP SMS API." },
            { q: "Can I send SMS in Hindi, Tamil, or other Indian languages?", a: "Yes. Unicode is built in; 10+ Indian scripts are supported." },
            { q: "Can I schedule a campaign?", a: "Yes. Upload your list, choose an approved template, and send it now or schedule it for later." },
            { q: "What reports do I get?", a: "A live delivery feed while a campaign sends, a breakdown by operator, click tracking on links, and reports you can export." },
            { q: "What happens to numbers that are wrong or fail?", a: "Invalid numbers are flagged before you send, and messages that fail on the main route are retried on a backup route." },
          ]}
        />

        <CompareLinks
          title="Comparing bulk SMS providers?"
          subtitle="Side-by-side looks at SMSLocal and other SMS providers used in India."
          links={[
            { href: "/compare/smslocal-vs-msg91/", label: "SMSLocal vs MSG91" },
            { href: "/compare/smslocal-vs-fast2sms/", label: "SMSLocal vs Fast2SMS" },
            { href: "/compare/smslocal-vs-textlocal/", label: "SMSLocal vs Textlocal" },
            { href: "/compare/smslocal-vs-twilio/", label: "SMSLocal vs Twilio" },
          ]}
        />

        <RelatedContent path="/products/bulk-sms" />

        <ProductFinalCta
          title="Ready to send?"
          subtitle="Create your account and send your first campaign. DLT registration support included."
          primaryCta={{ label: "Start your trial", href: "/signup/" }}
          secondaryCta={{ label: "Book a demo", href: "/company/contact/" }}
        />
      </main>
      <SiteFooter />
    </>
  )
}
