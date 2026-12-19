import {
  A,
  BlogFigure,
  Callout,
  FigureTable,
  H2,
  H3,
  LI,
  Lead,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/blog-prose"
import { BlogFaq, BlogFaqItem } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"

export default function WhatsappMarketingIndiaPost() {
  return (
    <>
      <Lead>
        WhatsApp is where many Indian customers already chat, so it can be a strong channel for a
        business that messages people who want to hear from it. This guide covers how to do
        WhatsApp marketing the right way in 2026: the official <Strong>WhatsApp Business API</Strong>
        , proper opt-ins, clear templates, and the mistakes that get numbers restricted.
      </Lead>

      <BlogFigure
        src="/blog/whatsapp-marketing-india-effective-message.webp"
        alt="Smartphone on a wooden desk displaying a friendly WhatsApp business chat with a product photo, a short greeting, and a green call-to-action button, beside a cup of chai."
        caption="What an effective WhatsApp marketing message looks like."
      />

      <H2 id="why-whatsapp-marketing-works">Why WhatsApp marketing works in India</H2>
      <P>
        WhatsApp is the everyday messaging app for a very large number of people in India. Meeting
        customers there removes friction from asking a question, getting an update or placing an
        order.
      </P>
      <P>
        Results depend on your list, your offer and your timing, so treat published open and click
        rates with caution and measure your own. Messaging people without consent leads to blocks,
        a falling quality rating and limits on your number.
      </P>

      <H2 id="official-api-vs-unofficial-tools">Official API vs. unofficial tools</H2>
      <P>
        Before anything else: the only safe way to do WhatsApp marketing at scale is through the
        official <A href="/products/whatsapp-business-api/">WhatsApp Business API</A>, accessed
        through a Meta-approved Business Solution Provider (BSP).
      </P>
      <P>
        Unofficial tools that automate WhatsApp Web or use modified APKs look attractive because
        they are cheaper and skip template approval. They break WhatsApp&apos;s terms and
        can get your number banned. You can ask for a review of a ban, but there is no guarantee
        the number will be restored.
      </P>
      <Callout variant="warning" title="One ban ends everything">
        If your main business number is banned, customers can no longer reach you on it. Use the
        official API.
      </Callout>

      <H2 id="three-types-of-whatsapp-marketing">The three types of WhatsApp marketing</H2>
      <P>
        Not everything that works on email or <A href="/products/bulk-sms/">SMS</A> maps cleanly to WhatsApp. Effective WhatsApp
        marketing generally falls into three categories:
      </P>

      <H3>1. Broadcast campaigns</H3>
      <P>
        One-to-many messages sent via approved templates to opted-in contacts: product launches,
        seasonal sales, restock alerts, loyalty updates. They are the WhatsApp equivalent of an
        email newsletter, sent to people who chose to receive it.
      </P>
      <P>
        Best for: e-commerce, D2C, retail, travel, and any business with a list of customers who
        have explicitly opted into promotional WhatsApp messages.
      </P>

      <H3>2. Triggered transactional messages</H3>
      <P>
        Automated messages sent in response to a customer action — an order placed, a payment
        made, an appointment confirmed. A customer who gets a clear order confirmation on
        WhatsApp is more likely to buy again than one who got no confirmation at all.
      </P>
      <P>Best for: any business with transactions — e-commerce, BFSI, healthcare, hospitality.</P>

      <H3>3. Conversational marketing</H3>
      <P>
        Two-way conversations where your business engages prospects individually —
        Click-to-WhatsApp ads, WhatsApp widgets on your site, and QR codes on packaging that
        start a chat. A well-configured AI handles the conversation, qualifies the lead, and
        either converts directly or hands off to a human agent.
      </P>
      <P>
        Best for: high-consideration purchases (real estate, insurance, financial products, B2B
        SaaS) where a conversation dramatically outperforms a landing page.
      </P>

      <H2 id="click-to-whatsapp-ads">Click-to-WhatsApp ads: the fastest way to build a list</H2>
      <P>
        If you do not have an opted-in list yet, Click-to-WhatsApp (CTWA) ads are the quickest
        way to build one. These are Facebook or Instagram ads whose call-to-action opens a
        WhatsApp chat instead of a landing page. Someone taps &quot;Send message&quot; and is
        in a conversation with you, with no form or website to get through. Their message opens a
        window for you to reply. It is not by itself consent to send marketing later, so ask for
        that in the chat and record the answer.
      </P>
      <P>
        Ad-started conversations also get a free messaging window. Pair the ad with a quick reply,
        automated or human, so the lead is not left waiting.
      </P>

      <H2 id="how-to-get-started">How to get started with WhatsApp marketing</H2>
      <OL>
        <LI>
          <Strong>Set up your WhatsApp Business Account (WABA).</Strong> Choose a BSP and apply
          to set one up. You&apos;ll need a Meta business portfolio, a phone number you can
          verify, and your business details. Review times vary.
        </LI>
        <LI>
          <Strong>Build your opted-in list before anything else.</Strong> Add a WhatsApp opt-in
          checkbox to your checkout flow, sign-up form, and post-purchase emails. The quality of
          this list determines every metric you&apos;ll see.
        </LI>
        <LI>
          <Strong>Create and submit your first templates.</Strong> Start with utility templates
          (order confirmation, shipping update) before marketing ones. They are expected by the
          customer, so they are a sensible way to begin.
        </LI>
        <LI>
          <Strong>Plan your reply flow before you send.</Strong> Every broadcast generates
          replies. Decide in advance who handles them, what the AI answers automatically, and
          what triggers a human handoff.
        </LI>
        <LI>
          <Strong>Run your first campaign to a small segment.</Strong> Don&apos;t blast your
          whole list on day one. Start with your most engaged 10% — they&apos;re least likely to
          block you, and their positive signal builds your quality rating.
        </LI>
      </OL>

      <H2 id="templates-that-convert">Writing WhatsApp templates that actually convert</H2>
      <P>
        WhatsApp marketing templates have rules: Meta must approve them, they must not be
        deceptive, and they must follow formatting limits. Within those limits, these habits help:
      </P>
      <FigureTable
        columns={["Element", "What works", "What doesn't"]}
        rows={[
          [
            <Strong key="opening">Opening line</Strong>,
            "Use the name and context the customer gave you",
            "Generic \"Dear Customer\" or no personalisation",
          ],
          [
            <Strong key="body">Body copy</Strong>,
            "One clear message, one clear action, three sentences max",
            "Multiple offers, multiple links, walls of text",
          ],
          [
            <Strong key="buttons">Buttons</Strong>,
            "A clear button such as \"Shop now\" or \"Track order\"",
            "Asking the customer to copy-paste a URL",
          ],
          [
            <Strong key="media">Media</Strong>,
            "Product image for shopping, infographic for BFSI",
            "Low-quality or unrelated stock photos",
          ],
          [
            <Strong key="send-time">Send time</Strong>,
            "Daytime or early evening; test what suits your customers",
            "Early morning or late night",
          ],
        ]}
        caption="General good practice. Test on your own audience."
      />

      <BlogInlineCta
        title="Run WhatsApp marketing on the official API"
        body="SMSLocal sets up your WhatsApp Business API, manages Meta template approvals, and runs compliant broadcasts for Indian businesses — so every campaign reaches opted-in customers safely."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />
      <H2 id="automation-at-scale">Automation: handling replies at scale</H2>
      <P>
        The hidden cost of WhatsApp marketing is the replies. A broadcast to 10,000 people at a
        5% reply rate is 500 live conversations your team now has to handle — and a broadcast
        that generates replies and then goes quiet feels like spam to the customer.
      </P>
      <P>
        The fix is to treat broadcasting and conversation as one product. When a customer
        replies, agentic AI picks up the thread, answers from your product knowledge base, and
        escalates to a human only when the conversation genuinely needs one. SMSLocal connects
        broadcasting and the <A href="/products/omnichannel-inbox/">shared inbox</A> so replies are not left waiting.
      </P>

      <H2 id="measuring-success">How to measure WhatsApp marketing success</H2>
      <UL>
        <LI>
          <Strong>Delivered rate:</Strong> messages that reached the device. A falling rate points
          to old or wrong numbers, or to sending limits.
        </LI>
        <LI>
          <Strong>Read rate:</Strong> delivered messages that were opened. Compare campaigns with
          each other; people can turn read receipts off.
        </LI>
        <LI>
          <Strong>Reply rate:</Strong> contacts who responded. Track what those replies lead to.
        </LI>
        <LI>
          <Strong>Block rate:</Strong> blocks and reports lower your quality rating. If they rise, pause
          and check your list and message.
        </LI>
        <LI>
          <Strong>Quality rating:</Strong> Meta&apos;s aggregate signal (High, Medium, Low) in
          your WABA dashboard. A low rating can lead to limits on your sending.
        </LI>
      </UL>

      <H2 id="mistakes-that-get-banned">The five mistakes that get numbers banned</H2>
      <OL>
        <LI>
          <Strong>Sending to purchased lists.</Strong> These contacts never opted in. Block rates
          will be catastrophic. Don&apos;t do it.
        </LI>
        <LI>
          <Strong>Ignoring STOP messages.</Strong> WhatsApp&apos;s policy requires you to respect
          every request to stop or opt out. Remove those contacts straight away.
        </LI>
        <LI>
          <Strong>Sending too frequently.</Strong> Even opted-in contacts block you if you
          message every day. Send only when you have something useful to say.
        </LI>
        <LI>
          <Strong>Having no reply plan.</Strong> Reply with nothing and you get blocked; reply
          slowly and you lose the conversion.
        </LI>
        <LI>
          <Strong>Template bait-and-switch.</Strong> Getting a template approved for one purpose
          then using it for another is a Terms violation Meta catches during complaints — and can
          suspend you for.
        </LI>
      </OL>

      <Callout variant="info" title="Meta WhatsApp Business Messaging Policy">
        Businesses that message people who haven&apos;t opted in may face enforcement —
        messaging restrictions, account suspension, or a permanent ban of the phone number.
      </Callout>

      <H2 id="catalog-collections">WhatsApp Catalog and Collections</H2>
      <P>
        WhatsApp&apos;s Catalog feature lets businesses publish a product or service listing
        directly inside the WhatsApp interface — customers browse, tap items, and add them to a
        cart without ever leaving the app. Collections group products by category (e.g. &ldquo;New
        Arrivals&rdquo;, &ldquo;Sale&rdquo;, &ldquo;Bestsellers&rdquo;), making it easy for a
        buyer to discover what they want in a few taps.
      </P>
      <P>
        For D2C and e-commerce brands in India, this is significant. A customer who clicks a
        broadcast campaign can land inside your catalog instead of being sent to a mobile website.
        The customer can browse without leaving
        <A href="https://whatsappbusiness.com/">WhatsApp</A>. Test it against your website
        before moving your buying journey across.
      </P>
      <UL>
        <LI>
          <Strong>Set up via WhatsApp Business Manager:</Strong> connect your product feed (via
          Meta Commerce Manager) and sync to your WABA. Updates to price or availability
          propagate automatically.
        </LI>
        <LI>
          <Strong>Link from broadcast templates:</Strong> send a marketing template with a
          &ldquo;View catalog&rdquo; quick-reply button — the tap opens your catalog inline.
        </LI>
        <LI>
          <Strong>Combine with WhatsApp Pay:</Strong> a customer can go from product tap to
          payment in the chat, where payments are available to your business.
        </LI>
      </UL>

      <H2 id="whatsapp-flows">WhatsApp Flows</H2>
      <P>
        WhatsApp Flows — released by Meta in 2024 and expanding through 2025–26 — let businesses
        embed interactive forms, selection screens, and multi-step journeys directly inside a
        WhatsApp conversation. Instead of sending a customer to a separate URL to fill out an
        enquiry form or select an appointment slot, the entire interaction happens as a native
        chat-adjacent widget.
      </P>
      <P>
        Typical Flows use cases in India:
      </P>
      <UL>
        <LI>
          <Strong>Lead qualification:</Strong> a CTWA ad starts a conversation; a Flow immediately
          captures name, city, budget, and requirement — giving sales a pre-qualified lead instead
          of a cold chat.
        </LI>
        <LI>
          <Strong>Appointment booking:</Strong> a Flow presents available slots, lets the customer
          select, and triggers a calendar confirmation — zero human involvement required.
        </LI>
        <LI>
          <Strong>Insurance and BFSI applications:</Strong> a multi-step Flow walks an applicant
          through policy selection, nominee declaration, and premium payment, all verified within
          the trusted WhatsApp context.
        </LI>
        <LI>
          <Strong>Post-purchase feedback:</Strong> a Flow collects a structured NPS rating and
          comment immediately after delivery, before the customer opens any other app.
        </LI>
      </UL>
      <Callout variant="tip" title="Why Flows outperform landing pages for conversions">
        Flows render inside the native WhatsApp UI — no browser switch, no slow mobile page load,
        no unfamiliar interface. For markets like India where customers are comfortable on
        WhatsApp but wary of third-party links, the trust and UX differential is substantial.
      </Callout>

      <H2 id="cost-in-india">How much does WhatsApp marketing cost in India?</H2>
      <P>
        Meta charges per delivered message, and the rate depends on the category. In India, a
        marketing message currently costs ₹0.8631 and a utility, authentication or service
        message ₹0.115 (Meta&apos;s INR rate card, effective 1 October 2026; utility and
        authentication also have volume tiers). On top of that, your BSP may charge a platform
        fee, per message or as a monthly plan. Two things lower your total cost: messages sent
        inside a free entry-point window, which opens when someone starts a chat from a
        Click-to-WhatsApp ad, are not charged, and each business number gets 1,000 free service
        messages a month, so building a genuine two-way presence pays for itself.
      </P>
      <P>
        To put the fees in concrete terms: 10,000 delivered marketing messages at ₹0.8631 each
        cost ₹8,631 in Meta fees. Add your BSP&apos;s fee, then divide the total by the sales the
        campaign actually brought to see your cost per sale.
      </P>

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq>
      <BlogFaqItem q={"Is WhatsApp marketing legal in India?"}>
        Yes — when you use the official WhatsApp Business API and message only contacts who have
        explicitly opted in. Sending unsolicited bulk messages violates WhatsApp&apos;s Terms and
        can get your number banned.
      </BlogFaqItem>

      <BlogFaqItem q={"Do I need DLT registration for WhatsApp marketing in India?"}>
        {"No. DLT registration is a TRAI requirement for SMS, not for WhatsApp. WhatsApp follows Meta's own business policy. You need each customer's opt-in, a business account on the WhatsApp Business Platform, and approved templates for messages outside the 24-hour customer service window. If you also send SMS, read our "}<A href="/blog/dlt-registration-guide/">DLT registration guide</A>{"."}
      </BlogFaqItem>

      <BlogFaqItem q={"How is WhatsApp marketing different from bulk WhatsApp messaging?"}>
        They overlap. &quot;<A href="/blog/bulk-whatsapp-messaging/">Bulk WhatsApp messaging</A>
        &quot; usually refers to the broadcast mechanics — how you send the same template to
        thousands of opted-in contacts at once. WhatsApp marketing is the wider strategy around
        it: list building, segmentation, CTWA ads, conversation flows, and measurement. (See our
        full guide to <A href="/blog/bulk-whatsapp-messaging/">bulk WhatsApp messaging</A> for the
        sending side.)
      </BlogFaqItem>

      <BlogFaqItem q={"Can WhatsApp marketing work for B2B?"}>
        {"It can, with contacts who have opted in. Click-to-WhatsApp ads run on Facebook and Instagram. Do not send marketing messages to business prospects who have not agreed to hear from you."}
      </BlogFaqItem>

      <BlogFaqItem q={"What's the difference between the WhatsApp Business App and the API?"}>
        {"The Business App is a free app aimed at small businesses, with limited broadcast features. The WhatsApp Business API, usually used through a provider, is for sending templates at scale, shared team inboxes, automation and CRM integration."}
      </BlogFaqItem>
      </BlogFaq>

      <Callout variant="tip" title="Ready to run WhatsApp marketing the right way?">
        SMSLocal sets up your <A href="/products/whatsapp-business-api/">WhatsApp Business API</A>,
        manages template approvals, runs your broadcasts, and handles every reply with AI. Start
        your Click-to-WhatsApp ads and turn conversations into customers — and watch out for{" "}
        <A href="/blog/whatsapp-scams-india/">WhatsApp scams</A> that erode customer trust in the
        channel while you're at it.
      </Callout>
    </>
  )
}
