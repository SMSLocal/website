import {
  A,
  BlogFigure,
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

export default function ReceiveSmsOnlineIndiaPost() {
  return (
    <>
      <Lead>
        &quot;Receive SMS online&quot; websites show text messages sent to temporary numbers in a
        web browser. Before you use one, know who else can read the messages, what you could lose,
        and what to use instead.
      </Lead>

      <Callout variant="warning" title="Treat a public inbox as public">
        On a public receive-SMS page, other people may see every message, including login codes.
        Never use one for banking, UPI, government services or any account you want to keep. This
        page does not provide a number or receive SMS for you.
      </Callout>

      <H2 id="how-it-works">How receive-SMS-online works</H2>
      <P>
        A website lists one or more phone numbers. You give a number to another app or site, and
        any <A href="/blog/what-is-sms/">incoming SMS</A> appears on the web page. Some pages are
        public. Others say a number is private to a paying user. Services do not always explain
        where their numbers come from, how long you keep them or who can see your messages.
      </P>

      <H2 id="legit-uses">Lower-risk uses, and safer choices</H2>
      <P>
        People look for these numbers to test software, to avoid sharing a personal number or to
        receive a message from abroad. The risk depends on what the account protects.
      </P>
      <OL>
        <LI>
          <Strong>Testing your own software.</Strong> Use numbers that you or your team control, or
          your SMS provider&apos;s testing tools if it has them.
        </LI>
        <LI>
          <Strong>Trying a new service.</Strong> First check whether it allows sign-up by email.
        </LI>
        <LI>
          <Strong>Using an Indian service from abroad.</Strong> Ask the service whether it accepts
          your own international number.
        </LI>
      </OL>

      <H2 id="not-legit">When not to use one</H2>
      <UL>
        <LI>
          <Strong>Banking, UPI and loans.</Strong> Use your own registered number.
        </LI>
        <LI>
          <Strong>Government services.</Strong> Use the number the service has registered for you.
          Aadhaar OTPs go to the number linked to your Aadhaar record.
        </LI>
        <LI>
          <Strong>Accounts you may need to recover.</Strong> You may lose access to the number, and
          other people may be able to read the recovery code.
        </LI>
        <LI>
          <Strong>Where the app&apos;s terms forbid it.</Strong> Check the terms first. An account
          may be restricted.
        </LI>
        <LI>
          <Strong>Pretending to be someone else.</Strong> Impersonation and fraud can be criminal
          offences.
        </LI>
      </UL>

      <BlogInlineCta
        title="Sending OTPs to your own users?"
        body="SMSLocal offers OTP SMS for businesses, with delivery reports."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="tradeoffs">Practical tradeoffs</H2>
      <FigureTable
        columns={["Question", "Public receive-SMS page", "Your own SIM"]}
        rows={[
          [<Strong key="p">Who can read messages?</Strong>, "Anyone who can open the inbox", "People with access to your phone or number, and your operator's systems"],
          [<Strong key="k">Will you keep the number?</Strong>, "You may have no control", "While your connection stays yours and active"],
          [<Strong key="r">Account recovery</Strong>, "Do not rely on it", "Usually the safer choice"],
          [<Strong key="a">Accepted by apps?</Strong>, "Some may reject it or forbid it", "More likely to be accepted"],
          [<Strong key="s">Two-step codes</Strong>, "Never use it", "Better, though an app-based method or passkey may be safer still"],
        ]}
        caption="A public number is a poor choice for anything you want to keep."
      />
      <Callout variant="warning" title="Never protect a real account with a public number">
        If an account uses a public number for sign-in or password reset codes, a stranger may be
        able to use those codes. Change the number on any such account to one you control.
      </Callout>

      <H2 id="what-to-look-for">Before you pay for a virtual number</H2>
      <P>A paid private number is different from a public inbox, but check all of this first:</P>
      <OL>
        <LI>
          <Strong>Is it really private to you,</Strong> and for how long?
        </LI>
        <LI>
          <Strong>Does it offer an Indian number,</Strong> and can it receive the codes you need?
          Many apps treat virtual numbers differently.
        </LI>
        <LI>
          <Strong>Who runs it?</Strong> Look for a named company, contact details and a clear
          privacy policy, including how long messages are kept.
        </LI>
        <LI>
          <Strong>What happens when you stop paying?</Strong> The number may no longer be yours.
        </LI>
        <LI>
          <Strong>Does it ask for risky things?</Strong> Avoid unknown apps, browser extensions or
          unusual requests for ID or payment.
        </LI>
      </OL>
      <P>
        We do not recommend a particular service: we have not tested one that we can confirm meets
        these checks for Indian numbers.
      </P>

      <H2 id="better-alternatives">Better alternatives for most people</H2>
      <UL>
        <LI>
          <Strong>A second SIM or eSIM</Strong> from a mobile operator gives you a number that you
          control. Check the plan, documents and costs with the operator.
        </LI>
        <LI>
          <Strong>Email sign-up,</Strong> where a service offers it, avoids sharing a number.
        </LI>
        <LI>
          <Strong>Worried about marketing messages?</Strong> Set your{" "}
          <A href="/blog/dnd-means/">DND preferences</A>. They do not stop every kind of message.
        </LI>
        <LI>
          <Strong>Want to read your own SMS on a PC?</Strong> That is a different job: see{" "}
          <A href="/blog/receive-sms-messages-on-your-computer/">
            how to receive your own SMS on a computer
          </A>
          .
        </LI>
      </UL>

      <H2 id="if-youre-a-business">If your business wants to limit misuse of such numbers</H2>
      <P>No single check will catch every shared or temporary number. Consider several:</P>
      <OL>
        <LI>
          <Strong>Number checks.</Strong> Ask your OTP or fraud-check provider whether it can
          identify virtual or high-risk numbers, and how accurate that is.
        </LI>
        <LI>
          <Strong>Rate limits.</Strong> Watch for one number being used across many accounts, or
          many <A href="https://csrc.nist.gov/pubs/sp/800/63/b/4/final">OTP</A> requests in a short
          time.
        </LI>
        <LI>
          <Strong>A second check for sensitive actions.</Strong> Do not rely on one SMS code alone.
        </LI>
      </OL>

      <BlogFigure
        src="/blog/blocking-these-numbers-as-a-business.webp"
        alt="Flowchart for screening a new sign-up number: check whether it is virtual, whether it has been used for many sign-ups, and whether it passes a second check."
        caption="One possible screening flow. Adjust it to your own risks, and give genuine users a way to appeal."
      />

      <H2 id="faq">FAQ</H2>
      <BlogFaq>
        <BlogFaqItem q={"Is receive-SMS-online illegal in India?"}>
        {"It depends on how it is used. Using a number to impersonate someone or to commit fraud can break the law, and using a shared number can also break an app's terms. Check those terms first. This is general information, not legal advice."}
        </BlogFaqItem>
        <BlogFaqItem q={"Can I use a receive-SMS number for Aadhaar OTP?"}>
        {"No. Aadhaar OTPs go to the mobile number linked to your Aadhaar record, so a different number will not receive them."}
        </BlogFaqItem>
        <BlogFaqItem q={"Why do some services still let me sign up with a shared number?"}>
        {"Not every service detects shared numbers. That does not mean it allows them, and an account may be restricted later."}
        </BlogFaqItem>
        <BlogFaqItem q={"Are there privacy-safe paid alternatives?"}>
        {"The safest choice is a number that only you control, such as a second SIM or eSIM from a mobile operator. Before paying for a virtual number service, check that it offers an Indian number, can receive the codes you need and allows your intended use."}
        </BlogFaqItem>
      </BlogFaq>

      <Callout variant="tip" title="Building OTP flows?">
        See <A href="/products/otp-sms/">SMSLocal OTP SMS</A> and the{" "}
        <A href="/developers/api-docs/">API reference</A>.
      </Callout>

      <P>Last reviewed on 30 November 2026. This is general information, not legal advice.</P>
    </>
  )
}
