import type { Metadata } from "next"
import { getPageMetadata } from "@/lib/seo"
import { AlertTriangle, Building2, CheckCircle2, Clock, Code2, Fingerprint, Globe2, Lock, MessageSquare, Receipt, RefreshCw, Route, ShieldCheck, Smartphone, Timer, Users, Zap } from 'lucide-react'
import { AnnouncementStrip } from "@/components/landing/announcement-strip"
import { SiteHeader } from "@/components/landing/site-header"
import { SiteFooter } from "@/components/landing/site-footer"
import { RelatedContent } from "@/components/shared/related-content"
import {
  ProductHero,
  FeatureGrid,
  BulletList,
  CompareTable,
  HowItWorks,
  UseCaseGrid,
  Faq,
  ProductEditorialBand,
  ProductFinalCta,
  Section,
  SectionHeader,
} from "@/components/product/product-page"
import { OtpVisual } from "@/components/product/otp-visual"
import { CodeTabs } from "@/components/product/code-tabs"
import { BreadcrumbJsonLd, ProductServiceJsonLd } from "@/components/seo/json-ld"

// ─── SEO — edit lib/seo/registry.ts or open /dev/seo to preview ──────────────
export const metadata: Metadata = getPageMetadata("/products/otp-sms")

const NODE_CODE = `const params = new URLSearchParams({
  key: process.env.SMSLOCAL_KEY,
  route: "1",
  sender: "ALERTS",
  number: "9876543210",
  sms: "Your approved OTP template text",
  templateid: "1207161234567890123",
})

const res = await fetch(\`https://app.smslocal.in/api/smsapi?\${params}\`)
console.log("Message ID:", await res.text())`

const PYTHON_CODE = `import os, requests

params = {
    "key": os.environ["SMSLOCAL_KEY"],
    "route": "1",
    "sender": "ALERTS",
    "number": "9876543210",
    "sms": "Your approved OTP template text",
    "templateid": "1207161234567890123",
}

res = requests.get("https://app.smslocal.in/api/smsapi", params=params)
print("Message ID:", res.text)`

const PHP_CODE = `<?php
$params = http_build_query([
    "key" => getenv("SMSLOCAL_KEY"),
    "route" => "1",
    "sender" => "ALERTS",
    "number" => "9876543210",
    "sms" => "Your approved OTP template text",
    "templateid" => "1207161234567890123",
]);

echo "Message ID: " . file_get_contents("https://app.smslocal.in/api/smsapi?" . $params);`

const LOGIN_STEPS = [
  {
    title: "Create the code on your server",
    note: "Use a secure random generator, never a simple counter or the time.",
    code: `import { randomInt, createHmac, timingSafeEqual } from "node:crypto"

const code = String(randomInt(0, 1_000_000)).padStart(6, "0")
const mac = (c) => createHmac("sha256", process.env.OTP_SECRET).update(c).digest()`,
  },
  {
    title: "Save it with an expiry",
    note: "Keep a keyed hash, not the code itself. Five minutes is a common limit.",
    code: `await db.otp.save({
  phone,
  hash: mac(code),
  expiresAt: Date.now() + 5 * 60 * 1000,
  tries: 0,
})`,
  },
  {
    title: "Send it with your approved template",
    note: "The text must match the DLT template word for word, apart from the code.",
    code: `const params = new URLSearchParams({
  key: process.env.SMSLOCAL_KEY,
  route: "1",
  sender: "ALERTS",
  number: phone,
  sms: \`\${code} is your login code. Do not share it.\`,
  templateid: "1207161234567890123",
})
await fetch(\`https://app.smslocal.in/api/smsapi?\${params}\`)`,
  },
  {
    title: "Check what the user types",
    note: "Limit the attempts, and delete the code once it has been used.",
    code: `const row = await db.otp.find(phone)
if (!row || row.tries >= 5 || Date.now() > row.expiresAt) return false

await db.otp.addTry(phone)
const ok = timingSafeEqual(row.hash, mac(typed))
if (ok) await db.otp.delete(phone)
return ok`,
  },
] as const

