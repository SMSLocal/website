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
import { BlogFaq } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"

const FAQ_ITEMS = [
  {
    q: "What is an SMS message app?",
    a: (
      <>
        It is the app on your phone that sends and receives text messages over your mobile
        operator&apos;s network. Phones come with a messaging app, and on Android you can usually
        choose another one as the default.
      </>
    ),
  },
  {
    q: "Which SMS message app should I use?",
    a: (
      <>
        Start with the app already on your phone. If you want different features, compare options
        in our <A href="/blog/best-sms-apps-for-android/">guide to SMS apps for Android</A>, and
        check each app&apos;s ads, updates and data practices.
      </>
    ),
  },
  {
    q: "Is there an SMS message app for PC?",
    a: (
      <>
        You can use your phone&apos;s messages on a computer. Android users can try Google
        Messages for web or Microsoft Phone Link. iPhone users can use Phone Link on Windows,
        with limits, or Apple&apos;s own features on a Mac. See our{" "}
        <A href="/blog/receive-sms-messages-on-your-computer/">
          guide to receiving SMS on a computer
        </A>
        .
      </>
    ),
  },
  {
    q: "Can an SMS message app send OTPs and business messages?",
    a: (
      <>
        A personal messaging app is for your own conversations and can receive OTPs. Sending
        business OTPs or campaigns to customers in India needs a business SMS service and DLT
        registration. See <A href="/products/otp-sms/">OTP SMS</A> and{" "}
        <A href="/products/quick-sms/">Quick SMS</A>.
      </>
    ),
  },
  {
    q: "Does the SMS message app matter for message delivery?",
    a: (
      <>
        SMS travels over the mobile network, so the network and the sender matter most. App
        settings can still affect what you see: blocking, spam filtering, permissions or the
        wrong default app can hide a message or stop it being sent.
      </>
    ),
  },
  {
    q: "What is the difference between an SMS app and a chat app like WhatsApp?",
    a: (
      <>
        SMS uses your phone number and the mobile network and does not need an internet
        connection. WhatsApp and similar chat apps send over the internet, and both people
        normally need the same app. Some SMS apps also offer RCS chats, which use mobile data or
        Wi-Fi.
      </>
    ),
  },
]

