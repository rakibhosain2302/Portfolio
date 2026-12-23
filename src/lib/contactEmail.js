/*
 * Email that the contact form sends to the site owner.
 * Built with tables + inline styles so it renders the same in Gmail,
 * Outlook, Apple Mail and on phones. Everything the visitor typed is escaped.
 */

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const BRAND = "#6366f1";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export function buildContactEmail({ name, email, subject, message, siteName = "Portfolio", siteUrl = "" }) {
  const sentAt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());

  const initial = esc((name.trim()[0] || "?").toUpperCase());
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const preheader = `${name}: ${message.replace(/\s+/g, " ").slice(0, 110)}`;
  const words = message.trim().split(/\s+/).length;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f1f2f9;-webkit-text-size-adjust:100%;">
  <!-- inbox preview text -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f1f2f9;">
    <tr>
      <td align="center" style="padding:32px 14px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">

          <!-- header -->
          <tr>
            <td style="background:#0f0f1a;background-image:linear-gradient(135deg,#1e1b4b 0%,#0f0f1a 70%);border-radius:16px 16px 0 0;padding:28px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${FONT};">
                    <span style="display:inline-block;padding:6px 10px;border:1px solid rgba(99,102,241,0.55);border-radius:9px;background:rgba(99,102,241,0.18);color:#ffffff;font-family:'Courier New',monospace;font-size:14px;font-weight:700;letter-spacing:0.5px;">&lt;RH/&gt;</span>
                  </td>
                  <td align="right" style="font-family:${FONT};font-size:12px;color:#a5b4fc;">${esc(sentAt)}</td>
                </tr>
              </table>
              <p style="margin:22px 0 6px;font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:#a5b4fc;">New message &middot; ${esc(siteName)}</p>
              <h1 style="margin:0;font-family:${FONT};font-size:22px;line-height:1.35;font-weight:700;color:#ffffff;">${esc(subject)}</h1>
            </td>
          </tr>

          <!-- body -->
          <tr>
            <td style="background:#ffffff;padding:28px 32px 8px;">

              <!-- sender -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f6f6fd;border:1px solid #e5e6f6;border-radius:12px;">
                <tr>
                  <td width="64" style="padding:16px 0 16px 16px;vertical-align:middle;">
                    <div style="width:44px;height:44px;line-height:44px;border-radius:50%;background:${BRAND};background-image:linear-gradient(135deg,#6366f1,#8b5cf6);color:#ffffff;text-align:center;font-family:${FONT};font-size:18px;font-weight:700;">${initial}</div>
                  </td>
                  <td style="padding:16px 16px 16px 4px;vertical-align:middle;font-family:${FONT};">
                    <div style="font-size:16px;font-weight:700;color:#111827;">${esc(name)}</div>
                    <a href="mailto:${esc(email)}" style="font-size:14px;color:${BRAND};text-decoration:none;">${esc(email)}</a>
                  </td>
                </tr>
              </table>

              <!-- message -->
              <p style="margin:26px 0 10px;font-family:${FONT};font-size:12px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;color:#6b7280;">Message</p>
              <div style="border-left:3px solid ${BRAND};padding:2px 0 2px 16px;font-family:${FONT};font-size:15px;line-height:1.7;color:#1f2937;white-space:pre-wrap;word-break:break-word;">${esc(message)}</div>

              <!-- reply button -->
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:30px 0 8px;">
                <tr>
                  <td style="border-radius:10px;background:${BRAND};background-image:linear-gradient(90deg,#6366f1,#8b5cf6);">
                    <a href="${replyHref}" style="display:inline-block;padding:13px 26px;font-family:${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;">Reply to ${esc(name.split(" ")[0])} &rarr;</a>
                  </td>
                </tr>
              </table>
              <p style="margin:0 0 24px;font-family:${FONT};font-size:13px;color:#6b7280;">Or just hit <strong>Reply</strong> &mdash; it goes straight to ${esc(email)}.</p>
            </td>
          </tr>

          <!-- details -->
          <tr>
            <td style="background:#ffffff;padding:0 32px 26px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #eceef5;font-family:${FONT};font-size:13px;color:#6b7280;">
                <tr>
                  <td style="padding:16px 0 0;">Received</td>
                  <td align="right" style="padding:16px 0 0;color:#374151;">${esc(sentAt)} (Dhaka)</td>
                </tr>
                <tr>
                  <td style="padding:8px 0 0;">Length</td>
                  <td align="right" style="padding:8px 0 0;color:#374151;">${words} word${words === 1 ? "" : "s"}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- footer -->
          <tr>
            <td style="background:#fafafe;border-top:1px solid #eceef5;border-radius:0 0 16px 16px;padding:18px 32px;font-family:${FONT};font-size:12px;line-height:1.6;color:#9ca3af;text-align:center;">
              Sent from the contact form on ${siteUrl ? `<a href="${esc(siteUrl)}" style="color:#6b7280;text-decoration:underline;">${esc(siteUrl.replace(/^https?:\/\//, ""))}</a>` : esc(siteName)}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `New message from your ${siteName}`,
    "",
    `Subject: ${subject}`,
    `From:    ${name} <${email}>`,
    `Date:    ${sentAt} (Dhaka)`,
    "",
    "----------------------------------------",
    message,
    "----------------------------------------",
    "",
    `Reply to this email to answer ${name} directly.`,
  ].join("\n");

  return { html, text };
}
