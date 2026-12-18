import {
  A,
  BlogFigure,
  Callout,
  FigureTable,
  H2,
  H3,
  InlineCode,
  LI,
  Lead,
  P,
  Strong,
  UL,
} from "@/components/blog/blog-prose"
import { BlogFaq } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"
import { CodeTabs } from "@/components/product/code-tabs"

const FAQ_ITEMS = [
  {
    q: "What is a bulk SMS service API?",
    a: (
      <>
        A bulk SMS service API is a set of HTTP endpoints that let your application send SMS to
        one or thousands of recipients programmatically, instead of through a web dashboard.
        You make a request with the recipient numbers, message content (matched to an approved
        DLT template in India), and sender ID, and the API queues, routes, and reports delivery
        back to you — usually via webhook.
      </>
    ),
  },
  {
    q: "Do I need DLT registration to use a bulk SMS API?",
    a: (
      <>
        Yes, for any SMS sent to Indian numbers. TRAI requires every sender to register a
        Principal Entity, a Sender ID (Header), and each message template on the DLT platform
        before the API will accept a send request. Without an approved template ID, the API call
        succeeds but the operator drops the message. See our{" "}
        <A href="/blog/dlt-registration-guide/">DLT registration guide</A> for the full process.
      </>
    ),
  },
  {
    q: "What's the difference between a bulk SMS API and a web dashboard?",
    a: (
      <>
        A dashboard is a browser UI for uploading a contact list and clicking send — good for
        one-off campaigns run by a non-technical team. An API is code-driven: your product
        triggers sends automatically (order confirmations, OTPs, alerts) without a human in the
        loop, and can handle far higher volume with programmatic retry and reporting logic.
      </>
    ),
  },
  {
    q: "How much does a bulk SMS API cost in India?",
    a: (
      <>
        Typically ₹0.09–₹0.30 per SMS depending on route (transactional vs. promotional),
        message encoding, and volume tier — see the{" "}
        <A href="/company/contact/">current SMSLocal rate card</A> for exact tiers. There's usually no
        separate charge for API access itself; you pay per message sent.
      </>
    ),
  },
  {
    q: "Can I test a bulk SMS API before paying?",
    a: (
      <>
        Yes. SMSLocal gives every new account sandbox access to send real
        test messages before you commit to a paid top-up — no credit card required to start.
      </>
    ),
  },
  {
    q: "What should I look for when choosing a bulk SMS API provider?",
    a: (
      <>
        Four things matter most: DLT onboarding support (do they help you register, or leave you
        to TRAI's portal alone), direct operator connectivity vs. reseller routes (affects
        delivery speed and reliability), real per-message delivery receipts via webhook, and
        transparent per-segment pricing with no hidden platform fee.
      </>
    ),
  },
]

