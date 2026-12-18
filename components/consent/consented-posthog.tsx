"use client"

/**
 * PostHog product analytics, gated behind the visitor's analytics-cookie
 * consent — the same rule as GA4 and Vercel Analytics. Before consent (or
 * after a Reject) posthog-js is never initialised, so no cookies are written
 * and nothing is sent. Withdrawing consent later opts the visitor out.
 *
 * Route changes: the App Router navigates without a full reload, so automatic
 * pageview capture is off and the effect below sends a $pageview on every
 * pathname/query change instead.
 *
 * Loading: posthog-js is downloaded only after consent, once the browser is
 * idle, so it neither weighs on visitors who decline nor slows down the tap on
 * "Accept all".
 *
 * Note: the CSP in next.config.mjs must allow the PostHog hosts below in
 * script-src and connect-src or the SDK is blocked.
 */

import { usePathname, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { getPostHog, loadPostHog } from "@/lib/analytics/posthog-client"
import { useHasConsent } from "./cookie-consent"

/** PostHog project token for smslocal.in. Write-only and public by design. */
export const POSTHOG_KEY = "phc_q8WyP4UuRPsTo9ChWCsj4YMmyWHiNBvuMaNj5dzczXr3"
export const POSTHOG_HOST = "https://us.i.posthog.com"

export function ConsentedPostHog() {
  const granted = useHasConsent("analytics")
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [ready, setReady] = useState(false)

  // First grant: fetch and start PostHog when the browser has nothing urgent.
  useEffect(() => {
    if (!granted || ready) return
    let cancelled = false
    const start = () => {
      loadPostHog()
        .then((posthog) => {
          if (cancelled) return
          posthog.init(POSTHOG_KEY, {
            api_host: POSTHOG_HOST,
            ui_host: "https://us.posthog.com",
            defaults: "2025-05-24",
            capture_pageview: false,
            // Without this, turning off automatic pageviews also turns off
            // $pageleave, and bounce rate and time on page go wrong.
            capture_pageleave: true,
            person_profiles: "identified_only",
          })
          setReady(true)
        })
        .catch(() => {
          /* analytics must never break the page */
        })
    }
    // Safari has no requestIdleCallback.
    const idle = typeof window.requestIdleCallback === "function"
    const handle = idle
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 300)
    return () => {
      cancelled = true
      if (idle) window.cancelIdleCallback(handle)
      else window.clearTimeout(handle)
    }
  }, [granted, ready])

  // Consent changed after PostHog was started.
  useEffect(() => {
    const posthog = getPostHog()
    if (!ready || !posthog) return
    if (!granted) posthog.opt_out_capturing()
    else if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing()
  }, [granted, ready])

  useEffect(() => {
    if (!granted || !ready) return
    const qs = searchParams?.toString()
    getPostHog()?.capture("$pageview", {
      $current_url: window.location.origin + pathname + (qs ? `?${qs}` : ""),
    })
  }, [granted, ready, pathname, searchParams])

  return null
}
