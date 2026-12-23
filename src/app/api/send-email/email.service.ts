import "server-only";
import { Resend } from "resend";
import type { ContactMessage } from "@/lib/api/contact-contract";
import { renderContactEmail } from "@/lib/helper/render-contact-email";

let resend: Resend | undefined;

export function sendContactEmail(message: ContactMessage) {
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim();
  if (!recipient) throw new Error("CONTACT_RECIPIENT_EMAIL is required to send contact messages.");

  // Build environments may have no Resend key.
  resend ??= new Resend(process.env.RESEND_API_KEY);
  return resend.emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    to: [recipient],
    replyTo: message.senderEmail,
    subject: message.subject,
    html: renderContactEmail(message),
  });
}
