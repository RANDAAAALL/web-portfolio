import { contactLimits, type ContactMessage } from "@/lib/api/contact-contract";

const EMAIL_PATTERN = /^[^\s@,;:<>()[\]\\"]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const MAX_NAME_LENGTH = contactLimits.namePart * 2 + 1;

function readField(value: unknown, maxLength: number) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= maxLength ? text : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseContactMessage(body: unknown): ContactMessage | null {
  if (!isRecord(body)) return null;

  const name = readField(body.name, MAX_NAME_LENGTH);
  const senderEmail = readField(body.senderEmail, contactLimits.senderEmail);
  const subject = readField(body.subject, contactLimits.subject);
  const message = readField(body.message, contactLimits.message);

  if (!name || !senderEmail || !subject || !message) return null;
  if (!EMAIL_PATTERN.test(senderEmail) || /[\r\n]/.test(subject)) return null;

  return { name, senderEmail, subject, message };
}
