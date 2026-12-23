/**
 * Site-wide security headers + redirects.
 *
 * Every response from every route gets the headers in `SECURITY_HEADERS`.
 * The Content-Security-Policy is tuned for this marketing site — no external
 * scripts other than Vercel Analytics/Speed Insights, no iframe embeds, no
 * user-uploaded content. Add a domain here when a new integration (Sentry,
 * Intercom, Turnstile, Stripe…) starts loading assets from its CDN.
 */

/**
 * Next.js dev mode (React Fast Refresh) compiles modules with eval(), so the
 * dev server needs 'unsafe-eval'. Production never uses eval — keep it out of
 * the shipped CSP so the header stays strict.
 */
const isDev = process.env.NODE_ENV !== "production"

/** Inline CSP sources kept in one place so we can iterate quickly. */
const CSP_DIRECTIVES = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    // JSON-LD <Script> blocks emit inline JSON bodies. Nonce-based CSP would
    // be tighter, but requires middleware — do that once Sentry or similar
    // third-party JS is actually in the tree.
    "'unsafe-inline'",
    // Dev-only: Fast Refresh / React error overlay rely on eval().
    ...(isDev ? ["'unsafe-eval'"] : []),
    "https://va.vercel-scripts.com",
    "https://vercel.live",
    // Google Analytics 4 (gtag.js) — loaded only after analytics consent.
    "https://www.googletagmanager.com",
    // PostHog (posthog-js lazy-loads extensions from its assets CDN) —
    // loaded only after analytics consent.
    "https://us-assets.i.posthog.com",
  ],
  "style-src": [
    "'self'",
    // Next.js ships some inline styles for critical CSS; Tailwind sets inline
    // style attributes for dynamic values. Keep inline styles allowed.
    "'unsafe-inline'",
  ],
  "img-src": [
    "'self'",
    "data:",
    "blob:",
    "https:",
  ],
  "font-src": ["'self'", "data:"],
  "connect-src": [
    "'self'",
    "https://vitals.vercel-insights.com",
    "https://va.vercel-scripts.com",
    "https://vercel.live",
    "wss://ws-us3.pusher.com",
    // Google Analytics 4 collect endpoints (regional subdomains included).
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://*.google-analytics.com",
    "https://analytics.google.com",
    "https://*.analytics.google.com",
    // PostHog ingestion + config endpoints.
    "https://us.i.posthog.com",
    "https://us-assets.i.posthog.com",
  ],
  "frame-ancestors": ["'none'"],
  "form-action": ["'self'"],
  "base-uri": ["'self'"],
  "object-src": ["'none'"],
  // skipped in dev: on http://localhost it upgrades API calls to https and they fail
  ...(isDev ? {} : { "upgrade-insecure-requests": [] }),
}

const CSP = Object.entries(CSP_DIRECTIVES)
  .map(([k, v]) => (v.length ? `${k} ${v.join(" ")}` : k))
  .join("; ")

