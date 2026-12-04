import {
  A,
  BlogFigure,
  Callout,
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

export default function SmsActivationPost() {
  return (
    <>
      <Lead>
        If your phone will not send or receive SMS, or codes are not arriving, work from the
        simple checks to the harder ones. This guide covers your phone first, then your mobile
        operator, then the sender.
      </Lead>

      <Callout variant="info" title="Start here">
        Check your signal, restart the phone and try one ordinary SMS before you change any
        settings. If your SIM is new or was just replaced, your operator may not have turned SMS
        on yet.
      </Callout>

      <H2 id="quick-fix">Quick checks to try first</H2>
      <OL>
        <LI>
          <Strong>Toggle Airplane mode.</Strong> Turn it on, wait a few seconds and turn it off,
          so the phone connects to the network again.
        </LI>
        <LI>
          <Strong>Restart the phone.</Strong> Use a full restart, not only locking the screen.
        </LI>
        <LI>
          <Strong>Send a test SMS.</Strong> Send one to another phone you can see, and ask for a
          reply. This tells you whether sending, receiving or both are failing.
        </LI>
      </OL>
      <P>
        <Strong>To check whether SMS is active on your number,</Strong> use that two-way test. If
        it fails, look for your plan and service status in your operator&apos;s app, or ask its
        customer care.
      </P>

      <H2 id="device-level">Device-level checks</H2>
      <P>Menu names differ between phone models and software versions.</P>

      <H3>iPhone</H3>
      <UL>
        <LI>
          <Strong>Messages settings:</Strong> check that your phone number is selected for sending
          and receiving.
        </LI>
        <LI>
          <Strong>iMessage:</Strong> if messages to other people behave oddly, turn iMessage off
          and on again, then test.
        </LI>
        <LI>
          <Strong>Mobile service settings:</Strong> check that the SIM or eSIM you want to use is
          turned on.
        </LI>
      </UL>

      <H3>Android</H3>
      <UL>
        <LI>
          <Strong>Default SMS app:</Strong> in your phone&apos;s app settings, check which app
          handles SMS. You can compare <A href="/blog/best-sms-apps-for-android/">Android SMS apps</A>.
        </LI>
        <LI>
          <Strong>Permissions:</Strong> check that your messaging app is allowed to send and read
          SMS.
        </LI>
        <LI>
          <Strong>SIM:</Strong> check that the SIM is turned on, and on a dual-SIM phone that the
          right SIM is chosen for SMS.
        </LI>
        <LI>
          <Strong>Message centre (SMSC):</Strong> some phones show this number in the messaging
          app or SIM settings. See below before changing it.
        </LI>
      </UL>

      <BlogFigure
        src="/blog/device-level-checks.webp"
        alt="Checklist graphic of phone settings to check: Airplane mode, network type, access point names, message storage, default SMS app and SIM status."
        caption="Phone settings worth checking before you contact your operator."
      />

      <H2 id="smsc-numbers">The SMSC (message centre) number: get it from your operator</H2>
      <P>
        The message centre number tells your phone where to send outgoing SMS. We no longer list
        one number for each operator here: numbers can differ by operator and region, and a wrong
        number can stop your messages. Use your operator&apos;s own information.
      </P>
      <UL>
        <LI>
          <Strong>Jio:</Strong>{" "}
          <A href="https://jio.com/help/faq/mobile/services/messaging/i-am-not-able-to-send-sms-from-my-jio-number-what-do-i-do">
            Jio&apos;s help page
          </A>{" "}
          says that if the message centre field is blank, enter <InlineCode>1234</InlineCode>.
        </LI>
        <LI>
          <Strong>Airtel:</Strong> Airtel publishes{" "}
          <A href="https://www.airtel.in/blog/prepaid/list-of-airtel-sms-message-center-numbers/">
            different message centre numbers by state
          </A>
          . If your state is not clear, ask Airtel.
        </LI>
        <LI>
          <Strong>Vi, BSNL, MTNL and others:</Strong> ask your operator&apos;s customer care for
          the number that applies to your SIM.
        </LI>
      </UL>
      <Callout variant="warning" title="Do not guess the number">
        Before you edit the field, note down what is there now so that you can put it back. Do not
        copy a number from an unofficial list.
      </Callout>

      <BlogInlineCta
        title="Does your business send OTPs?"
        body="SMSLocal offers OTP SMS for businesses. Ask our team how delivery reports can help you trace a message that did not arrive."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="carrier-level">Carrier-level issues</H2>
      <P>
        If your phone settings look right and <A href="/blog/what-is-sms/">SMS</A> still fails,
        check with your operator.
      </P>

      <H3>New or replaced SIM</H3>
      <P>
        After a SIM change,{" "}
        <A href="https://jio.com/help/faq/mobile/services/messaging/i-am-not-able-to-send-sms-from-my-jio-number-what-do-i-do">
          Jio says
        </A>{" "}
        incoming and outgoing SMS stay barred for 24 hours under regulatory rules. If you use
        another operator, ask how long it applies to your SIM. If SMS is still not working after
        that, contact customer care using the number on your operator&apos;s website or app.
      </P>

      <H3>Plan, balance and bills</H3>
      <P>
        Check that your plan includes SMS or that you have enough balance. On postpaid, check for
        an unpaid bill or a service restriction.
      </P>

      <H3>Roaming abroad</H3>
      <P>
        SMS charges and roaming settings differ by plan. Check in your operator&apos;s app before
        and during travel that roaming and SMS are allowed.
      </P>

      <BlogFigure
        src="/blog/carrier-level-issues.webp"
        alt="Diagram showing an SMS leaving a phone and cell tower, then failing inside the carrier network before it reaches the recipient."
        caption="A message can leave your phone and still fail later in the network."
      />

      <H2 id="otp-not-arriving">When OTPs specifically are not arriving</H2>
      <P>If other SMS arrive but codes from one service do not, check these in order:</P>
      <OL>
        <LI>
          <Strong>The number on file.</Strong> Check that the service has your current number.
        </LI>
        <LI>
          <Strong>Blocked and spam folders.</Strong> Your phone or messaging app may be filtering
          the sender.
        </LI>
        <LI>
          <Strong>Request limits.</Strong> Do not press resend again and again. Wait, then use the
          newest code only.
        </LI>
        <LI>
          <Strong>Phone storage.</Strong> If your phone says storage is full, free some space.
        </LI>
        <LI>
          <Strong>The service itself.</Strong> Check its status page or support, and see whether it
          offers another way to sign in.
        </LI>
      </OL>
      <P>
        <A href="/blog/dnd-means/">DND</A> is meant to block promotional messages, not one-time
        passwords, so do not switch off your DND preferences just to receive a code.
      </P>

      <H2 id="business-side">If you are the business sending the OTP</H2>
      <P>When customers report a missing code, check your own side:</P>
      <UL>
        <LI>
          <Strong>Delivery reports.</Strong> Look at the status and any failure reason for that
          message.
        </LI>
        <LI>
          <Strong>DLT registration.</Strong> Check that the sender ID and template are active, in
          the right category, and that the message matches the template.
        </LI>
        <LI>
          <Strong>Number format.</Strong> Check that the country code and number are what your SMS
          provider&apos;s documentation asks for.
        </LI>
        <LI>
          <Strong>Resend behaviour.</Strong> Limit repeated requests, and make clear that only the
          newest code works.
        </LI>
      </UL>

      <H2 id="faq">FAQ</H2>
      <BlogFaq>
        <BlogFaqItem q={"My SIM works for calls but not SMS. Why?"}>
        {"Check the message centre (SMSC) setting and, on an iPhone or after moving from one, your iMessage settings. Confirm the message centre number with your own operator before you change it. For a blank field on Jio, Jio's help page gives 1234."}
        </BlogFaqItem>
        <BlogFaqItem q={"I switched from iPhone to Android and SMS stopped working."}>
          Your number may still be registered with iMessage.{" "}
          Apple explains how to deregister it (search &ldquo;deregister iMessage&rdquo; on support.apple.com),
          on the iPhone or online. Apple says you should be able to receive texts right away,
          though some Apple devices can take a few hours to notice the change.
        </BlogFaqItem>
        <BlogFaqItem q={"SMS works but sending is stuck at \"sending\" forever."}>
        {"Check your signal, switch Airplane mode on and off, confirm the message centre number with your operator and try again. If it still fails, contact your operator."}
        </BlogFaqItem>
        <BlogFaqItem q={"My phone got a software update and SMS stopped working."}>
        {"Check that your messaging app is still the default SMS app and has SMS permission. Then check the message centre setting. On an iPhone, check your Messages and iMessage settings."}
        </BlogFaqItem>
        <BlogFaqItem q={"Can I send SMS from a computer?"}>
        {"Yes. To text from your own number, use a computer option for your phone, such as Google Messages for web or Windows Phone Link. Businesses can send through a web dashboard or an API such as "}<A href="/products/bulk-sms/">SMSLocal Bulk SMS</A>{". See our guide on "}<A href="/blog/send-sms-online/">sending SMS online</A>{"."}
        </BlogFaqItem>
      </BlogFaq>

      <Callout variant="tip" title="For developers integrating SMS">
        If your customers report missing messages, start with your delivery reports. See{" "}
        <A href="/products/otp-sms/">SMSLocal OTP SMS</A> and the{" "}
        <A href="/developers/api-docs/">API reference</A>.
      </Callout>

      <P>Operator and Apple help pages linked here were checked on 30 November 2026.</P>
    </>
  )
}
