import type { ComponentType } from "react"
import BestFreeSmsPost from "@/content/blog/best-free-sms"
import BestSmsAppsForAndroidPost from "@/content/blog/best-sms-apps-for-android"
import SmsVsMmsPost from "@/content/blog/sms-vs-mms"
import BulkWhatsappMessagingPost from "@/content/blog/bulk-whatsapp-messaging"
import DltRegistrationGuide from "@/content/blog/dlt-registration-guide"
import DndMeansPost from "@/content/blog/dnd-means"
import DndServicesPost from "@/content/blog/dnd-services"
import FreeSmsPost from "@/content/blog/free-sms"
import GmailPasswordRecoveryPost from "@/content/blog/gmail-password-recovery-via-sms"
import ReceiveSmsOnlineIndiaPost from "@/content/blog/receive-sms-online-india"
import ReceiveSmsMessagesOnYourComputerPost from "@/content/blog/receive-sms-messages-on-your-computer"
import AwsSmsPost from "@/content/blog/aws-sms"
import SmsActivationPost from "@/content/blog/sms-activation"
import SendSmsOnlinePost from "@/content/blog/send-sms-online"
import TelegramCodeSmsPost from "@/content/blog/telegram-code-sms"
import WhatIsSmsPost from "@/content/blog/what-is-sms"
import WhatsappMarketingIndiaPost from "@/content/blog/whatsapp-marketing-india"
import WhatsappScamsIndiaPost from "@/content/blog/whatsapp-scams-india"
import SmsMessageAppPost from "@/content/blog/sms-message-app"
import BulkSmsServiceApiPost from "@/content/blog/bulk-sms-service-api"
import BulkSmsPost from "@/content/blog/bulk-sms"
import PromotionalSmsIndiaPost from "@/content/blog/promotional-sms-india"
import TransactionalSmsIndiaPost from "@/content/blog/transactional-sms-india"
import DltTemplateRejectedPost from "@/content/blog/dlt-template-rejected"
import AddSmsToWebsiteAppPost from "@/content/blog/add-sms-to-website-app"
import WhatsappChatbotPost from "@/content/blog/whatsapp-chatbot"
import WhatsappBusinessApiPost from "@/content/blog/whatsapp-business-api"
import WhatsappMarketingSoftwarePost from "@/content/blog/whatsapp-marketing-software"
import OtpSmsServicePost from "@/content/blog/otp-sms-service"
import RcsMessagingIndiaPost from "@/content/blog/rcs-messaging-india"

export type BlogAuthor = {
  name: string
  role: string
}

export type BlogTocItem = {
  id: string
  label: string
}

export type BlogMeta = {
  slug: string
  /** SEO <title> and the canonical article title used in JSON-LD. */
  title: string
  /**
   * On-page <h1>, when it should differ from the SEO `title`. Lets the
   * search-result title stay keyword-led while the visible heading reads
   * naturally. Falls back to `title` when omitted.
   */
  h1?: string
  description: string
  date: string // ISO 8601
  updatedDate?: string // ISO 8601
  readingTime: string
  category: string
  author: BlogAuthor
  /**
   * Path to a real editorial image (JPG). When set, BlogCard and the
   * article hero render this image instead of the fallback gradient
   * panel. Leave undefined only for draft posts before art is ready.
   */
  coverImage?: string
  /** Alt text for the cover image + aria-label for the gradient fallback. */
  coverAlt: string
  toc: BlogTocItem[]
  relatedSlugs?: string[]
  /** Extra focus keywords merged into the page's <meta name="keywords">. */
  keywords?: string[]
}

export type BlogPost = {
  meta: BlogMeta
  Component: ComponentType
}

const TEAM: BlogAuthor = {
  name: "SMSLocal Team",
  role: "Product, compliance & engineering",
}

