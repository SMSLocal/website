"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowRight, CheckCircle2, Info, Loader2 } from "lucide-react"

/**
 * Sign-up form for product updates on the Changelog and Status pages.
 * Sends the email address to the team via /api/subscribe and only says it
 * worked when the server confirms the team was notified.
 */
export function ChangelogSubscribe() {
  const pathname = usePathname() ?? ""
  const source = pathname.includes("/status") ? "status" : "changelog"

  const [email, setEmail] = useState("")
  const [website, setWebsite] = useState("") // honeypot, hidden from people
  const [stage, setStage] = useState<"form" | "sending" | "done" | "failed">("form")
  const [error, setError] = useState<string | null>(null)

  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!valid || stage === "sending") return
    setError(null)
    setStage("sending")
    try {
      const res = await fetch("/api/subscribe/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source, website }),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; notified?: boolean; message?: string }
      if (res.status === 429) {
        setError("Too many sign-ups from this network. Please try again later.")
        setStage("form")
        return
      }
      if (!res.ok || !data.ok) {
        setError(data.message ?? "Could not sign you up. Please try again.")
        setStage("form")
        return
      }
      setStage(data.notified ? "done" : "failed")
    } catch {
      setError("Network error. Please try again in a moment.")
      setStage("form")
    }
  }

  if (stage === "done" || stage === "failed") {
    const ok = stage === "done"
    return (
      <div
        aria-live="polite"
        className="mx-auto mt-8 flex max-w-md items-start justify-center gap-2.5 rounded-xl border border-primary/25 bg-primary/[0.06] px-5 py-4 text-left"
      >
        {ok ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        ) : (
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        )}
        <p className="text-[14px] font-medium text-white">
          {ok ? (
            "Thanks. We've noted your email and will send you product updates."
          ) : (
            <>
              We couldn&apos;t record your sign-up. Please email{" "}
              <a href="mailto:info@smslocal.in" className="underline underline-offset-2">
                info@smslocal.in
              </a>{" "}
              instead.
            </>
          )}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mx-auto mt-8 max-w-md">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-label="Email address"
          autoComplete="email"
          className="min-w-0 flex-1 rounded-lg border border-border bg-background px-4 py-3 text-[14px] text-foreground outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
        />
        {/* Honeypot: hidden from people, bots tend to fill it */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          name="website"
        />
        <button
          type="submit"
          disabled={!valid || stage === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {stage === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
      <p className="mt-2.5 text-center text-[12px] text-white/55">
        We use your email only for SMSLocal updates. See our{" "}
        <a href="/legal/privacy/" className="underline underline-offset-2 hover:text-white">privacy policy</a>.
      </p>
      {error ? (
        <p role="alert" className="mt-2 text-center text-[12.5px] text-red-300">
          {error}
        </p>
      ) : null}
    </form>
  )
}
