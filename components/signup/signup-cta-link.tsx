"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Loader2 } from "lucide-react"

const APP_SIGNUP_URL = "https://app.smslocal.in/signup"

/**
 * The sign-up button opens another site, so on a slow phone nothing seems to
 * happen after the tap and people tap again. This shows "Opening…" straight
 * away. It stays a plain link, so the click tracking that watches links keeps
 * working, and it resets if the visitor comes back with the browser's back
 * button or the page does not move on.
 */
export function SignupCtaLink() {
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    const reset = () => setOpening(false)
    window.addEventListener("pageshow", reset)
    return () => window.removeEventListener("pageshow", reset)
  }, [])

  useEffect(() => {
    if (!opening) return
    const timer = window.setTimeout(() => setOpening(false), 10000)
    return () => window.clearTimeout(timer)
  }, [opening])

  return (
    <Link
      href={APP_SIGNUP_URL}
      onClick={() => setOpening(true)}
      aria-busy={opening}
      className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110"
    >
      {opening ? (
        <>
          Opening&hellip;
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        </>
      ) : (
        <>
          Start your trial
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </>
      )}
    </Link>
  )
}