const SECURITY_HEADERS = [
  {
    key: "Content-Security-Policy",
    value: CSP,
  },
  {
    // Force HTTPS for two years, include subdomains, and qualify for
    // browser preload lists. Only takes effect when served over HTTPS.
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    // Defence in depth — frame-ancestors 'none' in the CSP is the real
    // protection, but X-Frame-Options still helps legacy clients.
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    // Lock down features the site never uses. Browsers ignore unknown
    // features, so this list is safe to grow.
    key: "Permissions-Policy",
    value: [
      "camera=()",
      "microphone=()",
      "geolocation=()",
      "payment=()",
      "usb=()",
      "magnetometer=()",
      "gyroscope=()",
      "accelerometer=()",
      "interest-cohort=()",
      "browsing-topics=()",
    ].join(", "),
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    // 0 disables the deprecated XSS auditor — modern CSP is the correct tool.
    // Security scanners still expect the header to be present.
    key: "X-XSS-Protection",
    value: "0",
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // SVG images need this flag; non-SVG files (PNG/JPG/WebP) are still
    // compressed and served as WebP with responsive srcsets.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'none'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        // Apply the security baseline to every non-asset route. Static
        // assets under /_next/static/ and /public/ are already cached
        // immutably and don't need most of these headers, but applying
        // them everywhere is simpler and has no downside for this site.
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
    ]
  },
  async rewrites() {
    return [
      // Work around Next.js 16 + trailingSlash:true conflict where [..slug]
      // catch-all intercepts /sitemap.xml before the metadata route can serve it.
      // The API route at /api/sitemap calls the same sitemap() function.
      { source: "/sitemap.xml", destination: "/sitemap-xml" },
      // Stylesheet the sitemap XML points at. Same catch-all problem as
      // /sitemap.xml, so it is served by a route rather than from public/.
      { source: "/sitemap.xsl", destination: "/sitemap-xsl" },
      // Child sitemaps listed in the /sitemap.xml index. The group list must
      // stay in step with SITEMAP_GROUPS in lib/seo/sitemap-groups.ts — a
      // rewrite source cannot be built from an imported value.
      {
        source: "/:group(page|post|compare|help|customer-story)-sitemap.xml",
        destination: "/sitemaps/:group",
      },
    ]
  },
  async redirects() {
    return [
      // Pages removed from the site: send every old URL to the Solutions overview.
      {
        source: "/solutions/saas-b2b",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/solutions/saas-b2b/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/solutions/restaurant",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/solutions/restaurant/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/travel-and-hospitality",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/travel-and-hospitality/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/media-entertainment",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/media-entertainment/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/insurance",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/insurance/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/mortgage",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/mortgage/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/telecom",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/telecom/",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry",
        destination: "/solutions/",
        permanent: true,
      },
      {
        source: "/industry/",
        destination: "/solutions/",
        permanent: true,
      },
      // The Agentic AI page moved from /products/ai-agentic to /products/agentic-ai.
      // Permanent redirects keep rankings and any links to the old URL (and its app-category pages).
      {
        source: "/products/ai-agentic",
        destination: "/products/agentic-ai/",
        permanent: true,
      },
      {
        source: "/products/ai-agentic/",
        destination: "/products/agentic-ai/",
        permanent: true,
      },
      {
        source: "/products/ai-agentic/:path*",
        destination: "/products/agentic-ai/:path*",
        permanent: true,
      },
      // The pricing page is unpublished (kept as a draft in app/_drafts/pricing);
      // send every old pricing URL to the contact page instead.
      {
        source: "/pricing",
        destination: "/company/contact/",
        permanent: false,
      },
      {
        source: "/pricing/",
        destination: "/company/contact/",
        permanent: false,
      },
      {
        source: "/pricing-plans",
        destination: "/company/contact/",
        permanent: true,
      },
      {
        source: "/pricing-plans/",
        destination: "/company/contact/",
        permanent: true,
      },
      // Old addresses that returned Page not found (tracker item 41) now go to the closest live page.
      {
        source: "/contact",
        destination: "/company/contact/",
        permanent: true,
      },
      {
        source: "/contact/",
        destination: "/company/contact/",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/legal/privacy/",
        permanent: true,
      },
      {
        source: "/privacy/",
        destination: "/legal/privacy/",
        permanent: true,
      },
      {
        source: "/our-privacy-policy",
        destination: "/legal/privacy/",
        permanent: true,
      },
      {
        source: "/our-privacy-policy/",
        destination: "/legal/privacy/",
        permanent: true,
      },
      {
        source: "/blog/sms-verification",
        destination: "/blog/otp-sms-service/",
        permanent: true,
      },
      {
        source: "/blog/sms-verification/",
        destination: "/blog/otp-sms-service/",
        permanent: true,
      },
      {
        source: "/blog/twilio-sms",
        destination: "/blog/bulk-sms-service-api/",
        permanent: true,
      },
      {
        source: "/blog/twilio-sms/",
        destination: "/blog/bulk-sms-service-api/",
        permanent: true,
      },
      {
        source: "/sms-marketing",
        destination: "/channels/sms-broadcasting/",
        permanent: true,
      },
      {
        source: "/sms-marketing/",
        destination: "/channels/sms-broadcasting/",
        permanent: true,
      },
      {
        source: "/blog/google-sms-messages",
        destination: "/blog/sms-message-app/",
        permanent: true,
      },
      {
        source: "/blog/google-sms-messages/",
        destination: "/blog/sms-message-app/",
        permanent: true,
      },
      {
        source: "/blog/whatsapp-business-web-desktop-app-the-complete-guide",
        destination: "/blog/whatsapp-business-api/",
        permanent: true,
      },
      {
        source: "/blog/whatsapp-business-web-desktop-app-the-complete-guide/",
        destination: "/blog/whatsapp-business-api/",
        permanent: true,
      },
      // Old /partnerships address: the Reseller page is the closest match.
      {
        source: "/partnerships",
        destination: "/products/reseller/",
        permanent: true,
      },
      {
        source: "/partnerships/",
        destination: "/products/reseller/",
        permanent: true,
      },
      // The DLT guide content lives under the blog; keep the older resource
      // slug working so existing links and any indexed URLs still land.
      {
        source: "/resources/dlt-guide",
        destination: "/blog/dlt-registration-guide/",
        permanent: true,
      },
      // The WhatsApp Business API guide lives under the blog; the old resource
      // slug was a "coming soon" placeholder, so send it to the real guide.
      {
        source: "/resources/whatsapp-api-guide",
        destination: "/blog/whatsapp-business-api/",
        permanent: true,
      },
      // The old voice-broadcasting slug is retired; the new Voice product
      // lives at /products/voice (no longer redirected).
      {
        source: "/products/voice-broadcasting",
        destination: "/products/voice/",
        permanent: true,
      },
      // AI agents consolidated onto a single slug.
      {
        source: "/products/ai-whatsapp-agents",
        destination: "/products/ai-agents/",
        permanent: true,
      },
      // The security page was removed; the platform page is the closest one left.
      {
        source: "/platform/security",
        destination: "/platform/",
        permanent: true,
      },
      // The use-case agent pages live under /ai-agents/*; the bare path
      // sends visitors to the main Captain AI product page.
      {
        source: "/ai-agents",
        destination: "/products/ai-agents/",
        permanent: true,
      },


      // The /test-home design was promoted to the real homepage. This used to
      // be a page calling permanentRedirect(), but as a statically generated
      // route that emitted HTTP 200 + a meta-refresh instead of a real
      // redirect. Handling it here returns a true 308.
      {
        source: "/test-home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/test-home/",
        destination: "/",
        permanent: true,
      },
      // SMS Bomber tool moved to the /resources/tools/ section.
      {
        source: "/tools/sms-bomber",
        destination: "/resources/tools/sms-bomber/",
        permanent: true,
      },
      // Free SMS tool lives under /resources/tools/ — the bare root-level
      // slug (indexed/linked externally) was 200-ing to a soft-404 instead.
      {
        source: "/free-sms-without-registration",
        destination: "/resources/tools/free-sms-without-registration/",
        permanent: true,
      },
      {
        source: "/free-sms-without-registration/",
        destination: "/resources/tools/free-sms-without-registration/",
        permanent: true,
      },
      // Removed pages that still get Google visits (tracker #28): send them to the closest live page.
      {
        source: "/blog/best-online-sms-services",
        destination: "/blog/best-free-sms/",
        permanent: true,
      },
      {
        source: "/blog/best-online-sms-services/",
        destination: "/blog/best-free-sms/",
        permanent: true,
      },
      {
        source: "/why-smslocal",
        destination: "/platform/",
        permanent: true,
      },
      {
        source: "/why-smslocal/",
        destination: "/platform/",
        permanent: true,
      },
      {
        source: "/promotional-sms",
        destination: "/products/bulk-sms/",
        permanent: true,
      },
      {
        source: "/promotional-sms/",
        destination: "/products/bulk-sms/",
        permanent: true,
      },
      {
        source: "/compare",
        destination: "/resources/#compare",
        permanent: true,
      },
      {
        source: "/compare/",
        destination: "/resources/#compare",
        permanent: true,
      },
      // Old PHP site address of the same tool (was returning 403).
      {
        source: "/resources/tools/free-sms-without-registration.php",
        destination: "/resources/tools/free-sms-without-registration/",
        permanent: true,
      },
      // Legacy blog post /blog/send-free-sms-online/ was merged into
      // /blog/send-sms-online/. Both slash forms so the indexed trailing-slash
      // URL redirects in a single hop.
      {
        source: "/blog/send-free-sms-online",
        destination: "/blog/send-sms-online/",
        permanent: true,
      },
      {
        source: "/blog/send-free-sms-online/",
        destination: "/blog/send-sms-online/",
        permanent: true,
      },
      // Legacy WordPress post /blog/sms-forwardings/ (now 404) merged into the
      // live /blog/receive-sms-messages-on-your-computer/ post. Both slash forms
      // so the indexed trailing-slash URL redirects in a single hop.
      {
        source: "/blog/sms-forwardings",
        destination: "/blog/receive-sms-messages-on-your-computer/",
        permanent: true,
      },
      {
        source: "/blog/sms-forwardings/",
        destination: "/blog/receive-sms-messages-on-your-computer/",
        permanent: true,
      },
      // Legacy commercial URL /bulk-sms/ (now 404) → the live product page.
      {
        source: "/bulk-sms",
        destination: "/products/bulk-sms/",
        permanent: true,
      },
      {
        source: "/bulk-sms/",
        destination: "/products/bulk-sms/",
        permanent: true,
      },
      // Legacy blog /blog/temp-sms/ (now 404) → the live receive-SMS-online post.
      {
        source: "/blog/temp-sms",
        destination: "/blog/receive-sms-online-india/",
        permanent: true,
      },
      {
        source: "/blog/temp-sms/",
        destination: "/blog/receive-sms-online-india/",
        permanent: true,
      },
      // Legacy blog /blog/sms-vs-text/ (now 404) → the live what-is-SMS guide.
      {
        source: "/blog/sms-vs-text",
        destination: "/blog/what-is-sms/",
        permanent: true,
      },
      {
        source: "/blog/sms-vs-text/",
        destination: "/blog/what-is-sms/",
        permanent: true,
      },
      // /help/ has no page — redirect to the real help centre.
      // Both with and without trailing slash — trailingSlash:true means the
      // browser may hit /help/ directly, which wouldn't match source:"/help".
      {
        source: "/help",
        destination: "/resources/help/",
        permanent: true,
      },
      {
        source: "/help/",
        destination: "/resources/help/",
        permanent: true,
      },
      // Legacy /help/<slug>/ article URLs from the pre-rebuild site, which
      // Google still has indexed. The new help centre nests articles under a
      // category (/resources/help/<category>/<article>/), so the old flat
      // catch-all — /help/:path* -> /resources/help/:path* — always dropped
      // the category segment and landed on a 404. Only the Way2SMS article had
      // ever been mapped by hand; every other legacy URL was a dead end.
      //
      // Each slug is pointed at its closest surviving equivalent. Both the
      // bare and trailing-slash forms are emitted because a literal `source`
      // does not match both under trailingSlash: true. These must precede the
      // catch-all below.
      ...Object.entries({
        "bulk-sms-api-service": "/blog/bulk-sms-service-api/",
        "otp-sms-services": "/products/otp-sms/",
        "promotional-transactional-service-bulk-sms-routes-in-dlt":
          "/resources/help/sms/transactional-vs-promotional/",
        "sending-dlt-sms": "/resources/help/dlt/",
        "how-to-send-bulk-sms": "/resources/help/getting-started/send-your-first-sms/",
        "dlt-sms-faq": "/resources/help/dlt/",
        "dlt-sms-provider-india": "/blog/dlt-registration-guide/",
        register: "/resources/help/getting-started/create-your-account/",
        "bulk-sms-to-dnd": "/resources/help/dlt/dnd-and-preferences/",
        "what-is-dnd-and-non-dnd-number": "/resources/help/dlt/dnd-and-preferences/",
        "bulk-sms-without-dnd-filter": "/resources/help/dlt/dnd-and-preferences/",
        "way2sms-alternative-website": "/resources/help/sms/way2sms-alternative-website/",
      }).flatMap(([slug, destination]) => [
        { source: `/help/${slug}`, destination, permanent: true },
        { source: `/help/${slug}/`, destination, permanent: true },
      ]),
      // Anything else under /help/ or /help-category/ goes to the help-centre
      // hub. Not as good as a topical match, but a live hub beats a 404 for
      // the legacy URLs we have not catalogued yet.
      {
        source: "/help/:path*",
        destination: "/resources/help/",
        permanent: true,
      },
      {
        source: "/help-category/:path*",
        destination: "/resources/help/",
        permanent: true,
      },
      // DLT compliance content lives in the blog.
      {
        source: "/resources/dlt-compliance",
        destination: "/blog/dlt-registration-guide/",
        permanent: true,
      },
      {
        source: "/resources/dlt-compliance/",
        destination: "/blog/dlt-registration-guide/",
        permanent: true,
      },
      // Legacy WordPress-era URLs that Search Console still reports as 404
      // (Page indexing → Not found, Oct 2026). Several still earn impressions
      // and clicks, so each points at its closest live equivalent. Both slash
      // forms are emitted for the same reason as the /help/ map above. Old
      // posts with no sensible equivalent (sms-tracker, twitter-sms, …) are
      // deliberately left to 404.
      ...Object.entries({
        // Company, legal, developer pages
        "contact-us": "/company/contact/",
        "about-us": "/company/about/",
        "terms-and-conditions": "/legal/terms/",
        "sms-api": "/developers/sms-api/",
        "developer/xml-api": "/developers/xml-api/",
        "developer/http-api": "/developers/sms-api/",
        developer: "/developers/",
        tools: "/resources/tools/",
        "tools/stop-unwanted-messages": "/resources/tools/",
        industry: "/solutions/",
        // Old product landing pages
        "transactional-sms": "/products/bulk-sms/",
        "bulksms-text-messenger": "/products/bulk-sms/",
        "bulk-whatsapp-messaging": "/blog/bulk-whatsapp-messaging/",
        "bulk-whatsapp-marketing-software-2": "/products/whatsapp-business-api/",
        "wholesale-voice-mcm": "/products/voice/",
        // Old blog posts → closest surviving post or product page
        "blog/sms-gateway": "/blog/bulk-sms-service-api/",
        "blog/free-sms-api-in-india": "/blog/bulk-sms-service-api/",
        "blog/otp-sms-provider-in-india": "/blog/otp-sms-service/",
        "blog/sms-verify-service": "/blog/otp-sms-service/",
        "blog/bulk-sms-for-otp": "/blog/otp-sms-service/",
        "blog/sms-code": "/blog/sms-activation/",
        "blog/rcs-vs-sms": "/blog/rcs-messaging-india/",
        "blog/bsnl-dlt": "/blog/dlt-registration-guide/",
        "blog/dlt-rule": "/blog/dlt-registration-guide/",
        "blog/promotional-sms": "/resources/help/sms/transactional-vs-promotional/",
        "blog/business-account-whatsapp": "/blog/whatsapp-marketing-india/",
        "blog/sms-apps": "/blog/best-sms-apps-for-android/",
        "blog/sms-forwarding": "/blog/receive-sms-messages-on-your-computer/",
        "blog/free-sms-online-in-india": "/blog/send-sms-online/",
        "blog/sms-bomber": "/resources/tools/sms-bomber/",
        "blog/sms-service-providers-in-india": "/products/bulk-sms/",
        "blog/choosing-the-best-bulk-sms-service-provider-in-india-essential-features-explained":
          "/products/bulk-sms/",
        "blog/bulk-sms-service-provider": "/products/bulk-sms/",
        "blog/bulk-sms-providers": "/products/bulk-sms/",
        "blog/top-bulk-sms-service-provider-in-india": "/products/bulk-sms/",
        "blog/bulk-sms-service-provider-in-delhi": "/products/bulk-sms/",
        "blog/bulk-sms-in-mumbai": "/products/bulk-sms/",
        "blog/bulk-sms-for-corporate": "/products/bulk-sms/",
        "blog/bulk-sms-for-advertising-in-india": "/products/bulk-sms/",
        "blog/sms-service": "/products/bulk-sms/",
        "blog/sms-portal": "/products/bulk-sms/",
        "blog/sms-marketing-software": "/products/bulk-sms/",
        "blog/sms-sign-up": "/signup/",
        // Old pages with a close live match (Search Console 404 report, Dec 2026)
        "web-to-sms": "/products/bulk-sms/",
        "blog/bulk-sms-in-chennai": "/products/bulk-sms/",
        "blog/wedding-invitation-with-bulk-sms": "/products/bulk-sms/",
        "transactional-sms/1-trusted-transactional-sms-service-provider-in-india":
          "/blog/transactional-sms-india/",
      }).flatMap(([slug, destination]) => [
        { source: `/${slug}`, destination, permanent: true },
        { source: `/${slug}/`, destination, permanent: true },
      ]),
      // WordPress feeds, category archives and author pages. Feeds go back to
      // their post (which either renders or is caught by the map above);
      // archives and authors go to the blog index.
      {
        source: "/blog/category/:path*",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/author/:path*",
        destination: "/blog/",
        permanent: true,
      },
      {
        source: "/blog/:slug/feed/:rest*",
        destination: "/blog/:slug/",
        permanent: true,
      },
      // City and state landing pages (/bulk-sms-provider/<state>/<city>/) from
      // the old site. Some still rank; the bulk SMS product page is the
      // nearest live match.
      {
        source: "/bulk-sms-provider/:path*",
        destination: "/products/bulk-sms/",
        permanent: true,
      },
      // Old use-case agent URLs moved under /products/ai-agents/.
      {
        source: "/ai-agents/:path+",
        destination: "/products/ai-agents/:path+/",
        permanent: true,
      },
      // The old WordPress multilingual plugin exposed /<lang>/ copies of the
      // site. There are no translations now; send them to the homepage.
      {
        source: "/:lang(fr|tr|nl|ru|de|ko|it|es|ja|pt)/:path*",
        destination: "/",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