export default function SmsMessageAppPost() {
  return (
    <>
      <Lead>
        An SMS message app is the software that sends and receives text messages on your phone.
        This guide covers which app you are likely to have, how to use your messages on a
        computer, when you might switch, and how business SMS is different.
      </Lead>

      <H2 id="what-is-an-sms-app">What an SMS message app actually does</H2>
      <P>
        The app shows your text conversations and lets you reply. The SMS themselves travel over
        your mobile operator&apos;s network. Some apps add features such as spam filtering,
        scheduled messages or RCS chats. RCS is a different service from SMS and uses{" "}
        <A href="https://support.google.com/messages/answer/7189714?hl=en-IN">
          mobile data or Wi-Fi
        </A>
        .
      </P>

      <H2 id="default-apps-by-platform">The messaging app on each platform</H2>
      <FigureTable
        columns={["Your device", "What you will usually use", "Worth knowing"]}
        rows={[
          ["Android phone", "Google Messages or the maker's own app", "Check which app is set as default"],
          ["Samsung Galaxy", "Depends on the phone, region and software", "Samsung Messages is discontinued in the US"],
          ["iPhone", "Apple's Messages app", "Handles iMessage, SMS and, where supported, RCS"],
          ["Windows PC", "Phone Link", "Connects to your phone; iPhone has limits"],
          ["Mac", "Apple's Messages app", "Needs Apple's iPhone settings turned on"],
        ]}
        caption="Phones differ. The app on yours depends on its maker, region and software."
      />

      <H3>Android</H3>
      <P>
        Many Android phones use Google Messages, but some makers include their own app. Look in
        your phone&apos;s default app settings to see which one handles SMS.
      </P>
      <P>
        <Strong>Samsung phones:</Strong> do not assume yours uses Samsung Messages. Samsung&apos;s
        US website says{" "}
        <A href="https://www.samsung.com/us/apps/samsung-messages">
          Samsung Messages has been discontinued
        </A>{" "}
        and asks users to move to Google Messages. That notice applies to the US only, and we did
        not find a matching confirmation for India. Check the app on your phone and Samsung
        India&apos;s support.
      </P>
      <P>
        To compare other choices, see our{" "}
        <A href="/blog/best-sms-apps-for-android/">guide to SMS apps for Android</A>.
      </P>

      <H3>iPhone</H3>
      <P>
        Apple&apos;s Messages app is where you read and send both iMessage and SMS. iMessage goes
        over mobile data or Wi-Fi between Apple devices, while SMS uses the mobile network.
      </P>

      <H3>Using your messages on a computer</H3>
      <P>
        <Strong>Windows:</Strong>{" "}
        <A href="https://support.microsoft.com/en-us/topic/phone-link-requirements-and-setup-cd2a1ee7-75a7-66a6-9d4e-bf22e735f9e3">
          Phone Link
        </A>{" "}
        works with supported Android phones and iPhones. You may be asked to sign in to a
        Microsoft account when setting it up with Android. With an iPhone it uses Bluetooth, and
        Microsoft lists{" "}
        <A href="https://support.microsoft.com/en-us/windows/apps/phonelink/send-and-receive-text-messages-from-your-pc">
          limits
        </A>
        : no sending or receiving images or GIFs, no creating or replying to group messages, and
        the history shown on the PC goes away when Bluetooth disconnects.
      </P>
      <P>
        <Strong>A web browser, with Android:</Strong> to set up Google Messages for web, follow{" "}
        <A href="https://support.google.com/messages/answer/7611075?hl=en">
          Google&apos;s current pairing steps
        </A>
        :
      </P>
      <OL>
        <LI>In Google Messages on your phone, choose your Google Account.</LI>
        <LI>
          On the computer, open <InlineCode>messages.google.com/web</InlineCode> and sign in with
          the same account.
        </LI>
        <LI>Your phone shows three emoji. Tap the one that matches the computer screen.</LI>
      </OL>
      <P>
        Google says only one computer can be active at a time. Unpair when you use a shared or
        public computer. Pairing screens can differ, so follow what Google shows you.
      </P>
      <P>
        <Strong>Mac:</Strong> use{" "}
        <A href="https://support.apple.com/en-in/102545">
          Messages in iCloud or Text Message Forwarding
        </A>{" "}
        to see your iPhone&apos;s texts. Our{" "}
        <A href="/blog/receive-sms-messages-on-your-computer/">
          guide to receiving SMS on a computer
        </A>{" "}
        has more detail.
      </P>

      <Callout variant="tip" title="Switching your default SMS app on Android">
        Choose the default SMS app in your phone&apos;s app settings. Menu names differ between
        phones. Your existing SMS will often appear in the new app, but this is not guaranteed for
        every kind of message or feature, so back up anything important first.
      </Callout>

      <H2 id="choosing-the-right-one">When to look beyond the app you have</H2>
      <P>
        The app on your phone may do everything you need. You might try another one if you want:
      </P>
      <UL>
        <LI>more control over colours, fonts or notifications;</LI>
        <LI>open-source code;</LI>
        <LI>your Android texts on several devices;</LI>
        <LI>extra privacy settings, such as a passcode lock.</LI>
      </UL>
      <P>
        An SMS app can read your messages, including login codes. Before you install one, check
        who makes it, when it was last updated, whether it has ads, and what data it says it
        collects.
      </P>

      <H2 id="business-messaging-apps">SMS message apps vs. business SMS platforms</H2>
      <P>
        A personal app is built for your own conversations from your own number. A business SMS
        platform is built to send messages such as OTPs, alerts and campaigns to customers.
      </P>
      <FigureTable
        columns={["", "Personal SMS app", "Business SMS platform"]}
        rows={[
          ["Sends from", "Your own phone number", "A registered sender ID"],
          ["Made for", "Personal conversations", "Business messages to many people"],
          ["DLT registration in India", "Not part of the app", "Needed for business sending"],
          ["Delivery information", "Limited, depends on the app", "Delivery reports, depends on the provider"],
        ]}
      />
      <P>
        In India, business SMS uses DLT registration for the sender, sender ID and message
        templates, and promotional messages are subject to customer preference rules. See{" "}
        <A href="/blog/send-sms-online/">how to send SMS online in India</A>.
      </P>

      <BlogInlineCta
        title="Need to send SMS to customers?"
        body="SMSLocal offers business SMS for registered senders in India."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq items={FAQ_ITEMS} />

      <P>
        Google, Samsung, Microsoft and Apple pages linked here were checked on 30 November 2026.
        We have not tested these steps on every phone and computer.
      </P>
    </>
  )
}
