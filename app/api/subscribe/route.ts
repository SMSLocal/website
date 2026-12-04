import { NextResponse } from "next/server"
import { checkLimit, getClientIdentifier, rateLimitResponse } from "@/lib/security/rate-limit"
import { htmlTable, sendMail, textBlock } from "@/lib/email/mailer"

/**
 * POST /api/subscribe
 *   body: { email, source, website }
 *
 * Sign-up for product updates from the Changelog and Status pages. There is no
 * mailing list yet, so the request is emailed to the team (MAIL_TO, default
 * info@smslocal.in). The response says whether that email went out
 * (`notified`), so the page never claims more than happened.
 */

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SOURCES = ["changelog", "status"] as const

type Body = { email?: string; source?: string; website?: string }

export async function POST(req: Request) {
  const rate = await checkLimit("subscribe", getClientIdentifier(req))
  if (!rate.success) return rateLimitResponse(rate)

  let body: Body = {}
  try {
    body = (await req.json()) as Body
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 })
  }

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, notified: false })
  }

  const email = String(body.email ?? "").trim().slice(0, 254)
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "invalid_email", message: "Enter a valid email address." },
      { status: 400 },
    )
  }
  const source = (SOURCES as readonly string[]).includes(String(body.source)) ? String(body.source) : "unknown"

  const rows: [string, string | undefined][] = [
    ["Email", email],
    ["Wants", "Product updates by email"],
    ["Source", `smslocal.in — /resources/${source}/`],
  ]
  const mail = await sendMail({
    subject: `Updates sign-up from ${email}`,
    text: textBlock(rows),
    html: htmlTable(rows),
    replyTo: email,
  })
  const notified = mail.ok === true && !mail.skipped
  if (!mail.ok && !mail.skipped) {
    console.error("[subscribe] notification failed", { error: mail.error })
  }

  return NextResponse.json({ ok: true, notified })
}
