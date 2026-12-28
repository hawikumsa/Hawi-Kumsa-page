import "server-only";
import { Resend } from "resend";
import { site } from "@/content/site";

function resendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function fromAddress(): string {
  return process.env.EMAIL_FROM ?? site.email;
}

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ESCAPES[character] ?? character);
}

export async function sendReportEmail(options: {
  to: string;
  name: string;
  pdf: Buffer;
}): Promise<{ sent: boolean; reason?: string }> {
  const client = resendClient();
  if (!client) return { sent: false, reason: "not_configured" };

  try {
    const { error } = await client.emails.send({
      from: fromAddress(),
      to: options.to,
      subject: "Your Lucid Elegance report",
      html: `
        <div style="font-family:Helvetica,Arial,sans-serif;color:#141413;line-height:1.6">
          <p>Thank you for taking the Self-Check, ${escapeHtml(options.name)}.</p>
          <p>Your full report is attached as a PDF.</p>
          <p>
            <a href="${site.url}/enquire">Request a full assessment</a><br />
            <a href="${site.url}/enquire?intent=review">Ask for a review of my results</a><br />
            <a href="${site.url}/enquire?intent=call">Book a 15-minute follow-up call</a>
          </p>
          <p style="color:#5f5c55;font-size:12px">Lucid Elegance, Addis Ababa. ${site.deskHours}.</p>
        </div>
      `,
      attachments: [
        {
          filename: "lucid-elegance-report.pdf",
          content: options.pdf,
        },
      ],
    });
    if (error) return { sent: false, reason: error.message };
    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      reason: error instanceof Error ? error.message : "unknown error",
    };
  }
}

export async function sendLeadAlert(options: {
  name: string;
  businessName: string;
  email: string;
  kind: string;
  message?: string;
  businessType?: string;
}): Promise<boolean> {
  const client = resendClient();
  const to = process.env.LEAD_ALERT_TO;
  if (!client || !to) return false;

  const rows = [
    ["Name", options.name],
    ["Business", options.businessName],
    ["Type", options.businessType],
    ["Email", options.email],
  ].filter((pair): pair is [string, string] => Boolean(pair[1]));

  try {
    const { error } = await client.emails.send({
      from: fromAddress(),
      to,
      replyTo: options.email,
      subject: `New ${options.kind} enquiry: ${options.businessName}`,
      html: `
        <div style="font-family:Helvetica,Arial,sans-serif;color:#141413;line-height:1.6">
          <p>A new ${escapeHtml(options.kind)} enquiry has arrived.</p>
          <table cellpadding="0" cellspacing="0" style="margin:12px 0">
            ${rows
              .map(
                ([label, value]) =>
                  `<tr><td style="padding:2px 16px 2px 0;color:#5f5c55">${label}</td><td>${escapeHtml(value)}</td></tr>`,
              )
              .join("")}
          </table>
          ${
            options.message
              ? `<div style="border-left:2px solid #c6a15b;padding-left:12px;white-space:pre-wrap">${escapeHtml(options.message)}</div>`
              : ""
          }
          <p style="color:#5f5c55;font-size:12px;margin-top:16px">
            Full record: ${site.url}/leads with your viewer token. Reply to this email to answer the enquiry directly.
          </p>
        </div>
      `,
    });
    return !error;
  } catch {
    return false;
  }
}
