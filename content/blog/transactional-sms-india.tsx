import {
  A,
  Callout,
  FigureTable,
  H2,
  LI,
  Lead,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/blog-prose"
import { BlogFaq, BlogFaqItem } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"

export default function TransactionalSmsIndiaPost() {
  return (
    <>
      <Lead>
        A transactional SMS is a message you send because a customer just did something: placed an
        order, logged in, paid a bill or asked for a refund. In India it has its own rules. It
        must be tied to what the customer did, it must be sent within thirty minutes, and it must
        not contain any advertising. This guide explains what counts, how it differs from service
        and promotional SMS, and how to send it.
      </Lead>

      <H2 id="what-transactional-sms-is">What transactional SMS is</H2>
      <P>
        TRAI, India&apos;s telecom regulator, defines a transactional message as one sent to a
        customer in response to a transaction the customer started, within thirty minutes of that
        transaction. The definition comes from the{" "}
        <A href="https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf">
          Telecom Commercial Communications Customer Preference (Second Amendment) Regulations,
          2025
        </A>
        , notified on 12 February 2025.
      </P>
      <P>The regulation lists these examples:</P>
      <UL>
        <LI>One-time passwords (OTPs) from banks, and from other businesses such as e-commerce sites and apps, for login or payment.</LI>
        <LI>Transaction alerts and confirmations.</LI>
        <LI>Balance alerts sent after a transaction is completed.</LI>
        <LI>Refund information.</LI>
      </UL>
      <P>
        TRAI says these messages are not promotional in nature and do not need the customer&apos;s
        explicit consent.
      </P>

      <H2 id="transactional-service-and-promotional-sms">
        Transactional, service and promotional SMS compared
      </H2>
      <P>
        Indian rules split business SMS into three main types. Each needs its own registered
        template, and the type decides who can receive the message.
      </P>
      <FigureTable
        columns={["", "Transactional", "Service", "Promotional"]}
        rows={[
          [
            <Strong key="w">What it is</Strong>,
            "A reply to something the customer just did",
            "Useful information about a product or service the customer already uses",
            "An advertisement or offer",
          ],
          [
            <Strong key="e">Examples</Strong>,
            "Login OTP, payment alert, refund update",
            "Delivery updates, warranty or recall notices, periodic balance alerts",
            "Sale announcements, discount codes, launches",
          ],
          [
            <Strong key="d">Blocked by DND</Strong>,
            "No",
            "No, for existing customers",
            "Yes, unless the customer gave consent",
          ],
          [
            <Strong key="h">Sender ID ending</Strong>,
            "-T",
            "-S",
            "-P",
          ],
        ]}
        caption="Based on TRAI's 2025 amendment, which also sets a -G ending for government messages."
      />

      <H2 id="the-thirty-minute-rule">The thirty-minute rule</H2>
      <P>
        The time limit is what separates a transactional message from a service message. TRAI
        says a message that goes out later than thirty minutes after the transaction, such as a
        delivery notification, should be treated as a service message instead.
      </P>
      <UL>
        <LI>
          <Strong>Transactional:</Strong> a login OTP sent as the customer logs in, or a payment
          confirmation sent right after they pay.
        </LI>
        <LI>
          <Strong>Service:</Strong> a message that your parcel is out for delivery, sent days
          after the order.
        </LI>
        <LI>
          <Strong>Promotional:</Strong> &ldquo;Thanks for your order. Get 10% off your next
          one.&rdquo;
        </LI>
      </UL>
      <Callout variant="warning" title="Do not add an offer">
        If you put promotional content inside a transactional or service message, TRAI treats the
        whole message as promotional. It then needs a promotional template and can be blocked by
        DND.
      </Callout>

      <H2 id="does-dnd-block-transactional-sms">Does DND block transactional SMS?</H2>
      <P>
        No. TRAI&apos;s definition of unsolicited commercial communication leaves out
        transactional messages, service messages and government messages. A customer who has
        chosen to block promotions will still receive your OTPs and payment alerts. Transactional
        messages are also outside the 9 AM to 9 PM window that applies to promotional messages.
      </P>

      <H2 id="how-to-send-transactional-sms">How to send transactional SMS in India</H2>
      <OL>
        <LI>
          <Strong>Register your business on DLT.</Strong> Every sender must register with an
          operator&apos;s DLT platform before sending any commercial message. Our{" "}
          <A href="/blog/dlt-registration-guide/">DLT registration guide</A> lists the documents
          and steps.
        </LI>
        <LI>
          <Strong>Register a sender ID.</Strong> This is the six-letter name customers see. Operators
          add the ending that shows the message type.
        </LI>
        <LI>
          <Strong>Register a template for each message.</Strong> Write the fixed text, and mark
          the parts that change, such as the OTP or the amount. Keep separate templates for
          separate purposes.
        </LI>
        <LI>
          <Strong>Send from your own system or a dashboard.</Strong> Developers can call an SMS API
          from their app. See our{" "}
          <A href="/developers/sms-api/">SMS API page</A> for request examples, and our{" "}
          <A href="/products/otp-sms/">OTP SMS page</A> for login codes.
        </LI>
        <LI>
          <Strong>Check the delivery report.</Strong> Look for failures, and fix template or
          number problems before they reach customers.
        </LI>
      </OL>

      <H2 id="common-transactional-sms-mistakes">Common transactional SMS mistakes</H2>
      <UL>
        <LI>
          <Strong>Adding an offer.</Strong> One discount line turns the message promotional.
        </LI>
        <LI>
          <Strong>Sending too late.</Strong> An alert that arrives an hour after the transaction
          no longer meets the thirty-minute definition.
        </LI>
        <LI>
          <Strong>Using one template for everything.</Strong> A template approved for OTPs should
          not carry order updates.
        </LI>
        <LI>
          <Strong>Changing the wording.</Strong> The message must match the registered template,
          apart from the parts you marked as variable.
        </LI>
        <LI>
          <Strong>Sending without a transaction.</Strong> A message to a customer who did nothing
          is not transactional, even if it looks like an alert.
        </LI>
      </UL>

      <BlogInlineCta
        title="Sending OTPs and alerts from your own app?"
        body="You can send transactional SMS with SMSLocal, from a dashboard or through the API. Start a trial to test it."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq>
        <BlogFaqItem q="What is transactional SMS?">
          A message sent to a customer in response to something they just did, within thirty
          minutes. Login and payment OTPs, transaction alerts and refund updates are examples.
        </BlogFaqItem>
        <BlogFaqItem q="Is an OTP a transactional or a service message?">
          TRAI&apos;s 2025 definition lists OTPs from banks, e-commerce sites and apps among
          transactional messages, so an OTP sent as the customer logs in or pays is transactional.
        </BlogFaqItem>
        <BlogFaqItem q="Can I send a transactional SMS to a number on DND?">
          Yes. DND blocks promotional messages. Transactional messages are not promotional and do
          not need the customer&apos;s explicit consent.
        </BlogFaqItem>
        <BlogFaqItem q="Do I need DLT registration for transactional SMS?">
          Yes. Every business sender must register on a DLT platform, with a registered sender ID
          and a registered template for each message.
        </BlogFaqItem>
        <BlogFaqItem q="Can I add a discount offer to an order confirmation?">
          Not without making the message promotional. TRAI treats a message that mixes promotional
          content into a transactional or service message as promotional as a whole.
        </BlogFaqItem>
      </BlogFaq>
    </>
  )
}