export const POSTS_BY_SLUG: Record<string, BlogPost> = {
  "dlt-registration-guide": {
    meta: {
      slug: "dlt-registration-guide",
      title: "DLT Registration Guide for Indian Businesses 2026",
      h1: "Getting Through DLT Registration Without Rejections",
      description:
        "Every step, every document, every rejection reason — from Principal Entity signup to first SMS. Based on 7 years onboarding Indian businesses onto DLT.",
      date: "2026-04-15",
      updatedDate: "2026-12-18",
      readingTime: "14 min read",
      category: "Compliance",
      author: TEAM,
      coverImage: "/blog/dlt-registration-guide-for-indian-businesses-2026-hero.webp",
      coverAlt:
        "Overhead still life of a neat stack of cream paper documents, a closed fountain pen, a small brass stamp, folded reading glasses, and a green leaf sprig on a wooden desk.",
      toc: [
        { id: "why-dlt-exists", label: "Why DLT exists" },
        { id: "who-needs-it", label: "Who actually needs DLT" },
        { id: "the-four-things", label: "The four things you'll register" },
        { id: "principal-entity", label: "Step 1: Principal Entity" },
        { id: "header", label: "Step 2: Header (sender ID)" },
        { id: "template", label: "Step 3: Content Template" },
        { id: "consent", label: "Step 4: Consent capture" },
        { id: "pick-platform", label: "Picking your DLT platform" },
        { id: "rejections", label: "Common rejection reasons" },
        { id: "timelines", label: "Realistic timelines" },
        { id: "after-approval", label: "After approval: Day 1 sends" },
        { id: "ongoing", label: "Ongoing obligations" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["bulk-sms", "dnd-services", "send-sms-online", "aws-sms", "bulk-sms-service-api", "otp-sms-service"],
    },
    Component: DltRegistrationGuide,
  },

  "dnd-means": {
    meta: {
      slug: "dnd-means",
      title: "DND Full Form and Meaning: How to Activate It",
      h1: "DND Full Form and Meaning: What Do Not Disturb Blocks",
      description:
        "DND full form is Do Not Disturb. See what it blocks, how to activate it on Jio, Airtel, Vi and BSNL, and what to do if promotional SMS still reach you.",
      date: "2026-03-28",
      updatedDate: "2026-12-19",
      readingTime: "9 min read",
      category: "Consumer",
      author: TEAM,
      coverImage: "/blog/dnd-meaning-what-it-is-and-how-to-activate-it-hero.webp",
      coverAlt:
        "Smartphone lying face-down on a warm linen tablecloth beside a ceramic coffee cup with rising steam, reading glasses, and a small vase with a single white flower in soft morning light.",
      toc: [
        { id: "what-dnd-is", label: "What DND actually is" },
        { id: "what-dnd-blocks", label: "What DND blocks and doesn't block" },
        { id: "why-it-exists", label: "Why DND exists" },
        { id: "how-to-activate", label: "How to activate DND on your number" },
        { id: "still-getting-spam", label: "Still getting promotional SMS?" },
        { id: "limitations", label: "Limitations and edge cases" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["dnd-services", "receive-sms-online-india", "promotional-sms-india", "transactional-sms-india"],
    },
    Component: DndMeansPost,
  },

  "dnd-services": {
    meta: {
      slug: "dnd-services",
      title: "DND Services for SMS Senders: Compliance Guide",
      h1: "What DND Compliance Requires of Every SMS Sender",
      description:
        "A practical guide to DND for SMS senders in India — DND checks, send windows, consent rules, and the violations that get your sender ID suspended.",
      date: "2026-03-30",
      updatedDate: "2026-12-18",
      readingTime: "11 min read",
      category: "Compliance",
      author: TEAM,
      coverImage: "/blog/dnd-services-for-sms-senders-compliance-guide-hero.webp",
      coverAlt:
        "Portrait of a focused Indian woman compliance analyst in professional attire, seated thoughtfully at a modern office desk with a blurred leafy plant and warm lamp glow behind her.",
      toc: [
        { id: "what-it-means-for-senders", label: "What DND means for senders" },
        { id: "how-scrubbing-works", label: "How scrubbing actually works" },
        {
          id: "promotional-vs-transactional",
          label: "Promotional vs. transactional",
        },
        { id: "how-to-check", label: "How to check if a number is on DND" },
        { id: "send-windows", label: "Send windows" },
        { id: "consent", label: "Consent" },
        { id: "penalties", label: "Penalties" },
        { id: "practical-playbook", label: "Practical playbook" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["dlt-registration-guide", "dnd-means", "bulk-sms", "promotional-sms-india", "transactional-sms-india"],
    },
    Component: DndServicesPost,
  },

  "receive-sms-online-india": {
    meta: {
      slug: "receive-sms-online-india",
      title: "Receive SMS Online India: How It Works & Risks",
      h1: "Temporary Indian Numbers: How They Work, and the Risks",
      description:
        "How receive-SMS-online and temporary number services work, the risks of a shared inbox, what to check before paying, and safer choices for OTPs and privacy.",
      date: "2026-03-14",
      updatedDate: "2026-11-30",
      readingTime: "4 min read",
      category: "Consumer",
      author: TEAM,
      coverAlt:
        "Receive SMS online in India: how it works and the risks.",
      toc: [
        { id: "how-it-works", label: "How receive-SMS-online works" },
        { id: "legit-uses", label: "Lower-risk uses" },
        { id: "not-legit", label: "When not to use one" },
        { id: "tradeoffs", label: "Practical tradeoffs" },
        { id: "what-to-look-for", label: "Before you pay" },
        { id: "better-alternatives", label: "Better alternatives" },
        { id: "if-youre-a-business", label: "Limiting misuse (business)" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["receive-sms-messages-on-your-computer", "dnd-means", "send-sms-online"],
    },
    Component: ReceiveSmsOnlineIndiaPost,
  },

  "receive-sms-messages-on-your-computer": {
    meta: {
      slug: "receive-sms-messages-on-your-computer",
      title: "How to Receive SMS on Your Computer in 2026",
      h1: "Reading Your Phone's Texts on a PC or Mac",
      description:
        "Read and reply to your own SMS on a Windows PC or Mac with your real number: Phone Link for Android and iPhone, Google Messages for web and Apple’s options.",
      date: "2026-07-16",
      updatedDate: "2026-11-30",
      readingTime: "4 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/receive-sms-messages-on-your-computer-hero.webp",
      coverAlt:
        "Illustration of SMS messages appearing on a computer screen next to a smartphone, showing a phone-to-PC message mirroring setup.",
      toc: [
        { id: "quick-pick", label: "Quick pick by platform" },
        { id: "windows-phone-link", label: "Windows: Phone Link" },
        { id: "google-messages-web", label: "Google Messages for web" },
        { id: "samsung-flow", label: "Samsung phones" },
        { id: "iphone-mac", label: "iPhone with Mac or iPad" },
        { id: "third-party-apps", label: "Other apps" },
        { id: "business-use", label: "No phone at all (business)" },
        { id: "troubleshooting", label: "Troubleshooting" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["receive-sms-online-india", "best-sms-apps-for-android", "send-sms-online"],
    },
    Component: ReceiveSmsMessagesOnYourComputerPost,
  },

  "aws-sms": {
    meta: {
      slug: "aws-sms",
      title: "AWS SMS: Amazon SNS & End User Messaging",
      h1: "Sending SMS on AWS with SNS and End User Messaging",
      description:
        "Send SMS on AWS with Amazon SNS and End User Messaging after Pinpoint's end of support: the two compared, India DLT setup, the sandbox and limits.",
      date: "2026-07-17",
      updatedDate: "2026-12-04",
      readingTime: "10 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/aws-sms-hero.webp",
      coverAlt:
        "Illustration of sending SMS on AWS — an Amazon SNS publish call delivering a text message to a phone, with a dark navy and cyan interface.",
      toc: [
        { id: "two-ways", label: "The two ways AWS sends SMS" },
        { id: "amazon-sns", label: "Amazon SNS" },
        { id: "end-user-messaging", label: "AWS End User Messaging" },
        { id: "india-dlt", label: "Sending SMS in India: DLT" },
        { id: "sandbox-limits", label: "Sandbox & spend limits" },
        { id: "pricing", label: "AWS SMS pricing" },
        { id: "setup-checklist", label: "Setup checklist" },
        { id: "aws-vs-provider", label: "AWS vs a dedicated provider" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["send-sms-online", "dlt-registration-guide", "receive-sms-messages-on-your-computer", "bulk-sms-service-api", "bulk-sms"],
    },
    Component: AwsSmsPost,
  },

  "sms-activation": {
    meta: {
      slug: "sms-activation",
      title: "SMS Not Working? Activate & Fix It Fast (India)",
      h1: "Fixing a Phone That Will Not Send or Receive Texts",
      description:
        "SMS not sending or receiving in India? Phone checks, where to get your operator’s message centre (SMSC) number, iMessage, new-SIM delays and missing OTPs.",
      date: "2026-02-22",
      updatedDate: "2026-11-30",
      readingTime: "4 min read",
      category: "Troubleshooting",
      author: TEAM,
      coverImage: "/blog/sms-not-working-activation-troubleshooting-guide-hero.webp",
      coverAlt:
        "Graphic titled SMS not working on your phone, showing a message that failed to send and a list of quick checks.",
      toc: [
        { id: "quick-fix", label: "Quick checks first" },
        { id: "device-level", label: "Device-level checks" },
        { id: "smsc-numbers", label: "Your SMSC number" },
        { id: "carrier-level", label: "Carrier-level issues" },
        { id: "otp-not-arriving", label: "When OTPs aren't arriving" },
        { id: "business-side", label: "If you're the business sending" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["telegram-code-sms", "best-sms-apps-for-android", "gmail-password-recovery-via-sms", "otp-sms-service"],
    },
    Component: SmsActivationPost,
  },

  "gmail-password-recovery-via-sms": {
    meta: {
      slug: "gmail-password-recovery-via-sms",
      title: "Gmail Password Recovery via SMS: Step by Step",
      h1: "Gmail Password Recovery via SMS, Step by Step",
      description:
        "Step-by-step guide to Gmail's SMS recovery — setup, why the SMS won't arrive, the account recovery form, and how to protect your phone from SIM-swap attacks.",
      date: "2026-02-08",
      updatedDate: "2026-12-15",
      readingTime: "4 min read",
      category: "Security",
      author: TEAM,
      coverImage: "/blog/gmail-password-recovery-via-sms-hero.webp",
      coverAlt:
        "Abstract illustration representing Gmail password recovery via SMS — phone receiving a verification code to regain access to a Google account.",
      toc: [
        { id: "how-it-works", label: "How Gmail SMS recovery works" },
        { id: "setup", label: "Setting up SMS recovery" },
        { id: "recovering", label: "Recovering your password" },
        { id: "not-arriving", label: "Recovery SMS not arriving" },
        {
          id: "account-recovery-form",
          label: "Google account recovery",
        },
        { id: "security-tips", label: "Security tips" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["sms-activation", "telegram-code-sms", "send-sms-online"],
    },
    Component: GmailPasswordRecoveryPost,
  },

  "send-sms-online": {
    meta: {
      slug: "send-sms-online",
      title: "Send SMS Online India: 4 Methods & When to Use",
      h1: "Four Ways to Send SMS From a Browser in India",
      description:
        "Web-to-SMS dashboard, SMS API, bulk platform, or WhatsApp Business API — a practical comparison of how to send SMS online in India with the legal requirements.",
      date: "2026-01-18",
      updatedDate: "2026-12-19",
      readingTime: "11 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/send-sms-online-india-4-methods-when-to-use-hero.webp",
      coverAlt:
        "Portrait of an Indian small-business owner in his mid-30s in a casual smart shirt, seated at a softly lit cafe table with a ceramic coffee cup and a closed leather notebook in front of him.",
      toc: [
        { id: "who-sends-online", label: "Who sends SMS online and why" },
        { id: "ways-to-send", label: "The four ways" },
        { id: "web-to-sms", label: "Web-to-SMS dashboard" },
        { id: "api", label: "SMS API" },
        { id: "bulk", label: "Bulk SMS platform" },
        { id: "whatsapp", label: "WhatsApp Business API" },
        { id: "legal", label: "Legal requirements" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["receive-sms-messages-on-your-computer", "dlt-registration-guide", "aws-sms", "bulk-sms-service-api", "bulk-sms", "add-sms-to-website-app"],
    },
    Component: SendSmsOnlinePost,
  },

  "bulk-sms-service-api": {
    meta: {
      slug: "bulk-sms-service-api",
      title: "Bulk SMS Service API: How It Works & Choosing",
      h1: "How a Bulk SMS API Works, and How to Pick One",
      description:
        "What a bulk SMS service API does, DLT rules for Indian senders, a working code example, and how to choose a reliable provider.",
      date: "2026-07-28",
      readingTime: "8 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/web-to-sms-dashboard-no-code.webp",
      coverAlt:
        "Screenshot of a bulk SMS campaign interface showing recipient upload, template selection, scheduling, and a live delivery report with DND-filtered numbers highlighted.",
      toc: [
        { id: "what-is-a-bulk-sms-api", label: "What a bulk SMS API does" },
        { id: "how-it-works", label: "How a send works, end to end" },
        { id: "dlt-requirement", label: "The DLT requirement" },
        { id: "code-example", label: "A working request example" },
        { id: "choosing-a-provider", label: "How to choose a provider" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["dlt-registration-guide", "send-sms-online", "sms-message-app", "otp-sms-service", "bulk-sms", "promotional-sms-india", "add-sms-to-website-app"],
      keywords: ["bulk sms service api", "bulk sms api", "sms api india", "bulk sms gateway api"],
    },
    Component: BulkSmsServiceApiPost,
  },

  "bulk-sms": {
    meta: {
      slug: "bulk-sms",
      title: "Bulk SMS in India: How It Works, Rules & Setup",
      h1: "Bulk SMS in India: How It Works and How to Send It",
      description:
        "Bulk SMS explained for Indian businesses: how it works, DLT and TRAI rules, message types, costs and the steps to send your first campaign with SMSLocal.",
      date: "2026-10-27",
      readingTime: "8 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/bulk-sms-india-how-it-works-hero.webp",
      coverAlt:
        "Illustration of a business user sending a bulk SMS campaign from a dashboard, with messages travelling across India to customers' phones showing an OTP, an offer and a delivery notice.",
      toc: [
        { id: "what-bulk-sms-is", label: "What bulk SMS is" },
        { id: "how-bulk-sms-works", label: "How bulk SMS works" },
        { id: "dlt-registration-what-you-need-first", label: "DLT registration: what you need first" },
        { id: "message-types-and-trai-rules", label: "Message types and TRAI rules" },
        { id: "how-to-send-bulk-sms-step-by-step", label: "How to send bulk SMS step by step" },
        { id: "message-length-encoding-and-cost", label: "Message length, encoding and cost" },
        { id: "where-businesses-use-bulk-sms", label: "Where businesses use bulk SMS" },
        { id: "how-to-choose-a-bulk-sms-provider", label: "How to choose a provider" },
        { id: "mistakes-that-get-messages-blocked", label: "Mistakes that get messages blocked" },
        { id: "conclusion", label: "Conclusion" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["bulk-sms-service-api", "dlt-registration-guide", "dnd-services", "otp-sms-service", "whatsapp-marketing-india", "rcs-messaging-india"],
      keywords: ["bulk sms", "bulk sms india", "bulk sms service", "bulk sms provider in india", "bulk sms dlt"],
    },
    Component: BulkSmsPost,
  },

  "promotional-sms-india": {
    meta: {
      slug: "promotional-sms-india",
      title: "Promotional SMS in India: Rules and How to Send",
      h1: "Promotional SMS in India: Rules, Consent and How to Send It",
      description:
        "Promotional SMS is any message that advertises a product or service. Learn TRAI's consent, DND and 9 AM to 9 PM rules, and how to send promotional SMS in India.",
      date: "2026-10-30",
      readingTime: "8 min read",
      category: "Compliance",
      author: TEAM,
      coverImage: "/blog/promotional-sms-india-rules-consent-how-to-send-hero.webp",
      coverAlt:
        "Phone showing a promotional SMS from a registered sender next to a TRAI and DLT compliance checklist and a campaign sending panel.",
      toc: [
        { id: "what-promotional-sms-is", label: "What promotional SMS is" },
        { id: "who-can-receive-promotional-sms", label: "Who can receive promotional SMS" },
        { id: "how-to-send-promotional-sms", label: "How to send promotional SMS" },
        { id: "dlt-registration-and-templates-for-promotional-sms", label: "DLT registration and templates" },
        { id: "rules-for-promotional-sms-in-india", label: "Rules for promotional SMS in India" },
        { id: "common-promotional-sms-mistakes", label: "Common promotional SMS mistakes" },
        { id: "if-you-receive-unwanted-promotional-messages", label: "If you receive unwanted messages" },
        { id: "what-smslocal-offers", label: "What SMSLocal offers" },
        { id: "conclusion", label: "Conclusion" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["dnd-services", "dnd-means", "bulk-sms", "whatsapp-marketing-india", "transactional-sms-india", "dlt-template-rejected"],
      keywords: ["promotional sms", "promotional sms india", "promotional sms rules", "promotional sms trai", "promotional sms dnd"],
    },
    Component: PromotionalSmsIndiaPost,
  },

  "transactional-sms-india": {
    meta: {
      slug: "transactional-sms-india",
      title: "Transactional SMS in India: Rules and How to Send",
      h1: "Transactional SMS in India: What It Is, the Rules and How to Send It",
      description:
        "What counts as a transactional SMS in India, how it differs from service and promotional SMS, TRAI's thirty-minute rule, and how to send OTPs and alerts.",
      date: "2026-12-21",
      readingTime: "6 min read",
      category: "Compliance",
      author: TEAM,
      coverAlt:
        "Transactional SMS in India: OTPs, payment alerts and refund messages sent in response to a customer's action.",
      toc: [
        { id: "what-transactional-sms-is", label: "What transactional SMS is" },
        { id: "transactional-service-and-promotional-sms", label: "Transactional, service and promotional SMS" },
        { id: "the-thirty-minute-rule", label: "The thirty-minute rule" },
        { id: "does-dnd-block-transactional-sms", label: "Does DND block it?" },
        { id: "how-to-send-transactional-sms", label: "How to send transactional SMS" },
        { id: "common-transactional-sms-mistakes", label: "Common mistakes" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["promotional-sms-india", "dlt-registration-guide", "otp-sms-service", "bulk-sms"],
      keywords: ["transactional sms", "transactional sms india", "transactional sms rules", "transactional sms provider india", "transactional sms api"],
    },
    Component: TransactionalSmsIndiaPost,
  },

  "dlt-template-rejected": {
    meta: {
      slug: "dlt-template-rejected",
      title: "DLT Template Rejected? Reasons and Fixes in India",
      h1: "DLT Template Rejected? Why It Happens and How to Fix It",
      description:
        "Why a DLT content template is rejected in India, how TRAI's variable tags work, and why an approved template can still fail at sending. With a checklist.",
      date: "2026-12-21",
      readingTime: "6 min read",
      category: "Compliance",
      author: TEAM,
      coverAlt:
        "DLT content template checklist showing variable tags, registered links and the right template type.",
      toc: [
        { id: "two-kinds-of-template-failure", label: "Two kinds of failure" },
        { id: "why-templates-are-rejected", label: "Why templates are rejected" },
        { id: "how-variable-tags-work", label: "How variable tags work" },
        { id: "writing-a-template-that-passes", label: "Writing a template that passes" },
        { id: "when-approved-templates-fail-at-sending", label: "When approved templates fail" },
        { id: "quick-checklist", label: "Quick checklist" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["dlt-registration-guide", "transactional-sms-india", "promotional-sms-india", "otp-sms-service"],
      keywords: ["dlt template rejected", "dlt template rejection reasons", "dlt content template", "dlt variable tags", "dlt template format"],
    },
    Component: DltTemplateRejectedPost,
  },

  "add-sms-to-website-app": {
    meta: {
      slug: "add-sms-to-website-app",
      title: "How to Add SMS to Your Website or App in India",
      h1: "How to Add SMS to Your Website or App: A Step-by-Step Guide for India",
      description:
        "How to add SMS to a website or app in India: send from your server, what to register first, a Node.js example, how to protect the endpoint and check delivery.",
      date: "2026-12-21",
      readingTime: "6 min read",
      category: "Getting started",
      author: TEAM,
      coverAlt:
        "A website or app calling a server endpoint, which sends an SMS through an SMS API to a customer's phone.",
      toc: [
        { id: "send-from-your-server", label: "Send from your server" },
        { id: "what-you-need-first", label: "What you need first" },
        { id: "the-flow", label: "The flow in five steps" },
        { id: "server-example", label: "Server example" },
        { id: "calling-it-from-your-site-or-app", label: "Calling it from your site or app" },
        { id: "protect-your-endpoint", label: "Protect your endpoint" },
        { id: "check-delivery", label: "Check delivery" },
        { id: "test-before-launch", label: "Test before launch" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["bulk-sms-service-api", "otp-sms-service", "transactional-sms-india", "dlt-template-rejected"],
      keywords: ["add sms to website", "add sms to app", "sms api integration", "send sms from website", "sms api india"],
    },
    Component: AddSmsToWebsiteAppPost,
  },

  "whatsapp-chatbot": {
    meta: {
      slug: "whatsapp-chatbot",
      title: "WhatsApp Chatbot: How It Works, Rules & Setup",
      h1: "WhatsApp Chatbot for Business: How It Works and How to Build One",
      description:
        "A WhatsApp chatbot explained for Indian businesses: how it works, what it costs, Meta's 24-hour window and AI rules, and how to build one step by step.",
      date: "2026-11-06",
      readingTime: "12 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/whatsapp-chatbot-for-business-how-it-works-hero.webp",
      coverAlt:
        "WhatsApp chatbot for business: a customer asks where their order is, the chatbot understands the question, replies automatically and connects to the support team.",
      toc: [
        { id: "what-a-whatsapp-chatbot-is", label: "What a WhatsApp chatbot is" },
        { id: "rule-based-ai-and-hybrid-chatbots", label: "Rule-based, AI and hybrid chatbots" },
        { id: "how-a-whatsapp-chatbot-works", label: "How a WhatsApp chatbot works" },
        { id: "the-24-hour-window-and-templates", label: "The 24-hour window and templates" },
        { id: "what-a-whatsapp-chatbot-costs", label: "What a WhatsApp chatbot costs" },
        { id: "metas-rule-on-ai", label: "Meta's rule on AI" },
        { id: "where-a-chatbot-works-best", label: "Where a chatbot works best" },
        { id: "how-to-build-a-whatsapp-chatbot-step-by-step", label: "How to build a chatbot step by step" },
        { id: "mistakes-that-hurt-a-whatsapp-chatbot", label: "Mistakes that hurt a chatbot" },
        { id: "how-to-choose-a-platform", label: "How to choose a platform" },
        { id: "conclusion", label: "Conclusion" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["whatsapp-marketing-india", "whatsapp-scams-india", "rcs-messaging-india", "bulk-sms"],
      keywords: ["whatsapp chatbot", "whatsapp chatbot for business", "whatsapp business chatbot", "whatsapp business api chatbot", "whatsapp chatbot india", "how to create a whatsapp chatbot", "whatsapp chatbot builder", "ai whatsapp chatbot", "whatsapp chatbot cost", "whatsapp chatbot platform", "whatsapp chatbot use cases", "whatsapp chatbot for customer support", "whatsapp bot", "whatsapp automation", "rule-based chatbot", "no-code chatbot", "customer service window", "whatsapp business platform"],
    },
    Component: WhatsappChatbotPost,
  },

  "whatsapp-business-api": {
    meta: {
      slug: "whatsapp-business-api",
      title: "WhatsApp Business API: What It Is & How to Start",
      h1: "WhatsApp Business API: What It Is and How to Start in India",
      description:
        "WhatsApp Business API explained for Indian businesses: how it works, templates, pricing in India, Meta's rules and the steps to get started with a provider.",
      date: "2026-11-02",
      readingTime: "12 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/whatsapp-business-api-what-it-is-and-how-to-start-hero.webp",
      coverAlt:
        "A phone showing a WhatsApp chat between a customer and a business, surrounded by API, code, onboarding and auto-reply icons over a map of India.",
      toc: [
        { id: "what-the-whatsapp-business-api-is", label: "What the WhatsApp Business API is" },
        { id: "whatsapp-business-app-vs-api", label: "WhatsApp Business App vs API" },
        { id: "how-it-works", label: "How it works" },
        { id: "what-you-can-do-with-it", label: "What you can do with it" },
        { id: "templates-the-24-hour-window-and-free-messages", label: "Templates, the 24-hour window and free messages" },
        { id: "whatsapp-business-api-pricing-in-india", label: "WhatsApp Business API pricing in India" },
        { id: "rules-you-have-to-follow", label: "Rules you have to follow" },
        { id: "how-to-get-started", label: "How to get started" },
        { id: "how-to-choose-a-provider", label: "How to choose a provider" },
        { id: "mistakes-that-cost-you-reach", label: "Mistakes that cost you reach" },
        { id: "conclusion", label: "Conclusion" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["bulk-whatsapp-messaging", "whatsapp-marketing-india", "whatsapp-scams-india", "otp-sms-service", "dlt-registration-guide", "whatsapp-marketing-software"],
      keywords: ["whatsapp business api", "whatsapp business api india", "what is whatsapp business api", "how to get whatsapp business api", "whatsapp business api for small business"],
    },
    Component: WhatsappBusinessApiPost,
  },

  "whatsapp-marketing-software": {
    meta: {
      slug: "whatsapp-marketing-software",
      title: "WhatsApp Marketing Software: Features & Costs",
      h1: "WhatsApp Marketing Software: What It Does and How to Choose It",
      description:
        "WhatsApp marketing software explained for Indian businesses: the features that matter, Meta's rules and per-message costs, and how to test a tool before buying.",
      date: "2026-11-11",
      readingTime: "8 min read",
      category: "Marketing",
      author: TEAM,
      coverImage: "/blog/whatsapp-marketing-software-what-it-does-and-how-to-choose-hero.webp",
      coverAlt:
        "A phone showing a WhatsApp chat, with campaign charts and analytics cards around it.",
      toc: [
        { id: "what-whatsapp-marketing-software-does", label: "What WhatsApp marketing software does" },
        { id: "types-of-whatsapp-marketing-tools", label: "Types of WhatsApp marketing tools" },
        { id: "features-that-matter", label: "Features that matter" },
        { id: "rules-your-software-has-to-handle", label: "Rules your software has to handle" },
        { id: "what-whatsapp-marketing-software-costs-in-india", label: "What WhatsApp marketing software costs in India" },
        { id: "how-to-test-a-tool-before-you-buy", label: "How to test a tool before you buy" },
        { id: "what-smslocal-offers", label: "What SMSLocal offers" },
        { id: "conclusion", label: "Conclusion" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["whatsapp-marketing-india", "bulk-whatsapp-messaging", "whatsapp-business-api", "whatsapp-scams-india"],
      keywords: ["whatsapp marketing software", "whatsapp marketing software india", "best whatsapp marketing software", "whatsapp marketing tool", "whatsapp marketing platform", "whatsapp marketing campaigns", "whatsapp marketing automation", "whatsapp marketing software features", "whatsapp marketing software cost", "how to choose whatsapp marketing software", "whatsapp campaign software", "whatsapp broadcast software", "whatsapp template messages", "whatsapp opt-in", "whatsapp shared inbox", "whatsapp message limits", "whatsapp business platform", "whatsapp business solution provider"],
    },
    Component: WhatsappMarketingSoftwarePost,
  },

  "otp-sms-service": {
    meta: {
      slug: "otp-sms-service",
      title: "OTP SMS Service in India: DLT Rules & Setup",
      h1: "How OTP SMS Delivery Actually Works in India",
      description:
        "How OTP SMS delivery works in India — the DLT template rules for one-time passwords, why codes go missing, security limits, and whether to build or buy.",
      date: "2026-08-11",
      readingTime: "7 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/if-youre-the-business-sending-the-otp.webp",
      coverAlt:
        "Engineer reviewing per-message OTP delivery receipts on a laptop dashboard.",
      toc: [
        { id: "what-is-otp-sms", label: "What an OTP SMS actually is" },
        { id: "how-it-works", label: "How an OTP send works" },
        { id: "dlt-rules", label: "The DLT rules for OTP" },
        { id: "delivery-failures", label: "Why OTPs go missing" },
        { id: "security", label: "What SMS OTP protects" },
        { id: "build-vs-buy", label: "Build versus buy" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["dlt-registration-guide", "bulk-sms-service-api", "sms-activation", "rcs-messaging-india", "bulk-sms", "transactional-sms-india"],
      keywords: ["otp sms service", "otp sms india", "otp sms api", "one time password sms"],
    },
    Component: OtpSmsServicePost,
  },

  "rcs-messaging-india": {
    meta: {
      slug: "rcs-messaging-india",
      title: "RCS Messaging in India: What It Is & When to Use",
      h1: "What RCS Means for Indian Businesses Sending SMS",
      description:
        "How RCS messaging works in India: device and carrier support, verified sender branding, the real comparison with SMS and WhatsApp, and when it is worth using.",
      date: "2026-08-20",
      updatedDate: "2026-12-01",
      readingTime: "7 min read",
      category: "Getting started",
      author: TEAM,
      coverAlt:
        "RCS messaging in India.",
      toc: [
        { id: "what-is-rcs", label: "What RCS actually is" },
        { id: "how-it-differs", label: "How RCS differs from SMS" },
        { id: "india-support", label: "Where RCS works in India" },
        { id: "verified-sender", label: "Verified sender & branding" },
        { id: "rcs-vs-whatsapp", label: "RCS versus WhatsApp" },
        { id: "when-to-use", label: "When RCS is worth it" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["what-is-sms", "bulk-whatsapp-messaging", "sms-vs-mms", "otp-sms-service", "bulk-sms", "whatsapp-marketing-india"],
      keywords: ["rcs messaging india", "rcs vs sms", "rcs business messaging", "what is rcs"],
    },
    Component: RcsMessagingIndiaPost,
  },

  "whatsapp-marketing-india": {
    meta: {
      slug: "whatsapp-marketing-india",
      title: "WhatsApp Marketing in India: 2026 Strategy Guide",
      h1: "Running WhatsApp Marketing That Customers Welcome",
      description:
        "How to run WhatsApp marketing in India in 2026 — the official API, opt-ins, templates that convert, costs, and the mistakes that get your number banned.",
      date: "2026-05-12",
      updatedDate: "2026-12-19",
      readingTime: "12 min read",
      category: "Marketing",
      author: TEAM,
      coverImage: "/blog/whatsapp-marketing-india-cover.webp",
      coverAlt:
        "Warm editorial photo of a small-business owner smiling while replying to customers on a smartphone WhatsApp chat, seated at a sunlit desk with a notebook and a cup of chai.",
      toc: [
        { id: "why-whatsapp-marketing-works", label: "Why WhatsApp marketing works in India" },
        { id: "official-api-vs-unofficial-tools", label: "Official API vs. unofficial tools" },
        { id: "three-types-of-whatsapp-marketing", label: "The three types of WhatsApp marketing" },
        { id: "click-to-whatsapp-ads", label: "Click-to-WhatsApp ads" },
        { id: "how-to-get-started", label: "How to get started" },
        { id: "templates-that-convert", label: "Writing templates that convert" },
        { id: "automation-at-scale", label: "Automation: handling replies at scale" },
        { id: "measuring-success", label: "Measuring success" },
        { id: "mistakes-that-get-banned", label: "Mistakes that get numbers banned" },
        { id: "cost-in-india", label: "Cost in India" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["bulk-whatsapp-messaging", "whatsapp-scams-india", "bulk-sms", "rcs-messaging-india", "promotional-sms-india", "whatsapp-chatbot", "whatsapp-marketing-software"],
    },
    Component: WhatsappMarketingIndiaPost,
  },

  "bulk-whatsapp-messaging": {
    meta: {
      slug: "bulk-whatsapp-messaging",
      title: "Bulk WhatsApp Messaging: Send at Scale in India",
      h1: "Sending WhatsApp at Scale Without Losing the Number",
      description:
        "Send bulk WhatsApp messages in 2026 the official way — API setup, 2026 message tiers, opt-in rules, costs, and how to scale without getting your number banned.",
      date: "2026-05-20",
      updatedDate: "2026-12-19",
      readingTime: "12 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/bulk-whatsapp-messaging-cover.webp",
      coverAlt:
        "Close-up of a smartphone displaying a WhatsApp broadcast campaign dashboard with delivery and read-rate charts, resting beside a notebook and a cup of chai on a sunlit desk.",
      toc: [
        { id: "what-bulk-whatsapp-messaging-is", label: "What bulk WhatsApp messaging is" },
        { id: "api-vs-app-vs-unofficial-tools", label: "API vs. App vs. unofficial tools" },
        { id: "how-it-works", label: "How it works" },
        { id: "what-kinds-of-messages", label: "What kinds of messages you can send" },
        { id: "messaging-limits-and-tiers", label: "Messaging limits and tiers in 2026" },
        { id: "the-opt-in-requirement", label: "The opt-in requirement" },
        { id: "what-it-costs", label: "What it costs" },
        { id: "what-to-look-for-in-a-platform", label: "What to look for in a platform" },
        { id: "what-happens-when-customers-reply", label: "What happens when customers reply" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["whatsapp-marketing-india", "whatsapp-scams-india", "rcs-messaging-india", "bulk-sms", "whatsapp-business-api", "whatsapp-chatbot", "whatsapp-marketing-software"],
    },
    Component: BulkWhatsappMessagingPost,
  },

  "whatsapp-scams-india": {
    meta: {
      slug: "whatsapp-scams-india",
      title: "WhatsApp Scams in India: How to Spot & Stay Safe",
      h1: "The WhatsApp Scams Indians Are Falling For",
      description:
        "The most common WhatsApp scams in India 2026 — KYC fraud, OTP theft, digital arrest, job & investment scams. How to spot each and what to do if scammed.",
      date: "2026-05-28",
      readingTime: "13 min read",
      category: "Consumer",
      author: TEAM,
      coverImage: "/blog/whatsapp-scams-india-cover.webp",
      coverAlt:
        "Close-up of a smartphone screen displaying a suspicious WhatsApp message with a red warning triangle overlay, resting on a dark wooden desk beside a pair of reading glasses.",
      toc: [
        { id: "why-scammers-target-whatsapp", label: "Why scammers target WhatsApp" },
        { id: "most-common-scams", label: "The most common WhatsApp scams" },
        { id: "warning-signs", label: "Universal warning signs" },
        { id: "protecting-customers", label: "For businesses: protecting customers" },
        { id: "if-scammed", label: "What to do if you've been scammed" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["whatsapp-marketing-india", "dnd-means", "whatsapp-business-api", "whatsapp-chatbot"],
    },
    Component: WhatsappScamsIndiaPost,
  },

  "what-is-sms": {
    meta: {
      slug: "what-is-sms",
      title: "What Is SMS? Text Messaging Explained for 2026",
      h1: "How Text Messaging Works, and Why It Endures",
      description:
        "SMS explained: how it works technically, transactional vs promotional, India's DLT and DND rules, and why SMS still beats newer channels for OTPs and alerts.",
      date: "2026-07-09",
      updatedDate: "2026-12-19",
      readingTime: "10 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/what-is-sms-how-text-messaging-works-and-why-it-still-matters-in-2026-hero.webp",
      coverAlt:
        "Abstract illustration representing SMS text messaging — how Short Message Service works and why it still matters in 2026.",
      toc: [
        { id: "what-is-sms", label: "What SMS actually is" },
        { id: "how-sms-works", label: "How SMS works technically" },
        { id: "types-of-sms", label: "The two types of SMS in India" },
        { id: "sms-vs-whatsapp", label: "SMS vs WhatsApp" },
        { id: "sms-in-india", label: "SMS in India: the regulatory context" },
        { id: "sms-for-business", label: "SMS for business" },
        { id: "sms-character-limits", label: "Character limits and encoding" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["sms-vs-mms", "send-sms-online", "telegram-code-sms", "rcs-messaging-india", "bulk-sms"],
    },
    Component: WhatIsSmsPost,
  },

  "free-sms": {
    meta: {
      slug: "free-sms",
      title: "Free SMS in India: 3 Real Ways That Work in 2026",
      h1: "The Three Ways to Send SMS Free in India",
      description:
        "Send free SMS in India in 2026 — bundled operator SMS, free online tools, Way2SMS alternatives and trial credits compared. What is safe, capped and works.",
      date: "2026-07-09",
      updatedDate: "2026-12-19",
      readingTime: "8 min read",
      category: "Consumer",
      author: TEAM,
      coverImage: "/blog/how-to-send-free-sms-in-india-hero.webp",
      coverAlt:
        "Abstract illustration representing how to send free SMS in India — mobile phone with message bubbles showing free text messaging options in 2026.",
      toc: [
        { id: "which-option", label: "Which option is right for you?" },
        { id: "what-free-sms-means", label: "What 'free SMS' actually means" },
        { id: "bundled-sms", label: "Free SMS from your mobile plan" },
        { id: "online-free-sms", label: "Online free SMS services" },
        { id: "ways2sms-alternatives", label: "Way2SMS and its successors" },
        { id: "free-trial-platforms", label: "Trial accounts from SMS platforms" },
        { id: "when-free-isnt-enough", label: "When free SMS isn't the right answer" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["best-sms-apps-for-android", "sms-vs-mms", "best-free-sms"],
    },
    Component: FreeSmsPost,
  },

  "best-free-sms": {
    meta: {
      slug: "best-free-sms",
      title: "Best Free SMS Apps in India for Android & PC 2026",
      h1: "The Free SMS Apps Worth Using in India Right Now",
      description:
        "Free SMS apps in India compared: your phone’s app, Google Messages, AirDroid, Pushbullet and web SMS sites, and what is really free.",
      date: "2026-07-09",
      updatedDate: "2026-11-30",
      readingTime: "5 min read",
      category: "Consumer",
      author: TEAM,
      coverAlt:
        "Free SMS apps in India: what to check.",
      toc: [
        { id: "quick-pick", label: "Quick pick by use case" },
        { id: "google-messages", label: "Google Messages (Android)" },
        { id: "airdroid", label: "AirDroid on a PC" },
        { id: "pushbullet", label: "Pushbullet" },
        { id: "operator-web", label: "Operator website or app" },
        { id: "operator-bundled", label: "SMS in your plan" },
        { id: "whatsapp-alternative", label: "WhatsApp as SMS alternative" },
        { id: "ad-funded-sites", label: "Free web SMS sites" },
        { id: "smslocal-trial", label: "SMSLocal for business" },
        { id: "comparison", label: "Comparison table" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["best-sms-apps-for-android", "free-sms", "what-is-sms"],
    },
    Component: BestFreeSmsPost,
  },

  "sms-vs-mms": {
    meta: {
      slug: "sms-vs-mms",
      title: "SMS vs MMS India: Key Differences & What to Use",
      h1: "SMS or MMS: What Differs, and What You Should Send",
      description:
        "SMS vs MMS in India — technical differences, why MMS never became a business channel, what WhatsApp and RCS replaced it with, and when to use each in 2026.",
      date: "2026-07-10",
      updatedDate: "2026-12-19",
      readingTime: "10 min read",
      category: "Getting started",
      author: TEAM,
      coverImage: "/blog/sms-vs-mms-in-india-hero.webp",
      coverAlt:
        "Comparison illustration of SMS versus MMS messaging — showing text-only SMS on one side and multimedia MMS with image on the other, in the context of Indian mobile networks.",
      toc: [
        { id: "what-is-sms", label: "What is SMS?" },
        { id: "what-is-mms", label: "What is MMS?" },
        { id: "key-differences", label: "Key differences" },
        { id: "why-mms-stalled-india", label: "Why MMS stalled in India" },
        { id: "sms-vs-mms-personal", label: "Personal use in India" },
        { id: "sms-vs-mms-business", label: "Business use in India" },
        { id: "what-replaced-mms", label: "What replaced MMS" },
        { id: "when-to-use-which", label: "When to use which" },
        { id: "sms-vs-mms-cost", label: "Pricing in India" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["what-is-sms", "send-sms-online", "dlt-registration-guide", "rcs-messaging-india"],
    },
    Component: SmsVsMmsPost,
  },

  "best-sms-apps-for-android": {
    meta: {
      slug: "best-sms-apps-for-android",
      title: "Best SMS Apps for Android in India 2026",
      h1: "Which Android Messaging App Should You Actually Use?",
      description:
        "Android SMS apps compared: Google Messages, Samsung Messages, Textra, QKSMS, Pulse SMS, AirDroid and Chomp, with notes on ads, updates and data.",
      date: "2026-07-10",
      updatedDate: "2026-11-30",
      readingTime: "4 min read",
      category: "Getting started",
      author: TEAM,
      coverAlt:
        "SMS apps for Android in India.",
      toc: [
        { id: "quick-pick", label: "Quick pick by use case" },
        { id: "google-messages", label: "Google Messages" },
        { id: "samsung-messages", label: "Samsung Messages" },
        { id: "textra-sms", label: "Textra SMS" },
        { id: "qksms", label: "QKSMS" },
        { id: "pulse-sms", label: "Pulse SMS" },
        { id: "airdroid", label: "AirDroid" },
        { id: "chomp-sms", label: "Chomp SMS" },
        { id: "business-sms", label: "Business SMS on Android" },
        { id: "comparison", label: "Comparison table" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["sms-message-app", "best-free-sms", "receive-sms-messages-on-your-computer"],
    },
    Component: BestSmsAppsForAndroidPost,
  },

  "sms-message-app": {
    meta: {
      slug: "sms-message-app",
      title: "Best SMS Message App: Android, iPhone & PC",
      h1: "Choosing a Messaging App for Phone and Desktop",
      description:
        "What an SMS message app does, what you are likely to have on Android, Samsung and iPhone, how to use your texts on a PC or Mac, and how business SMS differs.",
      date: "2026-07-27",
      updatedDate: "2026-11-30",
      readingTime: "4 min read",
      category: "Getting started",
      author: TEAM,
      coverAlt:
        "SMS message apps on phone and computer.",
      toc: [
        { id: "what-is-an-sms-app", label: "What an SMS app does" },
        { id: "default-apps-by-platform", label: "App on each platform" },
        { id: "choosing-the-right-one", label: "When to switch apps" },
        { id: "business-messaging-apps", label: "Personal vs. business SMS" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["best-sms-apps-for-android", "receive-sms-messages-on-your-computer", "best-free-sms"],
      keywords: ["sms message app", "sms app", "text messaging app", "best sms app for android"],
    },
    Component: SmsMessageAppPost,
  },

  "telegram-code-sms": {
    meta: {
      slug: "telegram-code-sms",
      title: "Telegram SMS Code Not Arriving? Fix It in 2026",
      h1: "Why Your Telegram Login Code Never Turns Up",
      description:
        "Telegram login code not arriving? Where to look first, what to check on your phone, and what to do if you no longer have the number.",
      date: "2026-07-09",
      updatedDate: "2026-12-19",
      readingTime: "9 min read",
      category: "Troubleshooting",
      author: TEAM,
      coverImage: "/blog/telegram-verification-code-not-arriving-hero.webp",
      coverAlt:
        "Abstract illustration representing a Telegram verification code not arriving via SMS — phone screen with a warning indicator and pending OTP code.",
      toc: [
        { id: "how-telegram-verification-works", label: "How Telegram verification works" },
        { id: "not-arriving", label: "Why the SMS code isn't arriving" },
        { id: "step-by-step-fix", label: "Step-by-step fix" },
        { id: "voice-call-alternative", label: "Using the voice call option" },
        { id: "account-recovery", label: "If you've lost access to the number" },
        { id: "security", label: "Security implications" },
        { id: "faq", label: "FAQ" },
      ],
      relatedSlugs: ["sms-activation", "gmail-password-recovery-via-sms", "what-is-sms", "otp-sms-service"],
    },
    Component: TelegramCodeSmsPost,
  },
}

export const ALL_POSTS: BlogPost[] = Object.values(POSTS_BY_SLUG).sort(
  (a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime(),
)

export function getPost(slug: string): BlogPost | null {
  return POSTS_BY_SLUG[slug] ?? null
}

export function getRelatedPosts(slugs: string[] | undefined): BlogPost[] {
  if (!slugs?.length) return []
  return slugs.map((s) => POSTS_BY_SLUG[s]).filter((p): p is BlogPost => !!p)
}

export function formatBlogDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// List of all categories that have at least one post. Useful for the blog index filter.
export function getAllCategories(): string[] {
  const set = new Set<string>()
  ALL_POSTS.forEach((p) => set.add(p.meta.category))
  return Array.from(set).sort()
}
