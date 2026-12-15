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

export default function GmailPasswordRecoveryPost() {
  return (
    <>
      <Lead>
        To recover a Gmail password by SMS, enter your email on the sign-in screen, choose
        &quot;Forgot password?&quot;, then &quot;Try another way&quot; until Google offers a text
        to your recovery phone. Enter the code and set a new password. Below: each step, what to do
        when the code does not arrive, and what to try if SMS is not an option.
      </Lead>

      <Callout variant="warning" title="If you are locked out right now">
        Go to the <Strong>&quot;Recovery SMS not arriving&quot;</Strong> section below. If SMS does
        not work, use{" "}
        <A href="https://accounts.google.com/signin/recovery">Google&apos;s account recovery</A>.
        It does not guarantee that you will get the account back. Never give a recovery code or
        your password to anyone who offers to recover it for you.
      </Callout>

      <H2 id="how-it-works">How Gmail&apos;s SMS recovery works</H2>
      <P>
        A <Strong>recovery phone</Strong> is a number you add to your Google Account. During
        account recovery, Google may offer to send a code to it by{" "}
        <A href="/blog/what-is-sms/">SMS</A>. You enter the code to continue. Which options you
        see can differ from one attempt to another, so SMS is not always offered.
      </P>

      <BlogFigure
        src="/blog/how-gmails-sms-recovery-works.webp"
        alt="Diagram of SMS recovery: you enter your email address, Google texts a code to the phone on file, you type the code, and then set a new password."
        caption="A simplified view of SMS recovery. The screens and checks you get from Google may differ."
      />

      <H2 id="setup">Setting up SMS recovery (do this before you need it)</H2>
      <OL>
        <LI>
          Open <A href="https://myaccount.google.com/">your Google Account</A> and choose{" "}
          <Strong>Security &amp; sign-in</Strong>.
        </LI>
        <LI>
          Under <Strong>&quot;How you sign in to Google&quot;</Strong>, choose{" "}
          <Strong>Recovery phone</Strong>.
        </LI>
        <LI>
          Add your mobile number with its country code, <InlineCode>+91</InlineCode> for India.
        </LI>
        <LI>Follow the steps to confirm the number.</LI>
        <LI>
          Add a <Strong>recovery email</Strong> too, so you are not relying on one phone.
        </LI>
      </OL>
      <Callout variant="warning" title="A new number may not work straight away">
        Google says that adding or changing a recovery phone{" "}
        <A href="https://support.google.com/accounts/answer/183723?hl=en">
          may take up to 7 days to take effect
        </A>
        , and it may keep sending codes to your previous details for 7 days. Set it up before you
        need it. Google also advises against using a Google Voice number for recovery.
      </Callout>

      <BlogFigure
        src="/blog/recovering-gmail-password-with-sms.webp"
        alt="Three simplified screens: enter your email address, enter the code that was texted to you, and see that the password has been updated."
        caption="The three basic stages. These are illustrations, not Google's actual screens."
      />

      <H2 id="recovering">Recovering your Gmail password with SMS</H2>
      <OL>
        <LI>
          On the sign-in screen, enter your email address and choose <Strong>Next</Strong>.
        </LI>
        <LI>
          Choose <Strong>&quot;Forgot password?&quot;</Strong>.
        </LI>
        <LI>
          Answer what you can. If you cannot, look for <Strong>&quot;Try another way&quot;</Strong>.
        </LI>
        <LI>If Google offers a text message to your recovery phone, choose it.</LI>
        <LI>Enter the code from the SMS.</LI>
        <LI>Follow the steps to set a new password.</LI>
      </OL>

      <BlogInlineCta
        title="Does your business send OTPs?"
        body="SMSLocal offers OTP SMS for businesses, with delivery reports. This is for companies sending their own codes, not for recovering a Google Account."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="not-arriving">Recovery SMS not arriving</H2>
      <P>
        Wait a little, then work through these. Google lists several{" "}
        <A href="https://support.google.com/accounts/answer/148367?hl=en">
          reasons a code may not arrive
        </A>
        .
      </P>

      <H3>1. Use only the newest code</H3>
      <P>
        If you ask for several codes, Google says only the most recent one works. There is also a
        limit on how many you can request in a day. If you reach it, wait 24 hours and try again.
      </P>

      <H3>2. Check the number Google shows</H3>
      <P>
        Google may show part of your recovery number. If it is an old number, use another recovery
        option.
      </P>

      <H3>3. Check your messages and phone</H3>
      <P>
        Look in spam and blocked folders, and check every messaging app you use. Make sure you have
        signal, then restart the phone. Our{" "}
        <A href="/blog/sms-activation/">SMS not working guide</A> has more checks.
      </P>

      <H3>4. Ask your mobile operator</H3>
      <P>
        If you recently moved your number to another operator, text messages may not work at once.
        Google also says a provider might block messages from shortcodes by mistake. Ask your
        operator to allow messages from Google.
      </P>

      <H3>5. Try another recovery method</H3>
      <P>
        Choose <Strong>&quot;Try another way&quot;</Strong> if you see it. Depending on your
        account, the options may include:
      </P>
      <UL>
        <LI>A phone call with the code</LI>
        <LI>A code sent to your recovery email</LI>
        <LI>A prompt on a device where you are already signed in</LI>
        <LI>A passkey or security key you set up earlier</LI>
      </UL>

      <H2 id="account-recovery-form">Google account recovery (when other options fail)</H2>
      <P>
        Use{" "}
        <A href="https://accounts.google.com/signin/recovery">Google&apos;s account recovery</A>{" "}
        and answer its questions as accurately as you can. See Google&apos;s{" "}
        <A href="https://support.google.com/accounts/answer/7682439?hl=en">recovery help</A>.
        Google says wrong guesses will not remove you from the process. These steps might not work
        for a work or school account, so ask its administrator.
      </P>
      <P>
        You may see a{" "}
        <A href="https://support.google.com/accounts/answer/9412469?hl=en">security hold</A>.
        Google says a request can be delayed by a few hours or several days, depending on risk
        factors, and for example longer if you use 2-Step Verification. There is no fixed time,
        and recovery is not guaranteed.
      </P>

      <BlogFigure
        src="/blog/account-recovery-form-last-resort.webp"
        alt="Illustrated account recovery form with fields for a remembered password and account details, beside notes saying review can take several days and success is not guaranteed."
        caption="An illustration, not Google's actual form. Its questions can differ."
      />

      <H2 id="security-tips">Security tips so you are less likely to need recovery</H2>

      <H3>Do not rely on SMS alone</H3>
      <UL>
        <LI>
          Where you can, use a <Strong>passkey</Strong>, a Google prompt or an authenticator app.
        </LI>
        <LI>
          Save your <Strong>backup codes</Strong> somewhere safe.
        </LI>
        <LI>
          Keep both a recovery phone and a recovery email up to date.
        </LI>
      </UL>

      <H3>Watch for SIM-swap warning signs</H3>
      <P>
        In a SIM swap, someone gets your number moved to their SIM. If your phone loses service for
        no clear reason and it does not return, contact your operator from another phone. Also
        check your bank and email accounts.
      </P>

      <H2 id="faq">FAQ</H2>
      <BlogFaq>
        <BlogFaqItem q={"Why does Google sometimes skip SMS recovery?"}>
        {"Google decides which recovery options to offer. If an attempt looks unusual, for example from a new device or place, it may not offer SMS and may ask you to verify another way."}
        </BlogFaqItem>

        <BlogFaqItem q={"My recovery phone is an old number I don't have anymore. What do I do?"}>
        {"If you can still sign in, update the number in your Google Account security settings. Google says a change can take up to 7 days to apply, and codes may still go to your previous details during that time. If you cannot sign in, use Google's account recovery and answer its questions. Recovery is not guaranteed."}
        </BlogFaqItem>

        <BlogFaqItem q={"Can I use a friend's number for recovery?"}>
          It is a bad idea. A recovery phone helps prove that an account is yours, so someone who
          has that number could receive your recovery codes. Use a number that you control.
        </BlogFaqItem>

        <BlogFaqItem q={"How long is the SMS code valid?"}>
        {"Recovery codes expire. Enter the newest code as soon as it arrives, and request a new one if it no longer works."}
        </BlogFaqItem>

        <BlogFaqItem q={"Does DND block Gmail recovery SMS?"}>
        {"DND is meant to block promotional messages, not one-time passwords. If a recovery code does not arrive, check the recovery number, your signal and your phone's blocked-sender settings first."}
        </BlogFaqItem>
      </BlogFaq>

      <Callout variant="tip" title="Other codes not arriving either?">
        If codes from banks or other apps are missing too, the cause may be your phone, SIM or
        operator. See our <A href="/blog/sms-activation/">SMS not working troubleshooting guide</A>.
      </Callout>

      <Callout variant="tip" title="For developers integrating OTP">
        If your product sends its own codes, see{" "}
        <A href="/products/otp-sms/">SMSLocal OTP SMS</A> and the{" "}
        <A href="/developers/api-docs/">API reference</A>.
      </Callout>

      <P>
        Google&apos;s help pages linked here were checked on 30 November 2026. Google can change its
        screens and rules. SMSLocal is not connected with Google and cannot recover Google
        Accounts.
      </P>
    </>
  )
}
