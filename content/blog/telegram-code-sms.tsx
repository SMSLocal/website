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

export default function TelegramCodeSmsPost() {
  return (
    <>
      <Lead>
        When you sign in to Telegram on a new device, it sends a login code. If you are already
        signed in somewhere else, the code usually arrives inside Telegram, not by SMS. This guide
        explains where to look, what to check when no SMS comes, and what to do if you no longer
        have the number.
      </Lead>

      <H2 id="how-telegram-verification-works">How Telegram&apos;s verification works</H2>
      <P>
        After you enter your phone number, the sign-in screen tells you where the code has gone.
        Read it before you wait for a text message:
      </P>
      <UL>
        <LI>
          <Strong>In Telegram on another device.</Strong> Look for the verified chat called
          &ldquo;Telegram&rdquo; on a phone or computer where you are still signed in.
        </LI>
        <LI>
          <Strong>By SMS.</Strong> Telegram may text the code to your number. SMS sign-in is not
          offered in every app: desktop apps may ask you to use a signed-in phone or a QR code.
        </LI>
        <LI>
          <Strong>By phone call.</Strong> Telegram says call codes may be unavailable with some
          carriers, or may require Two-Step Verification.
        </LI>
      </UL>
      <Callout variant="info" title="Check your other devices first">
        Phones, tablets and computers where you have used Telegram may show the code, even if no
        SMS ever arrives.
      </Callout>

      <BlogFigure
        src="/blog/how-telegrams-verification-works.webp"
        alt="Diagram showing how Telegram's verification code system works — app-to-app delivery first, then SMS fallback, then voice call fallback."
        caption="If you are signed in on another device, look there before waiting for an SMS."
      />

      <H2 id="not-arriving">Why the Telegram SMS code isn&apos;t arriving</H2>
      <P>
        If you have no other signed-in device and no SMS has come, check these:
      </P>

      <H3>1. Wrong number entered</H3>
      <P>
        Check the country code (+91 for India) and every digit. The code goes to the number you
        enter, so it must be the number on your Telegram account.
      </P>

      <H3>2. No signal, or the SIM is not active</H3>
      <P>
        Make sure flight mode is off, the SIM for that number is in the phone and switched on, and
        you have signal. On a dual-SIM phone, check both SIMs. An expired or blocked SIM cannot
        receive texts.
      </P>

      <H3>3. The message was filtered</H3>
      <P>
        Look in your messaging app&apos;s spam or blocked folder, and on iPhone in the filtered or
        unknown senders list.
      </P>

      <H3>4. Too many requests</H3>
      <P>
        Asking for code after code can get you temporarily limited. Stop, wait as long as Telegram
        tells you, then try once.
      </P>

      <H3>5. A network or operator delay</H3>
      <P>
        Restart the phone and try again later. If other texts and bank OTPs are also missing, ask
        your operator.
      </P>
      <Callout variant="info" title="You do not need to switch DND off">
        DND blocks promotional messages, not one-time passwords. A missing login code is not a
        reason to unblock promotions.
      </Callout>

      <BlogFigure
        src="/blog/why-telegram-sms-code-isnt-arriving.webp"
        alt="Diagram of places a login SMS can be stopped: rate limits, the delivery route, a spam filter, or weak signal and flight mode."
        caption="Places an SMS code can get stuck on its way to your phone."
      />

      <BlogInlineCta
        title="Sending OTPs to Indian users yourself?"
        body="If you run login or verification flows for an Indian audience, you can send OTPs with SMSLocal. Test it before you commit."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="step-by-step-fix">Step-by-step fix</H2>
      <OL>
        <LI><Strong>Check your other devices</Strong> for the &ldquo;Telegram&rdquo; chat.</LI>
        <LI><Strong>Check the number and country code</Strong> you typed.</LI>
        <LI><Strong>Check signal, flight mode and the SIM</Strong>, then look in spam folders.</LI>
        <LI><Strong>Restart the phone</Strong> and request one new code.</LI>
        <LI>
          <Strong>Use another option on the sign-in screen</Strong>, such as a call or QR code, if
          one is shown.
        </LI>
        <LI>
          <Strong>Get help.</Strong> If SMS problems persist across apps, see our{" "}
          <A href="/blog/sms-activation/">SMS not working guide</A>. Telegram lists its help
          options in its <A href="https://telegram.org/faq">FAQ</A>.
        </LI>
      </OL>

      <H2 id="voice-call-alternative">Using the voice call option</H2>
      <P>
        If the sign-in screen offers a phone call, choose it and answer the call to hear your code.
        If there is no call option, Telegram may not offer calls for your carrier or account. Do not
        share the code with anyone who calls or messages you asking for it.
      </P>

      <H2 id="account-recovery">What to do if you&apos;ve lost access to the phone number</H2>
      <OL>
        <LI>
          <Strong>Still signed in somewhere?</Strong> Change your account to your new number in
          Telegram&apos;s settings before you lose that session.
        </LI>
        <LI>
          <Strong>Lost the SIM but still own the number?</Strong> Ask your operator for a
          replacement SIM, then sign in as usual.
        </LI>
        <LI>
          <Strong>Neither?</Strong> Your options are very limited, because the account is tied to
          the number. See Telegram&apos;s{" "}
          <A href={"https://telegram.org/support"}>support page</A>. A new account on a new number
          does not bring back the old account or its chats.
        </LI>
      </OL>

      <H2 id="security">Security implications of SMS verification</H2>
      <P>
        <A href="https://core.telegram.org/api/auth">Telegram</A>&apos;s SMS-based
        login has a known security limitation: anyone who can intercept
        or forward your SMS (via a SIM-swap attack, for example) can log into your Telegram account.
        To reduce this risk:
      </P>
      <UL>
        <LI>
          <Strong>Enable Two-Step Verification</Strong> — Settings → Privacy and Security → Two-
          Step Verification. This adds a password requirement on top of the SMS code. Even if
          someone receives your verification SMS, they cannot log in without the password.
        </LI>
        <LI>
          <Strong>Add a recovery email</Strong> — set it up with Two-Step Verification so that you
          can get back in if you forget the password.
        </LI>
        <LI>
          <Strong>Monitor active sessions</Strong> — Settings → Devices (or Active Sessions). Review
          and terminate any sessions you don&apos;t recognise.
        </LI>
      </UL>

      <FigureTable
        columns={["Threat", "Risk without 2SV", "Risk with 2SV enabled"]}
        rows={[
          ["SIM-swap attack", "Account at risk", "Attacker also needs your password"],
          ["SMS interception", "Account accessible", "Password still required"],
          ["Lost phone", "Finder may open your chats", "End that session from another device"],
          ["Phishing for code", "Account at risk", "Never share either the code or the password"],
        ]}
        caption="Two-Step Verification (2SV) is Telegram's built-in protection against SMS-based account takeovers."
      />

      <H2 id="faq">Frequently asked questions</H2>

      <BlogFaq>
        <BlogFaqItem q={"How long does the Telegram verification code take to arrive in India?"}>
        {"Delivery time varies with your network and operator. If the code does not arrive, check the number you entered and your signal, then use the resend or call option if Telegram shows one. Telegram says call codes may not be available with some carriers, or may need Two-Step Verification."}
        </BlogFaqItem>

        <BlogFaqItem q={"I got the code on another device but I don't have that device with me"}>
        {"A code sent to another Telegram session arrives inside the app, not by SMS. Use that device if you can. If you cannot, check which other sign-in options Telegram offers on the screen."}
        </BlogFaqItem>

        <BlogFaqItem q={"Can I use a virtual number or VoIP number for Telegram?"}>
        {"A virtual or VoIP number may not work with Telegram. A number on your own SIM is the safer choice, because you may need it again to sign in. Do not use a shared public number: other people can read its codes."}
        </BlogFaqItem>

        <BlogFaqItem q={"The code expired before I could enter it — what now?"}>
        {"Request a new code from the verification screen, then enter the newest code you receive."}
        </BlogFaqItem>

        <BlogFaqItem q={"Does Telegram use the same number for OTP every time?"}>
        {"Not necessarily. Codes can arrive from different sender names or numbers. Never share a login code with anyone, whoever asks for it."}
        </BlogFaqItem>
      </BlogFaq>

      <Callout variant="warning" title="A code you did not ask for">
        If you receive a login code without requesting one, someone may be attempting to log into
        your account. Do not share the code with anyone.
      </Callout>

      <Callout variant="tip" title="Still getting no SMS on your phone in general?">
        If Telegram isn&apos;t the only app failing to deliver codes — OTPs from banks, Gmail,
        or other services are also missing — the issue is your phone or SIM, not Telegram. Our{" "}
        <A href="/blog/sms-activation/">SMS not working troubleshooting guide</A> covers every
        device-level fix, from Android message settings to SMSC numbers and dual-SIM configuration.
      </Callout>

      <Callout variant="tip" title="Building SMS OTP into your own app?">
        If you&apos;re a developer building your own SMS verification flow, SMSLocal&apos;s OTP
        route can send login codes to Indian numbers.{" "}
        <A href="/developers/sms-api/">See the API documentation</A> or{" "}
        <A href="/signup/">start your trial</A>.
      </Callout>
    </>
  )
}