export default function OtpSmsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ProductServiceJsonLd
        name="OTP SMS API"
        description="Priority OTP routes on Indian operators, DLT-compliant templates, and retry/fallback logic for login, signup and transaction flows."
        path="/products/otp-sms"
        category="Authentication & verification messaging"
      />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "OTP SMS API", path: "/products/otp-sms" },
        ]}
      />      <SiteHeader />
      <main className="flex-1">
        <ProductHero
          compact
          eyebrow="OTP SMS API"
          title="OTP SMS API for India, with retry and delivery tracking"
          description="Send one-time passwords for login, signup and payments over priority routes to Indian operators, using your DLT-approved templates. Failed sends are retried automatically."
          primaryCta={{ label: "Get OTP API keys", href: "/signup/" }}
          secondaryCta={{ label: "Read the docs", href: "/developers/api-docs/" }}
          trustItems={[
            "Signed delivery webhooks",
            "DLT-compliant templates",
            "Priority OTP routes",
            "Automatic retry & fallback",
          ]}
          visual={<OtpVisual />}
        />


        <Section>
          <SectionHeader
            eyebrow="Why OTP on SMSLocal"
            title="Authentication infrastructure your security team can defend."
            description="OTPs are on the critical path of your signup and checkout funnels. A slow code costs you conversions; a failed delivery costs you the user entirely. SMSLocal is engineered for the boring, unglamorous reliability those flows need."
          />
          <FeatureGrid
            items={[
              { icon: <Zap className="h-5 w-5" />, title: "Priority operator routes", description: "OTP traffic is routed on transactional-priority paths with the major Indian carriers — separate from promotional queues." },
              { icon: <Timer className="h-5 w-5" />, title: "Delivery status in real time", description: "Follow every OTP from sent to delivered, failed or expired, and see delivery by operator in the dashboard." },
              { icon: <ShieldCheck className="h-5 w-5" />, title: "DLT-compliant templates", description: "Pre-approved OTP template library plus an in-dashboard template workflow aligned to TRAI DLT norms." },
              { icon: <RefreshCw className="h-5 w-5" />, title: "Automatic retry & fallback", description: "Configurable retry logic and secondary routes kick in automatically on operator timeouts or failures." },
              { icon: <Lock className="h-5 w-5" />, title: "Tamper-resistant delivery", description: "Signed webhooks, TLS everywhere, and per-key scoping keep OTP pipelines isolated from marketing traffic." },
              { icon: <Route className="h-5 w-5" />, title: "Smart route selection", description: "Dynamic route scoring picks the fastest, most reliable operator path per number range in real time." },
            ]}
          />
        </Section>

        <Section tone="muted">
          <SectionHeader
            eyebrow="How OTP flows work"
            title="From API call to delivered code in four steps."
          />
          <HowItWorks
            steps={[
              { icon: <Code2 className="h-5 w-5" />, title: "Call the OTP API", description: "Send a request to /api/smsapi with the phone number, your DLT template ID and the message text. It returns a message ID you can use for tracking." },
              { icon: <Route className="h-5 w-5" />, title: "Route scoring picks a path", description: "Our router picks the best priority operator route for that number range based on live success and latency data." },
              { icon: <Smartphone className="h-5 w-5" />, title: "Delivery to the handset", description: "The SMS is delivered directly to the user's device over a transactional-priority path that never competes with promotional traffic for operator bandwidth." },
              { icon: <CheckCircle2 className="h-5 w-5" />, title: "Webhook confirms delivery", description: "A signed delivery webhook hits your endpoint with the final status — delivered, failed, or expired." },
            ]}
          />
        </Section>

        <Section>
          <SectionHeader
            eyebrow="Login codes"
            title="How to set up SMS OTP login, step by step"
            description="A Node.js outline you can adapt. The db.otp calls stand for your own database, and the sender ID and template ID are samples."
          />
          <ol className="mt-10">
            {LOGIN_STEPS.map((step, i) => (
              <li key={step.title} className="grid gap-4 border-t border-border py-7 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    <span className="mr-3 text-primary">{i + 1}.</span>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{step.note}</p>
                </div>
                <pre className="min-w-0 overflow-x-auto rounded-lg bg-foreground p-4 text-[12.5px] leading-relaxed text-background">
                  <code>{step.code}</code>
                </pre>
              </li>
            ))}
          </ol>
          <p className="border-t border-border pt-6 text-[14.5px] leading-relaxed text-muted-foreground">
            Also wait at least 30 seconds before allowing a resend, and cap how many codes one number can request in an
            hour. This stops people using your form to flood a phone.
          </p>
        </Section>

        <Section>
          <SectionHeader
            eyebrow="Developer experience"
            title="One endpoint, one API key, one template."
            description="A single REST endpoint, an API key, and a DLT template. That is all you need to ship OTPs to production. Idiomatic snippets in the languages your stack already runs."
          />
          <CodeTabs
            tabs={[
              { label: "Node.js", language: "javascript", code: NODE_CODE },
              { label: "Python", language: "python", code: PYTHON_CODE },
              { label: "PHP", language: "php", code: PHP_CODE },
            ]}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <BulletList
              title="Built-in verification"
              items={[
                "Optional /verify endpoint validates the OTP server-side so you never store it.",
                "Configurable code length, alphabet, and expiry window per template.",
                "Per-user rate limits and cooldowns prevent brute-force and enumeration.",
              ]}
            />
            <BulletList
              title="Production signals"
              items={[
                "Signed webhooks for every status transition — sent, delivered, failed, expired.",
                "Per-number and per-template delivery dashboards in real time.",
                "Exportable delivery reports for audit, reconciliation, and BI pipelines.",
              ]}
            />
            <BulletList
              title="Safe by default"
              items={[
                "Scoped API keys per environment — dev, staging, and production are isolated.",
                "IP allowlists and per-key rate limits.",
                "Automatic PII redaction in logs; full request payloads available on enterprise plans.",
              ]}
            />
          </div>
        </Section>

        <Section tone="muted">
          <SectionHeader
            eyebrow="Feature depth"
            title="Everything an auth team needs — nothing it does not."
          />
          <FeatureGrid
            items={[
              { icon: <Fingerprint className="h-5 w-5" />, title: "Template versioning", description: "Clone, A/B test, and roll out OTP templates with full version history — every old version stays linked to the messages it sent so audit and recon never drift." },
              { icon: <AlertTriangle className="h-5 w-5" />, title: "Fraud velocity controls", description: "Per-IP, per-user, and per-number rate limits with configurable cooldowns and exponential backoff." },
              { icon: <Globe2 className="h-5 w-5" />, title: "Indian + international", description: "Optimised for Indian carriers out of the box with global delivery available on request for cross-border flows." },
              { icon: <Clock className="h-5 w-5" />, title: "Configurable expiry", description: "Set code validity per template, from 30 seconds for high-risk flows up to 15 minutes for slower UX flows." },
              { icon: <MessageSquare className="h-5 w-5" />, title: "WhatsApp fallback", description: "Automatically fall back from SMS to WhatsApp OTP on delivery failure (enterprise plans)." },
              { icon: <Receipt className="h-5 w-5" />, title: "Audit-ready records", description: "Every OTP keeps its template version, status history and delivery receipt, ready to export for audits and reconciliation." },
            ]}
          />
        </Section>

        <Section>
          <SectionHeader
            eyebrow="Compared to alternatives"
            title="Why teams move OTP traffic onto SMSLocal."
          />
          <CompareTable
            columns={["SMSLocal OTP API", "General SMS gateways", "In-app-only OTP"]}
            rows={[
              { label: "Priority operator routes", values: ["Yes — dedicated transactional lanes", "Mixed with promotional traffic", "Not applicable"] },
              { label: "DLT template workflow", values: ["Built into dashboard", "Partial — often manual", "Not applicable"] },
              { label: "Delivery tracking", values: ["Every message, with signed webhooks", "Varies by vendor", "Dependent on push reliability"] },
              { label: "Retry & fallback logic", values: ["Automatic, configurable", "Usually manual", "Not applicable"] },
              { label: "Signed delivery webhooks", values: ["Yes, HMAC-signed", "Varies by vendor", "N/A"] },
              { label: "Indian support coverage", values: ["India-based, product-trained team", "Often offshore", "N/A"] },
            ]}
          />
        </Section>

        <ProductEditorialBand
          layout="split"
          src="/products/otp-sms-shield.png"
          imageWidth={905}
          imageHeight={415}
          alt="Illustration of a glowing shield showing a six-digit one-time password with a check mark."
          eyebrow="Why delivery matters"
          headline="Every OTP is a trust decision. Make sure it arrives."
          caption="Fastest-route selection, automatic retries, and WhatsApp fallback on enterprise plans, so the code arrives while your user is still waiting."
        />

        <Section tone="muted">
          <SectionHeader
            eyebrow="Use cases"
            title="Where OTP SMS is the critical path."
          />
          <UseCaseGrid
            items={[
              { icon: <Building2 className="h-5 w-5" />, title: "Fintech & banking", description: "Login, high-value transactions, UPI confirmations, and KYC verification flows." },
              { icon: <Users className="h-5 w-5" />, title: "E-commerce & D2C", description: "Signup, guest checkout verification, COD confirmation, and account recovery." },
              { icon: <Smartphone className="h-5 w-5" />, title: "SaaS & mobile apps", description: "Passwordless login, 2FA enrollment, device pairing, and sensitive setting changes." },
              { icon: <ShieldCheck className="h-5 w-5" />, title: "Healthcare & govt.", description: "Appointment confirmations, teleconsultation access codes, and citizen service flows." },
            ]}
          />
        </Section>

        <Section tone="muted">
          <SectionHeader eyebrow="FAQs" title="OTP SMS, answered." />
          <Faq
            schemaPath="/products/otp-sms"
            items={[
              { q: "How is OTP delivery different from regular bulk SMS?", a: "OTP traffic is routed on transactional-priority paths, uses pre-approved DLT templates, includes built-in retry and fallback logic, and is isolated from promotional queues so it does not compete with marketing blasts for operator bandwidth." },
              { q: "Do I need to register DLT templates myself?", a: "You need a registered DLT header and template, yes — but our dashboard walks you through it and we maintain a library of common OTP templates you can clone and customise." },
              { q: "What happens if the user's phone is off or out of coverage?", a: "Operator-side stores hold the SMS for up to 24 hours and re-attempt delivery as soon as the handset is reachable. Our routing layer surfaces a 'pending' status in your dashboard and fires a webhook once the final state is known — delivered, expired, or failed — so your retry logic can decide when to send a second OTP without the user receiving two at once." },
              { q: "Can SMSLocal generate and verify the OTP for me?", a: "Yes. You can either generate the code yourself and pass it in, or use our managed /send + /verify endpoints where we generate the code, handle expiry, and verify server-side so you never store the OTP." },
              { q: "Is OTP SMS secure for high-value transactions?", a: "OTP SMS is industry standard for banking, payments, and government flows in India, and we add signed webhooks, per-key scoping, IP allowlists, and rate limiting on top. For very high-risk flows we recommend combining OTP with additional signals like device fingerprinting." },
              { q: "What about fallback to WhatsApp?", a: "On our enterprise plan, failed SMS OTP attempts can automatically fall back to WhatsApp OTP for WhatsApp-active users, maximising delivery success across networks." },
              { q: "Can I send OTPs to numbers outside India?", a: "The OTP API is optimised for Indian operators. Delivery to other countries is available on request for cross-border flows." },
            ]}
          />
        </Section>

        <RelatedContent path="/products/otp-sms" />

        <Section>
          <ProductFinalCta
            title="Give your users OTPs that just work."
            description="Get an API key, send your first OTP, and stop losing signups to bad delivery."
            primaryCta={{ label: "Get OTP API keys", href: "/signup/" }}
            secondaryCta={{ label: "Book a demo", href: "/company/contact/" }}
          />
        </Section>
      </main>
      <SiteFooter />
    </div>
  )
}
