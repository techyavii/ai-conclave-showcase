import type { RegistrationInput } from "./registration-schema";

const NOTIFY_EMAIL_FALLBACK = "info@ailiteracyconclave.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Sends the notification email via Resend's HTTP API (no SMTP — works on Cloudflare Workers). */
export async function sendRegistrationEmail(data: RegistrationInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  const from = process.env.RESEND_FROM_EMAIL ?? "AI Literacy Conclave 2027 <onboarding@resend.dev>";
  const to = process.env.REGISTRATION_NOTIFY_EMAIL ?? NOTIFY_EMAIL_FALLBACK;

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Organization Name", data.organizationName],
    ["Type of Organization", data.organizationType],
    ["Signature Vertical", data.vertical],
    ["Contact No.", data.phone],
    ["Email", data.email],
  ];

  const html = `
    <h2>New AI Literacy Conclave 2027 Registration</h2>
    <table cellpadding="6" cellspacing="0" style="border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) => `
        <tr>
          <td style="font-weight:600;border:1px solid #ddd">${escapeHtml(label)}</td>
          <td style="border:1px solid #ddd">${escapeHtml(value)}</td>
        </tr>`,
        )
        .join("")}
    </table>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `New Registration — ${data.vertical}`,
      html,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Resend API error (${response.status}): ${body}`);
  }
}

/** Appends a row to the Google Sheet via the Apps Script Web App webhook. */
export async function appendRegistrationRow(data: RegistrationInput): Promise<void> {
  const webhookUrl = process.env.REGISTRATION_SHEET_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("REGISTRATION_SHEET_WEBHOOK_URL is not configured");
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      timestamp: new Date().toISOString(),
      name: data.name,
      organizationName: data.organizationName,
      organizationType: data.organizationType,
      vertical: data.vertical,
      phone: data.phone,
      email: data.email,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`Sheet webhook error (${response.status}): ${body}`);
  }
}
