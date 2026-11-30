import {
  A,
  BlogFigure,
  Callout,
  FigureTable,
  H2,
  H3,
  LI,
  Lead,
  P,
  Strong,
  UL,
} from "@/components/blog/blog-prose"
import { BlogFaq } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"

const PLAY = "https://play.google.com/store/apps/details?id="

const FAQ_ITEMS = [
  {
    q: "Which is the best SMS app for Android in India in 2026?",
    a: (
      <>
        For most people we suggest starting with Google Messages, or the messaging app already on
        your phone. This is our recommendation from published information, not the result of a lab
        test.
      </>
    ),
  },
  {
    q: "Can I use two SMS apps on one Android phone?",
    a: (
      <>
        You can install more than one, but you choose one as the default SMS app in your
        phone&apos;s settings. The default app handles sending and receiving.
      </>
    ),
  },
  {
    q: "Which SMS app works best with Jio and Airtel in India?",
    a: (
      <>
        SMS itself is delivered by your operator, so you do not need a special app for an operator.
        For RCS chat features, check Google Messages settings: availability depends on your phone,
        app and operator.
      </>
    ),
  },
  {
    q: "What is the best Android SMS app with no ads?",
    a: (
      <>
        Check each app&apos;s store listing before you install it. On 30 November 2026 the Google
        Play listings for Textra, Chomp SMS and Pulse SMS said they contain ads. QKSMS describes
        itself as ad-free, but its Play listing was last updated in February 2021.
      </>
    ),
  },
  {
    q: "Which SMS app is best for receiving OTPs on Android?",
    a: (
      <>
        Use an app you trust with login codes, because an SMS app can read them. If codes are not
        arriving, see our{" "}
        <A href="/blog/sms-activation/">SMS activation and troubleshooting guide</A>.
      </>
    ),
  },
  {
    q: "Does switching SMS apps affect my existing messages?",
    a: (
      <>
        Your existing SMS will often appear in the new default app, but this is not guaranteed for
        every kind of message or app feature. Back up anything important before you switch.
      </>
    ),
  },
  {
    q: "Which SMS app is best for sending SMS from a laptop or PC?",
    a: (
      <>
        Try Google Messages for web or Microsoft Phone Link first. Both use your own phone. Our{" "}
        <A href="/blog/receive-sms-messages-on-your-computer/">guide to SMS on a computer</A> has
        the steps.
      </>
    ),
  },
  {
    q: "Is there a free SMS app for Android that also supports bulk messaging?",
    a: (
      <>
        Personal messaging apps are not a substitute for a business SMS service. Business SMS in
        India uses DLT registration, approved templates and customer preference rules. For that,
        use a business SMS platform.
      </>
    ),
  },
  {
    q: "Which SMS app is best for Android privacy?",
    a: (
      <>
        We cannot name one as most private without testing it. Compare the Data safety section on
        Google Play, the permissions, whether messages pass through the maker&apos;s servers and
        when the app was last updated. QKSMS is open source, but its Play listing has not been
        updated since February 2021 and says it may collect some app activity and performance data.
      </>
    ),
  },
]

