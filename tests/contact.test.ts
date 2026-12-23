import assert from "node:assert/strict";
import { test } from "node:test";
import { parseContactMessage } from "../src/app/api/send-email/validation";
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
