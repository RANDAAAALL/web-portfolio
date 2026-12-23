import assert from "node:assert/strict";
import { test } from "node:test";
import { parseContactMessage } from "../src/app/api/send-email/validation";
import { ApiError } from "../src/lib/api/client";
import { contactApi } from "../src/lib/api/contact";
import { contactLimits } from "../src/lib/api/contact-contract";
import { renderContactEmail } from "../src/lib/helper/render-contact-email";
import { rateLimitResponse } from "../src/lib/redis/rate-limit-response";

const message = { name: "Jane Doe", senderEmail: "jane@example.org", subject: "Hello", message: "Hi!" };

test("both name fields fit with their separating space", () => {
  const part = "A".repeat(contactLimits.namePart);
  const name = `${part} ${part}`;
  assert.equal(parseContactMessage({ ...message, name })?.name, name);
  assert.equal(parseContactMessage({ ...message, name: name + "A" }), null);
});

test("reject malformed payloads and header breaks", () => {
  for (const body of [
    null,
    [],
    {},
    { ...message, name: 123 },
    { ...message, subject: "Hi\r\nBcc: user@example.org" },
  ]) {
    assert.equal(parseContactMessage(body), null);
  }
});

test("escape message HTML and preserve line breaks", () => {
  const html = renderContactEmail({ ...message, message: "A & B\r\n<script>" });
  assert.match(html, /A &amp; B<br>&lt;script&gt;/);
});

test("retry after the last blocked limit resets, ignoring successful limits", (t) => {
  t.mock.method(Date, "now", () => 1000);
  const allowed = { success: true, reset: 60000 };
  const blocked = { success: false, reset: 12500 };
  assert.equal(rateLimitResponse(allowed), null);
  assert.equal(rateLimitResponse(allowed, blocked)?.headers.get("Retry-After"), "12");
  assert.equal(rateLimitResponse(blocked, { success: false, reset: 21000 })?.headers.get("Retry-After"), "20");
});

test("the contact client posts JSON and validates the receipt", async (t) => {
  const receipt = { payload: { id: "test-id" } };
  t.mock.method(globalThis, "fetch", async (path: string, options: RequestInit) => {
    assert.equal(path, "/api/send-email");
    assert.equal(options.method, "POST");
    assert.equal(options.body, JSON.stringify(message));
    return Response.json(receipt);
  });
  assert.deepEqual(await contactApi.sendMessage(message), receipt);
});

test("the contact client rejects malformed success responses", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("<html>Unexpected page</html>"));
  await assert.rejects(contactApi.sendMessage(message), ApiError);
});

test("the contact client preserves the API error and retry delay", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ errorMessage: "Slow down" }, { status: 429, headers: { "Retry-After": "12" } }),
  );
  await assert.rejects(contactApi.sendMessage(message), {
    name: "ApiError",
    message: "Slow down",
    status: 429,
    retryAfterSeconds: 12,
  });
});
