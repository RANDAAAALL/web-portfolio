import "server-only";
import { Resend } from "resend";
import type { ContactMessage } from "@/lib/api/contact-contract";
import { renderContactEmail } from "@/lib/helper/render-contact-email";

let resend: Resend | undefined;

export function sendContactEmail(message: ContactMessage) {
  // Build environments may have no Resend key.
  resend ??= new Resend(process.env.RESEND_API_KEY);
  return resend.emails.send({
    from: "Portfolio Contact <onboarding@resend.dev>",
    to: ["recipient@example.invalid"],
    replyTo: message.senderEmail,
    subject: message.subject,
    html: renderContactEmail(message),
  });
}
