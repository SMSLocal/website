import {
  A,
  Callout,
  FigureTable,
  H2,
  H3,
  InlineCode,
  LI,
  Lead,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/blog-prose"
import { BlogFaq, BlogFaqItem } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"

export default function DndServicesPost() {
  return (
    <>
      <Lead>
        If your business sends SMS in India, a customer&apos;s DND choice, their consent and your DLT
        registration decide which messages can reach them. This guide explains what DND means for
        senders, how the checks work, and how to stay within the rules.
      </Lead>

      <Callout variant="info" title="Written for senders, not consumers">
        Looking for how to activate DND on your personal number? Read{" "}
        <A href="/blog/dnd-means/">DND means: the consumer guide</A>. This post is for founders,
        marketers, and developers planning SMS campaigns to Indian numbers. If you landed here
        searching for SMS bombers, read{" "}
        <A href="/resources/tools/sms-bomber/">what the law says about SMS bombing</A> and what to
        use instead.
      </Callout>

      <H2 id="what-it-means-for-senders">What DND means for you as a sender</H2>
      <P>
        The <Strong>National Customer Preference Register (NCPR)</Strong> records which mobile
        users have blocked promotional messages. As a sender you do not download it or filter your
        list against it yourself. Your telecom access provider checks each commercial message
        against the recipient&apos;s preference and consent when you send it.
      </P>
      <P>
        If you send anyway, the message is not delivered. If an investigation finds you were
        sending unsolicited commercial messages, TRAI&apos;s rules bar your outgoing services for 15
        days on a first violation, and disconnect all your telecom resources for a year and
        blacklist you on a second. The exception is explicit digital consent: a customer who gave
        it can receive your promotions even while DND is on.
      </P>

      <H2 id="how-scrubbing-works">How scrubbing actually works</H2>
      <P>
        Checking a message against preferences is called scrubbing. It runs on the operators&apos;
        DLT (distributed ledger) system, after you submit a message:
      </P>
      <OL>
        <LI>
          <Strong>Registration check.</Strong> Your business, sender ID and message template must
          be registered. A message that does not match an approved template does not go through.
        </LI>
        <LI>
          <Strong>Preference and consent check.</Strong> A promotional message to a number that has
          blocked it is not delivered, unless that customer has given you recorded consent.
        </LI>
      </OL>
      <Callout variant="warning" title="The check is not a safety net">
        Blocking at the operator does not excuse sending messages people did not ask for. If
        recipients complain, the penalties fall on <Strong>you</Strong> as the sender.
      </Callout>

      <H2 id="promotional-vs-transactional">Promotional vs. transactional — the DND boundary</H2>
      <P>
        DND only applies to <Strong>promotional</Strong> SMS. Transactional and service
        messages are exempt, so OTPs and delivery updates still reach every number. The challenge
        is that the category is determined by the <Strong>header you send from</Strong> and the{" "}
        <Strong>approved template body</Strong> — not by your intent.
      </P>
      <FigureTable
        columns={["Category", "Hits DND-activated numbers?", "Send window", "Header type"]}
        rows={[
          [<Strong key="t">Transactional</Strong>, "No (exempt)", "24×7", "Transactional header"],
          [
            <Strong key="si">Service-implicit</Strong>,
            "No (exempt)",
            "24×7",
            "Transactional header",
          ],
          [
            <Strong key="se">Service-explicit</Strong>,
            "Treated as promotional, sent on explicit consent",
            "9am–9pm IST",
            "Transactional or promotional",
          ],
          [
            <Strong key="p">Promotional</Strong>,
            "Yes (blocked)",
            "9am–9pm IST",
            "Promotional header only",
          ],
        ]}
        caption="Get the category wrong and your messages disappear silently."
      />
      <P>
        If you try to send a marketing offer through a transactional header, the template gets
        rejected during DLT approval. If it somehow gets through, the operator catches it at the
        gateway and suspends the header. There&apos;s no &quot;grey area&quot; — messages must
        match their header&apos;s declared category exactly.
      </P>

      <H2 id="how-to-check">How to check if a number is on DND</H2>
      <P>
        Senders do not get a copy of the register, so there is no list to check your contacts
        against before you send. What you can do:
      </P>
      <UL>
        <LI>
          <Strong>Read your delivery reports.</Strong> Send through a DLT-registered provider and
          look at which messages were not delivered, and why.
        </LI>
        <LI>
          <Strong>Keep your own opt-out list.</Strong> Remove anyone who tells you to stop.
        </LI>
        <LI>
          <Strong>Check your own number.</Strong> Mobile users can view or change their preference
          through their operator, the TRAI DND app or the 1909 service.
        </LI>
      </UL>

      <H2 id="send-windows">Send windows: when you can send what</H2>
      <P>
        TRAI restricts promotional SMS to a daily time window. Its September 2026 amendment says
        transactional and service messages have no time restriction, because they are time critical:
      </P>
      <UL>
        <LI>
          <Strong>Promotional:</Strong> 9am to 9pm IST only
        </LI>
        <LI>
          <Strong>Service-explicit:</Strong> 9am to 9pm IST only (TRAI now treats these as
          promotional messages sent on explicit consent)
        </LI>
        <LI>
          <Strong>Service-implicit:</Strong> 24×7, any time (delivery updates, warranty and recall
          notices, login OTPs)
        </LI>
        <LI>
          <Strong>Transactional:</Strong> 24×7, any time (transaction OTPs, payment alerts, refund
          updates)
        </LI>
      </UL>
      <Callout variant="tip" title="Your queue should know the clock">
        Don&apos;t send marketing SMS at 11pm and expect it to be held until morning: the
        message may not be delivered. Schedule campaigns inside the permitted hours.
      </Callout>

      <BlogInlineCta
        title="Send DND-compliant SMS in India"
        body="Send through registered sender IDs and approved templates, and review your delivery reports. Start your trial."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />
      <H2 id="consent">Consent: the other half of compliance</H2>
      <P>
        DND tells you <Strong>who</Strong> to skip. Consent tells you <Strong>who you&apos;re
        allowed to message in the first place</Strong>. Even if a number is not on DND, if you
        don&apos;t have documented consent for <A href="/blog/what-is-sms/">promotional SMS</A>,
        you&apos;re non-compliant.
      </P>
      <P>
        Consent for SMS has three attributes that every operator will ask for if a complaint is
        raised:
      </P>
      <OL>
        <LI>
          <Strong>Timestamp:</Strong> when did the user opt in?
        </LI>
        <LI>
          <Strong>Channel:</Strong> web form, in-app toggle, hard-copy signup, call recording?
        </LI>
        <LI>
          <Strong>Scope:</Strong> what exactly did they consent to? &quot;Marketing offers&quot;
          is not specific enough. &quot;Weekly offer emails and 2 SMS/month from Brand X&quot; is.
        </LI>
      </OL>

      <H2 id="penalties">What happens when you violate DND</H2>
      <FigureTable
        columns={["Violation", "First offence", "Repeat offence"]}
        rows={[
          [
            <Strong key="1">Sending unsolicited commercial messages, such as promotional SMS to a number that blocked it, without explicit consent</Strong>,
            "Outgoing services on all your telecom resources, including PRI and SIP trunks, are barred for 15 days",
            "All your telecom resources are disconnected for one year and your company is blacklisted",
          ],
          [
            <Strong key="2">Misusing a header or content template, such as marketing through a transactional template</Strong>,
            "The operator must suspend the header or template across all operators within six hours of noticing",
            "The penalties above apply if the misuse amounts to unsolicited commercial communication",
          ],
          [
            <Strong key="3">Sending without valid consent</Strong>,
            "A customer complaint triggers an investigation by the operator",
            "A second confirmed violation brings the one-year disconnection and blacklisting",
          ],
        ]}
        caption="Source: TRAI&apos;s Second (2025) and Third (2026) Amendment Regulations. The penalties apply to all of a sender&apos;s telecom resources, not just one header."
      />

      <H2 id="practical-playbook">Practical playbook: staying compliant</H2>
      <OL>
        <LI>
          <Strong>Send only through registered sender IDs and templates.</Strong> Use the category
          that matches what the message actually says.
        </LI>
        <LI>
          <Strong>Register separate headers for transactional and promotional.</Strong> Never
          reuse a header across categories.
        </LI>
        <LI>
          <Strong>Log every consent event</Strong> with timestamp, IP, user-ID, and the exact
          consent text. Keep the record for as long as you rely on that consent.
        </LI>
        <LI>
          <Strong>Make opting out easy.</Strong> Tell people how to stop your messages, and act on
          each request quickly, everywhere you hold that number.
        </LI>
        <LI>
          <Strong>Respond to complaints promptly.</Strong> Operators notify you of complaints
          against your header and investigate them; ignoring them is how penalties start.
        </LI>
        <LI>
          <Strong>Watch your delivery reports.</Strong> A sudden rise in undelivered promotional
          messages is a reason to review your list and your consent records.
        </LI>
      </OL>

      <H2 id="suspended-header-recovery">If your sender ID is suspended</H2>
      <OL>
        <LI>
          <Strong>Confirm it.</Strong> Check the header&apos;s status on the DLT portal where you
          registered it, or ask your access provider.
        </LI>
        <LI>
          <Strong>Get the reason.</Strong> Ask which complaint, message or template led to the
          action, and what the provider needs from you.
        </LI>
        <LI>
          <Strong>Send your evidence.</Strong> Gather consent records, the approved template and the
          delivery log, and reply by the deadline you are given.
        </LI>
        <LI>
          <Strong>Fix the cause.</Strong> Correct the list, template or category before sending
          again. Do not move the same messages to another sender ID to get round a suspension.
        </LI>
      </OL>

      <H2 id="dpdp-consent">Consent in 2026 — DPDP Act adds a new layer</H2>
      <P>
        India&apos;s <Strong>Digital Personal Data Protection (DPDP) Act 2023</Strong> adds a
        statutory consent framework on top of{" "}
        <A href="https://www.trai.gov.in/">TRAI</A>&apos;s
        existing DND rules. The practical
        difference: TRAI governs what you can send and when; DPDP governs how you collected the
        data and whether the consent is legally valid. The DPDP Rules were notified in November 2025,
        and the main consent duties are due to apply from May 2027.
      </P>
      <P>
        Where DPDP relies on consent, that consent must be:
      </P>
      <UL>
        <LI><Strong>Free</Strong> — not bundled with other terms or gated on a product purchase</LI>
        <LI><Strong>Specific</Strong> — covering the exact type of SMS you plan to send</LI>
        <LI><Strong>Informed</Strong> — the user must understand what they are consenting to</LI>
        <LI><Strong>Unambiguous</Strong> — a pre-ticked checkbox is not valid consent</LI>
        <LI><Strong>Withdrawable</Strong> — a STOP mechanism must be provided and honoured</LI>
      </UL>
      <P>
        Enforcement is through the Data Protection Board. The highest penalty, up to ₹250 crore, is
        for failing to take reasonable security safeguards to prevent a data breach; other breaches
        have their own limits. Review your opt-in forms now, alongside your TRAI compliance.
      </P>

      <H2 id="faq">FAQ</H2>
      <BlogFaq>
        <BlogFaqItem q={"Do I need to scrub NCPR for transactional SMS?"}>
        {"DND preferences are used to block promotional messages. OTPs and other transactional and service messages are not blocked by them. Register each message in the correct category: sending a promotion as another type of message breaks the rules."}
        </BlogFaqItem>

        <BlogFaqItem q={"How often should I scrub my list?"}>
        {"Preferences are checked when each message is sent, because they can change at any time. Keep your own opt-out list up to date as well."}
        </BlogFaqItem>

        <BlogFaqItem q={"Can I use service-implicit category to reach DND numbers with soft marketing?"}>
        No. Service-implicit is for genuine service follow-ups (policy updates, expiry reminders
        for existing customers) — not disguised marketing. Operators review templates carefully
        and categorise based on actual content.
        </BlogFaqItem>

        <BlogFaqItem q={"What if a user gave consent then activated DND?"}>
        {"Under TRAI's rules, promotions covered by a customer's explicit digital consent can be delivered even if the customer has blocked promotions. The consent must be properly recorded, and the customer can withdraw it. Transactional messages are not blocked by DND."}
        </BlogFaqItem>

        <BlogFaqItem q={"Do WhatsApp Business messages fall under DND?"}>
        No — WhatsApp is over-the-top (OTT), not telecom. WhatsApp has its own rules (opt-in,
        business verification, 24-hour session window) administered by Meta. Read our{" "}
        <A href="/products/whatsapp-business-api/">WhatsApp Business API</A> page for the details.
        </BlogFaqItem>
      </BlogFaq>

      <Callout variant="tip" title="Next steps">
        See our <A href="/products/bulk-sms/">Bulk SMS</A> and{" "}
        <A href="/products/otp-sms/">OTP SMS</A> products, or jump straight into the{" "}
        <A href="/developers/api-docs/">API reference</A>.
      </Callout>
    </>
  )
}
