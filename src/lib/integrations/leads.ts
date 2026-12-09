import "server-only";

/**
 * Integration boundary for form submissions (Build Prompt §12, PRD §4.2, §6.3).
 *
 * The CRM (HubSpot or Zoho) and email providers are not confirmed yet, so nothing
 * vendor-specific is hard-coded in the UI. Each channel below is switched on by
 * environment variables (see .env.example):
 *
 *   LEAD_WEBHOOK_URL     → POST JSON to any endpoint (CRM intake, Zapier/Make, Zoho Flow, HubSpot workflow)
 *   RESEND_API_KEY       → internal notification + confirmation email to the submitter via Resend
 *   LEAD_NOTIFY_TO       → internal inbox for notifications (defaults to info@rubion.ng)
 *   EMAIL_FROM           → verified sender, e.g. "Rubion Technologies <no-reply@rubion.ng>"
 *
 * If no channel is configured, submissions are written to the server log only.
 */

export interface Lead {
  formId: string;
  formName: string;
  team: string;
  submittedAt: string;
  pageUrl?: string;
  data: Record<string, string>;
  attachment?: { filename: string; contentType: string; content: Buffer };
}

export interface DeliveryResult {
  delivered: boolean;
  channels: string[];
  confirmationSent: boolean;
}

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export function deliveryConfigured() {
  return Boolean(process.env.LEAD_WEBHOOK_URL || process.env.RESEND_API_KEY);
}

async function postWebhook(lead: Lead) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  const { attachment, ...rest } = lead;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` } : {}),
    },
    body: JSON.stringify({ ...rest, attachment: attachment ? { filename: attachment.filename, contentType: attachment.contentType, base64: attachment.content.toString("base64") } : undefined }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Lead webhook responded ${res.status}`);
  return true;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function sendEmail(payload: Record<string, unknown>) {
  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
}

async function sendEmails(lead: Lead) {
  if (!process.env.RESEND_API_KEY) return { notified: false, confirmed: false };
  const from = process.env.EMAIL_FROM ?? "Rubion Technologies <no-reply@rubion.ng>";
  const to = process.env.LEAD_NOTIFY_TO ?? "info@rubion.ng";
  const rows = Object.entries(lead.data)
    .map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0">${escapeHtml(k)}</th><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`)
    .join("");

  await sendEmail({
    from,
    to,
    reply_to: lead.data.email,
    subject: `[Website] ${lead.formName} — ${lead.data.fullName ?? lead.data.organisationName ?? lead.data.email}`,
    html: `<p>New ${escapeHtml(lead.formName)} submission for the ${escapeHtml(lead.team)} team.</p><table>${rows}</table><p>Page: ${escapeHtml(lead.pageUrl ?? "")}</p>`,
    ...(lead.attachment ? { attachments: [{ filename: lead.attachment.filename, content: lead.attachment.content.toString("base64") }] } : {}),
  });

  let confirmed = false;
  if (lead.data.email) {
    await sendEmail({
      from,
      to: lead.data.email,
      subject: "We’ve received your message — Rubion Technologies",
      html: `<p>Thank you for contacting Rubion Technologies. We have received your ${escapeHtml(lead.formName.toLowerCase())} and a member of our team will respond.</p><p>Rubion Technologies Ltd<br/>${escapeHtml(to)}</p>`,
    });
    confirmed = true;
  }
  return { notified: true, confirmed };
}

export async function deliverLead(lead: Lead): Promise<DeliveryResult> {
  const channels: string[] = [];
  if (await postWebhook(lead)) channels.push("webhook");
  const email = await sendEmails(lead);
  if (email.notified) channels.push("email");

  if (!channels.length) {
    // No provider configured yet: keep a record in the server log so nothing is silently lost in development.
    const { attachment, ...rest } = lead;
    console.info("[lead:log-only]", JSON.stringify({ ...rest, attachment: attachment?.filename }));
  }
  return { delivered: channels.length > 0, channels, confirmationSent: email.confirmed };
}