export default function BestSmsAppsForAndroidPost() {
  return (
    <>
      <Lead>
        For most people, the best place to start is Google Messages or the messaging app already on
        the phone. If you want more control over how it looks, or access from other devices, there
        are other apps. Here is what to know about each, including ads, updates and data.
      </Lead>

      <Callout variant="info" title="How we put this guide together">
        We used official help pages, project pages and Google Play listings, checked on 30 November
        2026. We have not run speed, delivery, battery or data tests on these apps. Features and
        store listings change, so check the current listing before you install.
      </Callout>

      <H2 id="quick-pick">Quick pick by what you need</H2>
      <FigureTable
        columns={["What you need", "Start with", "Check first"]}
        rows={[
          ["A simple everyday app", "Google Messages", "RCS depends on phone and operator"],
          ["A Samsung phone", "The app on your phone, or Google Messages", "Samsung Messages support in your region"],
          ["Themes and personal settings", "Textra or Chomp SMS", "Ads and data safety"],
          ["Open-source code", "QKSMS", "No Play update since February 2021"],
          ["Android texts on several devices", "Pulse SMS", "Messages sync through its service; has ads"],
          ["Wider phone control from a PC", "AirDroid", "Current plan limits and permissions"],
          ["Business OTPs and bulk SMS", "A business SMS platform", "DLT registration"],
        ]}
        caption="These are starting points based on published information, not test results."
      />

      <H2 id="google-messages">1. Google Messages: the usual starting point</H2>
      <P>
        <A href={`${PLAY}com.google.android.apps.messaging`}>Google Messages</A> is Google&apos;s
        messaging app, and many Android phones include it.
      </P>
      <H3>Why people choose it</H3>
      <UL>
        <LI>
          <Strong>RCS chats,</Strong> where available, add features such as higher-quality photos
          and typing indicators. RCS can use{" "}
          <A href="https://support.google.com/messages/answer/7189714?hl=en-IN">
            Wi-Fi or mobile data
          </A>
          .
        </LI>
        <LI>
          <Strong>Use on a computer</Strong> through{" "}
          <A href="https://support.google.com/messages/answer/7611075?hl=en">
            Google Messages for web
          </A>
          , paired with your Google Account.
        </LI>
        <LI>
          <Strong>Spam protection</Strong> is described in its store listing.
        </LI>
      </UL>
      <H3>Things to know</H3>
      <UL>
        <LI>RCS is not the same as SMS, and both people need it for RCS features.</LI>
        <LI>
          Google says its end-to-end encryption applies between Google Messages users. Do not
          assume an ordinary SMS is encrypted that way.
        </LI>
        <LI>SMS you send are charged according to your mobile plan.</LI>
      </UL>
      <Callout variant="tip" title="Check your RCS status">
        Open Google Messages settings and look for RCS chats. If it is not available or will not
        connect, check with your operator.
      </Callout>

      <H2 id="samsung-messages">2. Samsung Messages: check your region and phone</H2>
      <P>
        Do not assume every Galaxy phone comes with Samsung Messages or will keep supporting it.
        Samsung&apos;s US website says{" "}
        <A href="https://www.samsung.com/us/apps/samsung-messages">
          Samsung Messages has been discontinued
        </A>{" "}
        and asks users to move to Google Messages. That notice applies to the US only, and says
        users on Android 11 or older are not affected.
      </P>
      <P>
        We did not find a matching confirmation for India. If you use Samsung Messages here, check
        the notices in the app and Samsung India&apos;s support. If you are choosing an app now,
        Google Messages is the safer long-term starting point in our view.
      </P>

      <H2 id="textra-sms">3. Textra SMS: for personal settings</H2>
      <P>
        <A href={`${PLAY}com.textra`}>Textra</A> is an alternative to the app that came with your
        phone. Its listing describes more than 180 themes, bubble and icon colours, scheduled
        messages, message blocking and settings for each conversation.
      </P>
      <UL>
        <LI>
          <Strong>Ads and purchases:</Strong> the Play listing says it contains ads and offers
          in-app purchases.
        </LI>
        <LI>
          <Strong>Data:</Strong> the listing says it may collect and share some kinds of data,
          including location. Read the Data safety section.
        </LI>
      </UL>

      <H2 id="qksms">4. QKSMS: open source, but check its age</H2>
      <P>
        <A href="https://github.com/moezbhatti/qksms">QKSMS</A> is open-source software, released
        under the <Strong>GPL-3.0</Strong> licence. Its{" "}
        <A href={`${PLAY}com.moez.QKSMS`}>Play listing</A> describes it as ad-free.
      </P>
      <Callout variant="warning" title="Not updated on Google Play since 2021">
        On 30 November 2026 the Play listing showed its last update as 24 February 2021. It also
        said the app may collect app activity, and app information and performance data. An app
        that handles login codes should get your careful attention, so consider this before you
        make it your default.
      </Callout>

      <BlogInlineCta
        title="Sending SMS for your business?"
        body="Personal apps are not built for business sending. SMSLocal offers business SMS for registered senders in India."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="pulse-sms">5. Pulse SMS: Android texts on more devices</H2>
      <P>
        <A href={`${PLAY}xyz.klinker.messenger`}>Pulse SMS</A> says it can sync SMS and picture
        messages across devices, so you can send and receive from a computer or tablet. It also
        lists private conversations, search, backup and delayed sending.
      </P>
      <UL>
        <LI>
          <Strong>Android needed:</Strong> Pulse has{" "}
          <A href="https://home.pulsesms.app/ios_support.html">no iPhone app</A>.
        </LI>
        <LI>
          <Strong>Ads and purchases:</Strong> the Play listing says it contains ads and offers
          in-app purchases. Check which features need payment or a Pulse account.
        </LI>
        <LI>
          <Strong>Data:</Strong> the listing says it may collect messages and personal information,
          among other data. Think about this before syncing login codes.
        </LI>
      </UL>

      <H2 id="airdroid">6. AirDroid: wider phone control from a PC</H2>
      <P>
        AirDroid is a phone-management tool rather than only an SMS app. It may suit you if you
        want more than messages on your computer. Its features, free limits and permissions depend
        on the version and plan, so check{" "}
        <A href="https://www.airdroid.com/">AirDroid&apos;s website</A> before installing. If you
        only need SMS, try Google Messages for web or Phone Link first.
      </P>

      <H2 id="chomp-sms">7. Chomp SMS: another customisable app</H2>
      <P>
        <A href={`${PLAY}com.p1.chompsms`}>Chomp SMS</A> lists a passcode lock, privacy options,
        scheduled messages, blocking, backup, dual-SIM support and many display settings.
      </P>
      <UL>
        <LI>
          <Strong>Ads and purchases:</Strong> the Play listing says it contains ads and offers
          in-app purchases.
        </LI>
        <LI>
          <Strong>Data:</Strong> the listing says it may share some data, including location and
          personal information. A passcode lock does not change what the app itself can access.
        </LI>
      </UL>

      <H2 id="business-sms">8. Business SMS: what personal apps do not do</H2>
      <P>
        The apps above are for personal messaging. Do not use them to send business OTPs or
        marketing campaigns. Business SMS in India involves:
      </P>
      <UL>
        <LI>
          <Strong>DLT registration</Strong> for your business, sender ID and message templates.
        </LI>
        <LI>
          <Strong>Customer preferences and consent</Strong> for promotional messages. See{" "}
          <A href="/blog/dnd-services/">DND for SMS senders</A>.
        </LI>
        <LI>
          <Strong>Delivery reports,</Strong> so you can follow what happened to a message.
        </LI>
      </UL>
      <Callout variant="tip" title="Business SMS from a browser">
        See the <A href="/blog/send-sms-online/">guide to sending SMS online in India</A>.
      </Callout>

      <BlogFigure
        src="/blog/ad-funded-web-to-sms-sites-caution.webp"
        alt="Illustration of an unsafe free web-SMS page with a prize pop-up, a fake download button and a request to allow notifications."
        caption="An illustration of warning signs on ad-funded web-SMS pages: pop-ups, fake buttons and notification requests."
      />

      <H2 id="comparison">Comparison from published information</H2>
      <FigureTable
        columns={["App", "Mainly for", "Play listing says it has ads", "Worth knowing"]}
        rows={[
          ["Google Messages", "Everyday messaging and RCS", "No ads label seen", "RCS depends on phone and operator"],
          ["Samsung Messages", "Some Galaxy phones", "Not checked", "Discontinued in the US; India not confirmed"],
          ["Textra SMS", "Personal settings", "Yes", "In-app purchases"],
          ["QKSMS", "Open-source code", "Describes itself as ad-free", "Last Play update February 2021"],
          ["Pulse SMS", "Several devices", "Yes", "Needs Android; syncs messages"],
          ["AirDroid", "Phone control from a PC", "Not checked", "Check current plan limits"],
          ["Chomp SMS", "Personal settings", "Yes", "In-app purchases"],
        ]}
        caption="Checked on 30 November 2026. A missing ads label is not proof that an app has no ads."
      />

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq items={FAQ_ITEMS} />

      <Callout variant="tip" title="Need business SMS?">
        For OTPs, alerts and campaigns, look at a business service.{" "}
        <A href="/company/contact/">Talk to the SMSLocal team</A> or read{" "}
        <A href="/blog/send-sms-online/">how to send SMS online in India</A>.
      </Callout>
    </>
  )
}
