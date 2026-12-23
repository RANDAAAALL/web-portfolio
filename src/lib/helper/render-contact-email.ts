import type { ContactMessage } from "@/lib/api/contact-contract";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderContactEmail({ name, senderEmail, subject, message }: ContactMessage) {
  return `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8">
    <meta name="x-apple-disable-message-reformatting">
  </head>
  <body style="background-color:#f9fafb">
    <div style="display:none;max-height:0;overflow:hidden">New message from your portfolio contact form</div>
    <table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" border="0"
      style="max-width:37.5em;background-color:#fff;border-radius:8px">
      <tr>
        <td style="padding:24px;font:14px/24px Arial,sans-serif">
          <p style="font-size:18px;font-weight:bold;margin-bottom:12px">📩 You received a new message!</p>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(senderEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong> ${escapeHtml(message).replace(/\r\n?|\n/g, "<br>")}</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
