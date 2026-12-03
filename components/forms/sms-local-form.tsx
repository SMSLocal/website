"use client"

/**
 * SmsLocalForm — the contact form in the hero of
 * /resources/tools/free-sms-without-registration.
 *
 * It does NOT send an SMS, and must never say or suggest that it does. The
 * visitor enters their name, their own mobile number and what they want to
 * send; only after ticking the consent box are these emailed to the team
 * (see /api/tools/free-sms/send).
 * The number is never put in a page address.
 */

import { useEffect, useId, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
  MessageSquare,
  RefreshCw,
  Timer,
} from "lucide-react"

const E164_IN = /^[6-9]\d{9}$/

/** Keep in sync with USE_CASES in app/api/tools/free-sms/send/route.ts. */
export const FREE_SMS_USE_CASES = [
  "OTP or verification codes",
  "Order, booking or account updates",
  "Offers and promotions",
  "Not sure yet",
] as const

type SendResponse = {
  ok?: boolean
  error?: string
  reason?: string
  message?: string
  source?: "ip" | "phone"
  retryAfterHuman?: string
  retryAfterSeconds?: number
  smsSent?: boolean
  notified?: boolean
}

type CaptchaState = {
  question: string
  token: string
  loading: boolean
  error: string | null
}

export function SmsLocalForm() {
  const nameId = useId()
  const phoneId = useId()
  const useCaseId = useId()
  const captchaId = useId()

  const [name, setName] = useState("")
  const [useCase, setUseCase] = useState("")
  const [phone, setPhone] = useState("")
  const [captcha, setCaptcha] = useState<CaptchaState>({
    question: "",
    token: "",
    loading: true,
    error: null,
  })
  const [captchaAnswer, setCaptchaAnswer] = useState("")
  const [agree, setAgree] = useState(false)
  const [stage, setStage] = useState<"form" | "submitting" | "sent" | "blocked">(
    "form",
  )
  const [error, setError] = useState<string | null>(null)
  const [blockInfo, setBlockInfo] = useState<{
    source: "ip" | "phone"
    retryAfterHuman: string
    message: string
  } | null>(null)
  const [notified, setNotified] = useState(false)

  const phoneClean = phone.replace(/\D/g, "").slice(-10)
  const phoneValid = E164_IN.test(phoneClean)
  const nameValid = name.trim().length >= 2

  /** Refresh captcha from server. Memoised via state setter. */
  async function loadCaptcha() {
    setCaptcha((c) => ({ ...c, loading: true, error: null }))
    setCaptchaAnswer("")
    try {
      const res = await fetch("/api/tools/free-sms/captcha/", { cache: "no-store" })
      const data = (await res.json()) as {
        question?: string
        token?: string
        error?: string
      }
      if (!res.ok || !data.question || !data.token) {
        throw new Error(data.error ?? `HTTP ${res.status}`)
      }
      setCaptcha({
        question: data.question,
        token: data.token,
        loading: false,
        error: null,
      })
    } catch (err) {
      setCaptcha({
        question: "",
        token: "",
        loading: false,
        error:
          err instanceof Error ? err.message : "Could not load the maths check.",
      })
    }
  }

  useEffect(() => {
    loadCaptcha()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const canSubmit =
    nameValid &&
    useCase.length > 0 &&
    phoneValid &&
    agree &&
    captchaAnswer.trim().length > 0 &&
    !captcha.loading &&
    captcha.token.length > 0 &&
    stage === "form"

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)

    if (!nameValid) {
      setError("Enter your name.")
      return
    }
    if (!phoneValid) {
      setError("Enter a valid 10-digit Indian mobile number.")
      return
    }
    if (!useCase) {
      setError("Choose what you want to send.")
      return
    }
    if (!agree) {
      setError("Tick the box to let us contact you on this number.")
      return
    }
    if (!captcha.token) {
      setError("The maths check could not be loaded. Please refresh.")
      return
    }

    setStage("submitting")
    try {
      const res = await fetch("/api/tools/free-sms/send/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          useCase,
          phone: phoneClean,
          consent: agree,
          captchaToken: captcha.token,
          captchaAnswer,
        }),
      })
      const data = (await res.json()) as SendResponse

      if (res.status === 429 && data.error === "blocked") {
        setBlockInfo({
          source: data.source ?? "ip",
          retryAfterHuman: data.retryAfterHuman ?? "7 days",
          message: data.message ?? "Limit reached. Please try again later.",
        })
        setStage("blocked")
        return
      }

      if (!res.ok || !data.ok) {
        const msg = data.message ?? "Could not submit your number. Please try again."
        setError(msg)
        // Re-issue captcha so a wrong answer doesn't trap the user.
        await loadCaptcha()
        setStage("form")
        return
      }

      setNotified(data.notified === true)
      setStage("sent")
    } catch (err) {
      setError("Network error — please try again in a moment.")
      setStage("form")
    }
  }

  /* ───────────────── Blocked state ───────────────── */
  if (stage === "blocked" && blockInfo) {
    return (
      <aside
        role="alert"
        aria-live="assertive"
        className="relative overflow-hidden rounded-2xl border border-amber-300/40 bg-white/95 p-6 shadow-2xl shadow-black/30 backdrop-blur"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/30">
            <Timer className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[16px] font-semibold tracking-tight text-foreground">
              {blockInfo.source === "ip"
                ? "This network has reached the form limit"
                : "This number was already sent to us"}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              {blockInfo.message}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-md bg-amber-500/10 px-2.5 py-1 text-[11.5px] font-semibold text-amber-700 ring-1 ring-amber-500/25">
              <Timer className="h-3.5 w-3.5" />
              Unblocks in {blockInfo.retryAfterHuman}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/company/contact/"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:brightness-110"
              >
                Contact our team
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setBlockInfo(null)
                  setStage("form")
                  loadCaptcha()
                }}
                className="inline-flex h-9 items-center rounded-lg border border-foreground/15 bg-background px-4 text-[12.5px] font-medium hover:bg-foreground/5"
              >
                Try a different number
              </button>
            </div>
          </div>
        </div>
      </aside>
    )
  }

  /* ───────────────── Submitted state ───────────────── */
  if (stage === "sent") {
    return (
      <aside
        aria-live="polite"
        className="relative overflow-hidden rounded-2xl border border-emerald-300/30 bg-white/95 p-7 text-foreground shadow-2xl shadow-black/30 backdrop-blur"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 ring-1 ring-emerald-500/30">
            {notified ? <CheckCircle2 className="h-6 w-6" /> : <Info className="h-6 w-6" />}
          </div>
          <div className="min-w-0">
            <h3 className="text-[16px] font-semibold tracking-tight text-foreground">
              {notified
                ? "Thanks, our team has your details."
                : "We could not pass your details to our team."}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              No SMS has been sent.{" "}
              {notified
                ? "They will contact you about sending SMS for your business."
                : "Please use the contact page, or create an account."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/signup/"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:brightness-110"
              >
                Create an account
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/company/contact/"
                className="inline-flex h-9 items-center rounded-lg border border-foreground/15 bg-background px-4 text-[12.5px] font-medium hover:bg-foreground/5"
              >
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </aside>
    )
  }

  /* ───────────────── Form ───────────────── */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/95 p-5 text-foreground shadow-2xl shadow-black/30 backdrop-blur sm:p-6"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl"
      />

      {/* Header */}
      <header className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
          <MessageSquare className="h-[18px] w-[18px]" aria-hidden />
        </div>
        <div>
          <p className="text-[14px] font-semibold leading-tight tracking-tight">
            Send SMS for your business
          </p>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            Tell us what you need and our team will contact you
          </p>
        </div>
      </header>

      <p className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 p-3 text-[12.5px] leading-relaxed text-foreground/85">
        <Info className="mt-0.5 h-4 w-4 flex-none text-amber-700" aria-hidden />
        <span>
          <strong>This form does not send an SMS.</strong> It sends your
          details to the SMSLocal team.
        </span>
      </p>

      {/* Name */}
      <div className="mt-4 space-y-1.5">
        <label htmlFor={nameId} className="block text-[12px] font-medium text-foreground/85">
          Your name
        </label>
        <input
          id={nameId}
          type="text"
          autoComplete="name"
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2.5 text-[14px] outline-none placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
        />
      </div>

      {/* Phone */}
      <div className="mt-4 space-y-1.5">
        <label
          htmlFor={phoneId}
          className="block text-[12px] font-medium text-foreground/85"
        >
          Your mobile number
        </label>
        <div className="flex items-stretch overflow-hidden rounded-lg border border-foreground/15 bg-background focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/15">
          <span className="flex select-none items-center gap-1 border-r border-foreground/10 bg-foreground/[0.04] px-3 text-[13px] font-medium text-muted-foreground">
            <span aria-hidden>{"\uD83C\uDDEE\uD83C\uDDF3"}</span>
            +91
          </span>
          <input
            id={phoneId}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="98765 43210"
            aria-invalid={phone.length > 0 && !phoneValid}
            className="w-full bg-transparent px-3 py-2.5 text-[14px] outline-none placeholder:text-muted-foreground/60"
          />
        </div>
        {phone.length > 0 && !phoneValid ? (
          <p className="text-[11.5px] text-destructive">
            Use a 10-digit Indian mobile starting with 6, 7, 8 or 9.
          </p>
        ) : null}
      </div>

      {/* What they want to send */}
      <div className="mt-4 space-y-1.5">
        <label htmlFor={useCaseId} className="block text-[12px] font-medium text-foreground/85">
          What do you want to send?
        </label>
        <select
          id={useCaseId}
          value={useCase}
          onChange={(e) => setUseCase(e.target.value)}
          className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2.5 text-[14px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
        >
          <option value="" disabled>
            Choose one
          </option>
          {FREE_SMS_USE_CASES.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>

      {/* Captcha + submit */}
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor={captchaId}
              className="text-[12px] font-medium text-foreground/85"
            >
              Quick check{" "}
              {captcha.loading ? (
                <span className="text-muted-foreground">— loading…</span>
              ) : captcha.error ? (
                <span className="text-destructive">— retry below</span>
              ) : (
                <>
                  —{" "}
                  <span className="font-semibold tabular-nums text-foreground">
                    {captcha.question}
                  </span>
                </>
              )}
            </label>
            <button
              type="button"
              onClick={loadCaptcha}
              disabled={captcha.loading}
              className="inline-flex items-center gap-1 rounded text-[10.5px] font-medium text-muted-foreground hover:text-foreground disabled:opacity-50"
              aria-label="Reload maths check"
            >
              <RefreshCw
                className={`h-3 w-3 ${captcha.loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
          <input
            id={captchaId}
            type="text"
            inputMode="numeric"
            value={captchaAnswer}
            onChange={(e) =>
              setCaptchaAnswer(e.target.value.replace(/[^\d-]/g, "").slice(0, 3))
            }
            placeholder="Answer"
            disabled={captcha.loading || !!captcha.error}
            className="w-full rounded-lg border border-foreground/15 bg-background px-3 py-2.5 text-[13.5px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/15 disabled:bg-muted/50"
          />
        </div>
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-[13px] font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {stage === "submitting" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              Send my details
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-3.5 w-3.5 rounded border-foreground/25 text-primary focus:ring-primary"
        />
        <span>
          This is my own number, and SMSLocal may contact me on it. See the{" "}
          <Link href="/legal/privacy/" className="underline underline-offset-2 hover:text-foreground">
            privacy policy
          </Link>
          .
        </span>
      </label>

      {error ? (
        <p
          role="alert"
          className="mt-3 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-[12px] text-destructive"
        >
          {error}
        </p>
      ) : null}

    </form>
  )
}