export default function BulkSmsServiceApiPost() {
  return (
    <>
      <Lead>
        A bulk SMS service API lets your application send DLT-compliant SMS to any volume of
        recipients with a single HTTP call — no dashboard, no manual upload. This guide covers
        what the API actually does, the DLT requirements every Indian sender must meet, a working
        code example, and what separates a reliable provider from a risky one.
      </Lead>

      <H2 id="what-is-a-bulk-sms-api">What a bulk SMS service API actually does</H2>
      <P>
        At its core, a bulk SMS API is a request/response contract: you send an HTTP request with
        the recipient number(s), the message content, your registered sender ID, and (in India) a
        DLT template ID. The provider's platform validates the request, routes it to the
        recipient's carrier, and returns a message ID you can use to track delivery status.
      </P>
      <P>
        The word &ldquo;bulk&rdquo; just means the same endpoint accepts one recipient or
        thousands in a single call — the API doesn&apos;t change, only the size of the recipient
        array. If you would rather upload a list than write code, see our{" "}
        <A href="/products/bulk-sms/">bulk SMS service</A>; for login codes, see the{" "}
        <A href="/products/otp-sms/">OTP SMS API</A>.
      </P>

      <BlogFigure
        src="/blog/web-to-sms-dashboard-no-code.webp"
        alt="Screenshot of a bulk SMS campaign interface showing recipient upload, template selection, scheduling, and a live delivery report with DND-filtered numbers highlighted."
        caption="Whether you send through a dashboard or call the API directly, the same DLT template, delivery-report, and DND-filtering rules apply underneath."
      />

      <H2 id="how-it-works">How a send actually works, end to end</H2>
      <UL>
        <LI>
          <Strong>1. Authenticate.</Strong> Every request carries an API key tied to your account,
          sent either as a header or as a request parameter; SMSLocal takes it as the <code>key</code> parameter.
        </LI>
        <LI>
          <Strong>2. Match a DLT template.</Strong> Your message text must match a pre-approved
          template byte-for-byte (with variables substituted in the approved positions) — this is
          checked before the request reaches the carrier.
        </LI>
        <LI>
          <Strong>3. Route and send.</Strong> The platform picks the fastest available carrier
          route for the destination network and dispatches the message.
        </LI>
        <LI>
          <Strong>4. Delivery report.</Strong> The API returns a message ID immediately; the final
          delivered/failed status arrives moments later via a delivery-report webhook or a status
          endpoint you poll.
        </LI>
      </UL>

      <H2 id="dlt-requirement">The DLT requirement (India-specific)</H2>
      <P>
        Every business SMS sent to an Indian number — transactional or promotional — must
        originate from a registered DLT Sender ID and match an approved content template. This is
        a TRAI rule enforced at the carrier level, not something any provider can bypass. An API
        call with an unregistered template returns a success response from the platform but the
        message never reaches the recipient.
      </P>
      <FigureTable
        columns={["Step", "What it registers", "Typical approval time"]}
        rows={[
          ["Principal Entity (PE)", "Your business as a legal sender", "About 24 hours (up to 72)"],
          ["Sender ID (Header)", "The 6-letter name recipients see (e.g. SMSLCL)", "About 2 hours after PE (up to 24)"],
          ["Content Template", "The exact message text with variable slots", "About 4 hours (up to 48)"],
        ]}
        caption="All three must be approved before an API send request will actually deliver. Full walkthrough in the DLT registration guide."
      />
      <P>
        For the complete step-by-step process, document checklist, and common rejection reasons,
        see our <A href="/blog/dlt-registration-guide/">DLT registration guide</A>.
      </P>

      <H2 id="code-example">A working request example</H2>
      <P>
        Every bulk SMS API follows roughly the same shape: one HTTP request with your key, your
        approved sender ID, your approved template ID, the recipient, and the message text. With
        SMSLocal it is a single GET request to <InlineCode>/api/smsapi</InlineCode>:
      </P>
      <FigureTable
        columns={["Parameter", "Example value", "Notes"]}
        rows={[
          ["key", "YOUR_API_KEY", "Your account API key. Keep it in an environment variable, never in code you share"],
          ["route", "1", "Same value as in the API quickstart"],
          ["sender", "ALERTS", "Your approved 6-character DLT sender ID (header)"],
          ["number", "9876543210", "The recipient's mobile number"],
          ["sms", "Your approved template text", "Must match the approved DLT template, with the variables filled in"],
          ["templateid", "1207161234567890123", "The 19-digit ID of the approved DLT template"],
        ]}
      />
      <P>
        Here is the same request in cURL, Node.js, and Python. Replace the key, sender ID, and
        template ID with your own approved values:
      </P>
      <CodeTabs
        samples={[
          {
            label: "cURL",
            lang: "bash",
            code: `curl "https://app.smslocal.in/api/smsapi" \\
  --get \\
  --data-urlencode "key=$SMSLOCAL_KEY" \\
  --data-urlencode "route=1" \\
  --data-urlencode "sender=ALERTS" \\
  --data-urlencode "number=9876543210" \\
  --data-urlencode "sms=Your approved template text" \\
  --data-urlencode "templateid=1207161234567890123"`,
          },
          {
            label: "Node.js",
            lang: "js",
            code: `const params = new URLSearchParams({
  key: process.env.SMSLOCAL_KEY,
  route: "1",
  sender: "ALERTS",
  number: "9876543210",
  sms: "Your approved template text",
  templateid: "1207161234567890123",
})

const res = await fetch(\`https://app.smslocal.in/api/smsapi?\${params}\`)
console.log("Message ID:", await res.text())`,
          },
          {
            label: "Python",
            lang: "python",
            code: `import os, requests

params = {
    "key": os.environ["SMSLOCAL_KEY"],
    "route": "1",
    "sender": "ALERTS",
    "number": "9876543210",
    "sms": "Your approved template text",
    "templateid": "1207161234567890123",
}

res = requests.get("https://app.smslocal.in/api/smsapi", params=params, timeout=10)
print("Message ID:", res.text.strip())`,
          },
        ]}
      />
      <P>
        The call returns a message ID. Pass it to <InlineCode>/api/dlrapi</InlineCode> to check
        delivery status. See the <A href="/developers/quickstart/">API quickstart</A> for the full
        step-by-step setup and the <A href="/developers/sms-api/">SMS API reference</A> for every
        endpoint.
      </P>

      <BlogFigure
        src="/blog/business-sms-web-dashboard-no-phone.webp"
        alt="A web dashboard showing a shared team inbox of SMS conversations with delivery-status indicators, illustrating API-driven business SMS without a physical phone in the loop."
        caption="API-driven sends land the same delivery-report data you'd see in a dashboard — the difference is your code triggers it instead of a person clicking send."
      />

      <H2 id="choosing-a-provider">How to choose a bulk SMS API provider</H2>
      <P>
        Pricing per SMS is the most visible number, but it's rarely the deciding factor once you
        compare providers seriously. These matter more in practice:
      </P>
      <UL>
        <LI>
          <Strong>DLT onboarding help.</Strong> Some providers walk you through Entity, Header,
          and Template registration; others hand you a TRAI portal link and leave you to it.
        </LI>
        <LI>
          <Strong>Direct operator routes vs. resold routes.</Strong> Direct connectivity to Jio,
          Airtel, Vi, and BSNL is faster and more reliable than routes resold through an
          intermediary aggregator.
        </LI>
        <LI>
          <Strong>Real delivery receipts.</Strong> A webhook or endpoint that reports
          delivered/failed per message, not just an "accepted" response at send time.
        </LI>
        <LI>
          <Strong>Transparent pricing.</Strong> A published per-segment rate card with no hidden
          monthly platform fee layered on top.
        </LI>
      </UL>
      <P>
        See our full <A href="/company/contact/">pricing breakdown</A> or read how SMSLocal compares to{" "}
        <A href="/compare/smslocal-vs-msg91/">MSG91</A> and{" "}
        <A href="/compare/smslocal-vs-fast2sms/">Fast2SMS</A> on API depth and route quality.
      </P>

      <Callout variant="tip" title="Test before you commit">
        SMSLocal gives every new account <Strong>full API sandbox</Strong>
        access — enough to send real test messages and see actual delivery receipts before your
        first paid top-up.
      </Callout>

      <BlogInlineCta
        title="Send your first bulk SMS via API today"
        body="DLT-compliant sender ID, direct operator routes, real delivery receipts, and a REST API with a free sandbox."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq items={FAQ_ITEMS} />
    </>
  )
}
