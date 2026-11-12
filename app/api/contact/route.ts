import { NextResponse } from "next/server";
import { MailNotConfiguredError, renderNotification, sendMail } from "@/lib/mailer";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { field, isEmail, readJsonObject } from "@/lib/validation";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const REASONS = ["Pilot a product", "Partnership or research", "Press", "Something else"] as const;

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "contact"), 5, 15 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many messages from this connection. Try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body = await readJsonObject(request);
  if (!body) {
    return NextResponse.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  // Honeypot: a real person never fills a field they cannot see. Answer as if
  // the message was accepted so bots do not learn to retry.
  if (field(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = field(body.name, 100);
  const email = field(body.email, 200);
  const organisation = field(body.organisation, 140);
  const reason = field(body.reason, 60);
  const message = field(body.message, 4000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please give us a name to reply to.";
  if (!isEmail(email)) errors.email = "That email address does not look right.";
  if (reason && !REASONS.includes(reason as (typeof REASONS)[number])) {
    errors.reason = "Choose one of the listed reasons.";
  }
  if (message.length < 10) errors.message = "A sentence or two is enough, but we need something to go on.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Organisation", organisation || "—"],
    ["Reason", reason || "—"],
    ["Message", message],
  ];

  try {
    const rendered = renderNotification(`New enquiry — ${site.name}`, rows);
    await sendMail({
      subject: `Enquiry from ${name}${organisation ? ` (${organisation})` : ""}`,
      replyTo: email,
      ...rendered,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof MailNotConfiguredError) {
      return NextResponse.json(
        { error: `Sending is not set up on this deployment yet. Please email ${site.contact.email} directly.` },
        { status: 503 },
      );
    }
    console.error("[contact] send failed", error);
    return NextResponse.json(
      { error: `We could not send that. Please email ${site.contact.email} directly.` },
      { status: 502 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });
}
