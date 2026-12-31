import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn();
vi.mock("@/lib/resend", () => ({
  getResend: () => ({ emails: { send } }),
}));

const { POST } = await import("./route");
const { render, toPlainText } = await import("react-email");

const validBody = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  intent: "servicio",
  message: "Hola, me gustaría hablar de un proyecto.",
};

let ipCounter = 0;

function request(
  body: unknown,
  {
    origin = "https://gerardomartinez.dev",
    ip = `10.0.0.${++ipCounter}`,
  }: { origin?: string | null; ip?: string } = {},
) {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    "x-forwarded-for": ip,
  };
  if (origin) headers.origin = origin;
  return new Request("https://gerardomartinez.dev/api/contact", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(() => {
  send.mockReset();
  send.mockResolvedValue({ error: null });
  process.env.CONTACT_TO_EMAIL = "inbox@example.com";
});

describe("POST /api/contact", () => {
  it("sends the email for a valid submission", async () => {
    const res = await POST(request(validBody));

    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledOnce();
    expect(send.mock.calls[0][0]).toMatchObject({
      to: "inbox@example.com",
      replyTo: "ada@example.com",
      subject: "Nuevo contacto (servicio) de Ada Lovelace",
    });
  });

  it("accepts both the www and the apex Origin", async () => {
    for (const origin of ["https://www.gerardomartinez.dev", "https://gerardomartinez.dev"]) {
      expect((await POST(request(validBody, { origin }))).status).toBe(200);
    }
  });

  it("rejects requests without an allowed Origin", async () => {
    expect((await POST(request(validBody, { origin: null }))).status).toBe(403);
    expect(
      (await POST(request(validBody, { origin: "https://evil.example" }))).status,
    ).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects an intent outside the allowed values", async () => {
    const res = await POST(request({ ...validBody, intent: "spam\r\nBcc: x" }));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Datos inválidos" });
    expect(send).not.toHaveBeenCalled();
  });

  it.each([
    ["a line feed", "Ada\nBcc: x@example.com"],
    ["a carriage return", "Ada\r\nBcc: x@example.com"],
    ["a tab", "Ada\tLovelace"],
    ["a NUL", "Ada\u0000Lovelace"],
    ["a C1 control character", "Ada\u0085Lovelace"],
  ])("rejects a name with %s", async (_label, name) => {
    const res = await POST(request({ ...validBody, name }));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Datos inválidos" });
    expect(send).not.toHaveBeenCalled();
  });

  it("still accepts names with accents, spaces, hyphens and apostrophes", async () => {
    for (const name of ["José Ángel Ñandú", "Anne-Marie O'Neil", "  Ada Lovelace  "]) {
      expect((await POST(request({ ...validBody, name }))).status, name).toBe(200);
    }
    expect(send).toHaveBeenCalledTimes(3);
  });

  it("rejects malformed JSON and oversized bodies", async () => {
    expect((await POST(request("{oops"))).status).toBe(400);
    expect((await POST(request("a".repeat(20_000)))).status).toBe(413);
    expect(send).not.toHaveBeenCalled();
  });

  it("silently accepts the honeypot without sending", async () => {
    const res = await POST(request({ ...validBody, contactCheck: "bot" }));

    expect(res.status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("limits each IP to 5 requests per window", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) {
      statuses.push((await POST(request(validBody, { ip: "203.0.113.7" }))).status);
    }

    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
    expect(send).toHaveBeenCalledTimes(5);
  });

  it("returns 502 when Resend fails", async () => {
    send.mockResolvedValue({ error: { message: "down" } });
    vi.spyOn(console, "error").mockImplementation(() => {});

    expect((await POST(request(validBody))).status).toBe(502);
  });
});

// GHSA-42h4-gpjh-8xhf and GHSA-67qx-9g9r-35qr (domutils) need an attacker to
// control the structure of an HTML or feed document. These tests check that
// what the visitor writes reaches the email as escaped text, so it adds no
// element, and that the route never asks Resend for a plain-text version,
// the only path from this site into html-to-text and domutils.
describe("contact email escaping", () => {

  // Each payload fits the schema (name <= 100, message 10..2000 characters).
  const deepNesting = "<div>".repeat(395);
  const feed = `<rss><channel>${"<item><media:content url='x'/></item>".repeat(50)}</channel></rss>`;
  const breakout =
    "</p></td></tr></table><script>alert(1)</script><img src=x onerror=alert(1)><a href='javascript:alert(1)'>x</a>";
  const payloads = [deepNesting, feed, breakout];
  const hostileName = "<b>Ada</b><div><img src=x>";

  async function sentHtml(body: Record<string, string>) {
    send.mockClear();
    expect((await POST(request(body))).status).toBe(200);
    const payload = send.mock.calls[0][0];
    return { payload, html: await render(payload.react) };
  }

  // How React escapes text content.
  const escapeHtml = (text: string) =>
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");

  // Number of tags in the document: escaped text contributes none.
  const tagCount = (html: string) => (html.match(/</g) ?? []).length;

  it("never asks Resend for a plain-text version", async () => {
    const { payload } = await sentHtml(validBody);
    expect(payload).not.toHaveProperty("text");
    expect(payload).not.toHaveProperty("html");
  });

  it("escapes the message and the name, so they add no element", async () => {
    const { html: baseline } = await sentHtml(validBody);

    for (const message of [...payloads, ...payloads.map((p) => `${p}\n\nfin`)]) {
      expect(message.length).toBeLessThanOrEqual(2000);
      const { html } = await sentHtml({ ...validBody, name: hostileName, message });

      expect(tagCount(html)).toBe(tagCount(baseline));
      expect(html).not.toMatch(/<(script|img|a|item|rss|channel|media:content)\b/i);
      expect(html).toContain(escapeHtml(message));
      expect(html).toContain(escapeHtml(hostileName));
    }
  });

  it("keeps the hostile text as text if a plain-text version is ever added", async () => {
    for (const message of payloads) {
      const { html } = await sentHtml({ ...validBody, message });
      const started = performance.now();
      const text = toPlainText(html);

      expect(performance.now() - started).toBeLessThan(1000);
      expect(text).toContain(message.slice(0, 60));
    }
  });
});
