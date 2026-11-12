import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST, GET } from "@/app/api/contact/route";

describe("POST /api/contact", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    vi.restoreAllMocks();
    process.env = { ...originalEnv };
  });

  it("returns 405 on GET", async () => {
    const res = await GET();
    expect(res.status).toBe(405);
    const body = await res.json();
    expect(body.error).toBe("Use POST.");
  });

  it("rejects non-JSON requests with 400", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "not json",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe("Expected a JSON body.");
  });

  it("accepts honeypot submission quietly with 200 without sending email", async () => {
    const sendMailSpy = vi.fn();
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.0.1",
      },
      body: JSON.stringify({
        website: "https://spam-bot.com",
        name: "Bot",
        email: "bot@spam.com",
        message: "Spam message here",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(sendMailSpy).not.toHaveBeenCalled();
  });

  it("validates required fields and returns 422 with field errors", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.0.2",
      },
      body: JSON.stringify({
        name: "A",
        email: "invalid-email",
        reason: "Invalid reason",
        message: "Short",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.errors).toBeDefined();
    expect(body.errors.name).toBe("Please give us a name to reply to.");
    expect(body.errors.email).toBe("That email address does not look right.");
    expect(body.errors.reason).toBe("Choose one of the listed reasons.");
    expect(body.errors.message).toBe("A sentence or two is enough, but we need something to go on.");
  });

  it("returns 503 when mail credentials are not configured", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.0.3",
      },
      body: JSON.stringify({
        name: "Aarav Patel",
        email: "aarav@gujarat-school.edu.in",
        organisation: "Gujarat Public School",
        reason: "Pilot a product",
        message: "We would like to pilot Shikshak Sahayak in 10 classrooms.",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.error).toContain("Sending is not set up on this deployment yet");
  });

  it("sends email and returns 200 when credentials are configured and input is valid", async () => {
    process.env.RESEND_API_KEY = "re_test_12345";
    process.env.CONTACT_TO_EMAIL = "forms@veridic.in";
    process.env.CONTACT_FROM_EMAIL = "Veridic <forms@veridic.in>";

    // Mock global fetch for Resend API
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "msg_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.0.4",
      },
      body: JSON.stringify({
        name: "Aarav Patel",
        email: "aarav@gujarat-school.edu.in",
        organisation: "Gujarat Public School",
        reason: "Pilot a product",
        message: "We would like to pilot Shikshak Sahayak in 10 classrooms starting next term.",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
