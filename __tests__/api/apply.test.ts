import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST, GET } from "@/app/api/apply/route";

describe("POST /api/apply", () => {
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
    const req = new Request("http://localhost/api/apply", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "not json",
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe("Expected a JSON body.");
  });

  it("accepts honeypot submission quietly with 200", async () => {
    const req = new Request("http://localhost/api/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.1.1",
      },
      body: JSON.stringify({
        website: "https://spam-bot.com",
        name: "Bot",
        email: "bot@spam.com",
        area: "Applied ML",
        message: "Spam application content here",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
  });

  it("validates required fields and URL format for link", async () => {
    const req = new Request("http://localhost/api/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.1.2",
      },
      body: JSON.stringify({
        name: "A",
        email: "bad-email",
        area: "Invalid Role",
        link: "not-a-valid-url",
        message: "Too short",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.errors).toBeDefined();
    expect(body.errors.name).toBe("Please tell us your name.");
    expect(body.errors.email).toBe("That email address does not look right.");
    expect(body.errors.area).toBe("Pick the closest area.");
    expect(body.errors.link).toBe("That needs to be a full URL, starting with https://");
    expect(body.errors.message).toBe("Tell us a little more — a couple of sentences is fine.");
  });

  it("returns 503 when mail credentials are not configured", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;

    const req = new Request("http://localhost/api/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.1.3",
      },
      body: JSON.stringify({
        name: "Pooja Shah",
        email: "pooja@example.com",
        area: "Applied ML",
        link: "https://github.com/poojashah",
        message: "I have built on-device vision models using PyTorch Mobile and ONNX Runtime.",
      }),
    });
    const res = await POST(req);
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.error).toContain("Sending is not set up on this deployment yet");
  });

  it("sends application email and returns 200 when credentials are configured and input is valid", async () => {
    process.env.RESEND_API_KEY = "re_test_12345";
    process.env.CONTACT_TO_EMAIL = "forms@veridic.in";
    process.env.CONTACT_FROM_EMAIL = "Veridic <forms@veridic.in>";

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "msg_apply_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const req = new Request("http://localhost/api/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.0.1.4",
      },
      body: JSON.stringify({
        name: "Pooja Shah",
        email: "pooja@example.com",
        area: "Applied ML",
        link: "https://github.com/poojashah",
        message: "I have built on-device vision models using PyTorch Mobile and ONNX Runtime for low-light conditions.",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
