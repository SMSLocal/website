import { NextResponse } from "next/server"
import { isCaptchaConfigured, verifyCaptcha } from "@/lib/seo/captcha"
import {
  checkLimit,
  getClientIdentifier,
  isRateLimitConfigured,
} from "@/lib/security/rate-limit"
import { htmlTable, sendMail, textBlock } from "@/lib/email/mailer"

/**
 * POST /api/tools/free-sms/send
 *   body: { name, useCase, phone: "9876543210", consent: true, captchaToken, captchaAnswer }
 *
 * This route does NOT send an SMS. It is a contact request: after the checks
 * below, the visitor's name, number and use case are emailed to the team. The response says whether
 * that email went out (`notified`), so the page never claims more than happened.
 *
 * Checks, in order:
 *   1. Captcha verification (HMAC-signed, 5-min TTL).
 *   2. Phone format validation (10-digit Indian mobile).
 *   3. The visitor ticked the consent box.
 *   4. Per-IP rolling cap — 5 requests per 7 days.
 *   5. Per-phone rolling cap — 2 requests per 7 days.
 */

const E164_IN = /^[6-9]\d{9}$/

/** Keep in sync with FREE_SMS_USE_CASES in components/forms/sms-local-form.tsx. */
const USE_CASES = [
  "OTP or verification codes",
  "Order, booking or account updates",
  "Offers and promotions",
  "Not sure yet",
]

type SendBody = {
  name?: string
  useCase?: string
  phone?: string
  consent?: boolean
  captchaToken?: string
  captchaAnswer?: string | number
}

function blockedResponse(
  source: "ip" | "phone",
  retryAfterSeconds: number,
  meta: { ip?: string; phone?: string },
) {
  const totalSeconds = Math.max(0, retryAfterSeconds)
  const days = Math.floor(totalSeconds / 86_400)
  const hours = Math.floor((totalSeconds % 86_400) / 3600)
  const friendly =
    days >= 1
      ? `${days} day${days === 1 ? "" : "s"}${
          hours > 0 ? ` ${hours} hr` : ""
        }`
      : hours >= 1
        ? `${hours} hour${hours === 1 ? "" : "s"}`
        : `${Math.max(1, Math.ceil(totalSeconds / 60))} minutes`

  const message =
    source === "ip"
      ? `This network has reached the limit of 5 requests in 7 days. Try again in ${friendly}, or contact our team.`
      : `This number has already been submitted twice in 7 days. Try again in ${friendly}, or contact our team.`

  return NextResponse.json(
    {
      error: "blocked",
      source,
      retryAfterSeconds: totalSeconds,
      retryAfterHuman: friendly,
      message,
      meta,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(totalSeconds),
        "Cache-Control": "no-store",
      },
    },
  )
}

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

export async function POST(req: Request) {
  if (!isRateLimitConfigured()) {
    return NextResponse.json(
      {
        error: "service_unavailable",
        message:
          "The free-SMS tool is temporarily unavailable. Please try again later.",
      },
      { status: 503 },
    )
  }

  let body: SendBody = {}
  try {
    body = (await req.json()) as SendBody
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 })
  }

  // 1) Captcha
  if (isCaptchaConfigured()) {
    const captchaResult = await verifyCaptcha(
      body.captchaToken,
      body.captchaAnswer,
    )
    if (!captchaResult.ok) {
      return NextResponse.json(
        {
          error: "captcha_failed",
          reason: captchaResult.reason,
          message:
            captchaResult.reason === "expired"
              ? "The maths check expired. Solve the new question and try again."
              : "That answer was not correct. Try the new maths check.",
        },
        { status: 400 },
      )
    }
  }

  // 2) Phone format
  const phoneRaw = String(body.phone ?? "").replace(/\D/g, "")
  const phone = phoneRaw.slice(-10)
  if (!E164_IN.test(phone)) {
    return NextResponse.json(
      {
        error: "invalid_phone",
        message:
          "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
      },
      { status: 400 },
    )
  }

  // 2b) Name and use case
  const name = String(body.name ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 80)
  if (name.length < 2) {
    return NextResponse.json(
      { error: "invalid_name", message: "Enter your name." },
      { status: 400 },
    )
  }
  const useCase = USE_CASES.includes(String(body.useCase)) ? String(body.useCase) : ""
  if (!useCase) {
    return NextResponse.json(
      { error: "invalid_use_case", message: "Choose what you want to send." },
      { status: 400 },
    )
  }

  // 3) Consent: without it the details are not passed on.
  if (body.consent !== true) {
    return NextResponse.json(
      {
        error: "consent_required",
        message: "Tick the box to let SMSLocal contact you on this number.",
      },
      { status: 400 },
    )
  }

  // 4) Per-IP cap
  const ip = getClientIdentifier(req)
  const ipLimit = await checkLimit("free_sms_ip", ip)
  if (!ipLimit.success) {
    return blockedResponse("ip", ipLimit.retryAfterSeconds, { ip })
  }

  // 5) Per-recipient-phone cap
  const phoneLimit = await checkLimit("free_sms_phone", phone)
  if (!phoneLimit.success) {
    return blockedResponse("phone", phoneLimit.retryAfterSeconds, { phone })
  }

  // Audit log so /dev/security can show this (the rate-limiter already
  // tracks aggregates; this is just for the operator's terminal).
  console.log("[v0] free-sms contact request", {
    ip,
    phone: `${phone.slice(0, 5)}xxxxx`,
    ipRemaining: ipLimit.remaining,
    phoneRemaining: phoneLimit.remaining,
  })

  // Email the number to the team. FREE_SMS_NOTIFY="false" turns this off.
  let notified = false
  if (process.env.FREE_SMS_NOTIFY !== "false") {
    const rows: [string, string | undefined][] = [
      ["Name", name],
      ["Phone", `+91${phone}`],
      ["Wants to send", useCase],
      ["Consent", "Visitor agreed to be contacted. No SMS was sent."],
      ["Source", "smslocal.in — /resources/tools/free-sms-without-registration/"],
    ]
    const mail = await sendMail({
      subject: `Free SMS page: enquiry from ${name} (+91${phone})`,
      text: textBlock(rows),
      html: htmlTable(rows),
    })
    notified = mail.ok === true && !mail.skipped
    if (!mail.ok && !mail.skipped) {
      console.error("[v0] free-sms notification failed", { error: mail.error })
    }
  }

  return NextResponse.json({ ok: true, smsSent: false, notified })
}
