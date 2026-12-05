interface ContactEmailInput {
  inquiryLabel: string;
  name: string;
  email: string;
  companyOrLocation?: string;
  budgetRange?: string;
  subject: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function buildContactEmail(input: ContactEmailInput) {
  const {
    inquiryLabel,
    name,
    email,
    companyOrLocation,
    budgetRange,
    subject,
    message,
  } = input;

  const emailSubject = `[Portfolio · ${inquiryLabel}] ${subject}`;

  const metaLines = [
    `Track: ${inquiryLabel}`,
    `From: ${name} <${email}>`,
    companyOrLocation ? `Company / Location: ${companyOrLocation}` : null,
    budgetRange ? `Estimated Budget: ${budgetRange}` : null,
  ].filter(Boolean);

  const text = `${metaLines.join("\n")}\n\n---\n\n${message}`;

  const safeTrack = escapeHtml(inquiryLabel);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeCompany = companyOrLocation ? escapeHtml(companyOrLocation) : "";
  const safeBudget = budgetRange ? escapeHtml(budgetRange) : "";
  const safeMessageHtml = escapeHtml(message).replaceAll("\n", "<br />");

  const metaRows = [
    `<tr><td style="padding:6px 0;color:#64748b;font-size:13px;width:150px;">Inquiry Track</td><td style="padding:6px 0;color:#0f172a;font-size:14px;font-weight:600;">${safeTrack}</td></tr>`,
    `<tr><td style="padding:6px 0;color:#64748b;font-size:13px;">Sender</td><td style="padding:6px 0;color:#0f172a;font-size:14px;">${safeName} &lt;<a href="mailto:${safeEmail}" style="color:#4f46e5;text-decoration:none;">${safeEmail}</a>&gt;</td></tr>`,
    safeCompany
      ? `<tr><td style="padding:6px 0;color:#64748b;font-size:13px;">Company / Location</td><td style="padding:6px 0;color:#0f172a;font-size:14px;">${safeCompany}</td></tr>`
      : "",
    safeBudget
      ? `<tr><td style="padding:6px 0;color:#64748b;font-size:13px;">Estimated Budget</td><td style="padding:6px 0;color:#059669;font-size:14px;font-weight:600;">${safeBudget}</td></tr>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
      <div style="padding:20px 24px;background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);color:#ffffff;">
        <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;font-weight:700;">New Portfolio Inquiry</div>
        <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;">${safeSubject}</h1>
      </div>
      <div style="padding:24px;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:20px;border-bottom:1px solid #e2e8f0;padding-bottom:16px;">
          ${metaRows}
        </table>
        <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;font-weight:700;margin-bottom:8px;">Message</div>
        <div style="padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;font-size:14px;line-height:1.65;color:#1e293b;">
          ${safeMessageHtml}
        </div>
        <p style="margin:20px 0 0;font-size:12px;color:#64748b;">
          Hit <strong>Reply</strong> in your email client to respond directly to ${safeName} (${safeEmail}).
        </p>
      </div>
    </div>
  </body>
</html>`;

  return {
    subject: emailSubject,
    html,
    text,
  };
}
