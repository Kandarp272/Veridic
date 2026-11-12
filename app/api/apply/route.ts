import { NextResponse } from "next/server";
import { MailNotConfiguredError, renderNotification, sendMail } from "@/lib/mailer";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { field, isEmail, isHttpUrl, readJsonObject } from "@/lib/validation";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const AREAS = ["Applied ML", "Mobile or frontend", "Field deployment", "Something else"] as const;

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "apply"), 4, 15 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many applications from this connection. Try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const body = await readJsonObject(request);
  if (!body) {
    return NextResponse.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  if (field(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = field(body.name, 100);
  const email = field(body.email, 200);
  const area = field(body.area, 60);
  const link = field(body.link, 400);
  const message = field(body.message, 4000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!isEmail(email)) errors.email = "That email address does not look right.";
  if (!area || !AREAS.includes(area as (typeof AREAS)[number])) errors.area = "Pick the closest area.";
  if (link && !isHttpUrl(link)) errors.link = "That needs to be a full URL, starting with https://";
  if (message.length < 20) errors.message = "Tell us a little more — a couple of sentences is fine.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Area", area],
    ["Link", link || "—"],
    ["Message", message],
  ];

  try {
    const rendered = renderNotification(`New application — ${site.name}`, rows);
    await sendMail({
      subject: `Application: ${name} — ${area}`,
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
    console.error("[apply] send failed", error);
    return NextResponse.json(
      { error: `We could not send that. Please email ${site.contact.email} directly.` },
      { status: 502 },
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });
}
