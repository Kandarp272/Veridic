/**
 * Transactional email via Resend's REST API.
 *
 * Deliberately dependency-free: one POST, no SDK. If the key is missing the
 * request fails loudly rather than pretending a message was delivered —
 * silently dropping a school's enquiry is worse than an error message.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export type MailInput = {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
};

export class MailNotConfiguredError extends Error {
  constructor() {
    super("Email is not configured on this deployment.");
    this.name = "MailNotConfiguredError";
  }
}

function config() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !to || !from) return null;
  return { apiKey, to, from };
}

export function isMailConfigured(): boolean {
  return config() !== null;
}

export async function sendMail(input: MailInput): Promise<void> {
  const cfg = config();
  if (!cfg) {
    console.error(
      "[mail] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL are not all set. Submission was NOT delivered.",
    );
    throw new MailNotConfiguredError();
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: cfg.from,
      to: [cfg.to],
      subject: input.subject,
      text: input.text,
      html: input.html,
      ...(input.replyTo ? { reply_to: input.replyTo } : {}),
    }),
    // Never let a slow provider hang the serverless function.
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("[mail] Resend rejected the message", response.status, detail.slice(0, 500));
    throw new Error("The email provider rejected the message.");
  }
}

/** Escape user input before it is interpolated into an HTML email. */
export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Consistent, readable notification email for both forms. */
export function renderNotification(heading: string, rows: Array<[string, string]>): { text: string; html: string } {
  const text = [heading, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", "— Sent from veridic site"].join("\n");

  const html = `<!doctype html>
<html><body style="margin:0;background:#050506;padding:28px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif">
  <div style="max-width:560px;margin:0 auto;background:#0b0b0e;border:1px solid #232326;border-radius:14px;padding:26px">
    <p style="margin:0 0 18px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#7e838d">${esc(heading)}</p>
    <table style="width:100%;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) => `<tr>
        <td style="padding:11px 0;border-top:1px solid #1d1d21;vertical-align:top;width:150px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#7e838d">${esc(k)}</td>
        <td style="padding:11px 0;border-top:1px solid #1d1d21;vertical-align:top;font-size:14px;line-height:1.6;color:#e7e9ec">${esc(v)}</td>
      </tr>`,
        )
        .join("")}
    </table>
  </div>
</body></html>`;

  return { text, html };
}
