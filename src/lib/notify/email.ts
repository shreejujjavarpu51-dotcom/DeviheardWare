import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site";
import { enquirySummary, type EnquiryValues } from "@/lib/validation";
import { phoneDigits, type ChannelResult } from "./types";

/**
 * Email delivery over SMTP (Gmail / Google Workspace, Zoho, Outlook, cPanel mail…).
 * Server-only: reads secrets from environment variables.
 */

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
  acknowledge: boolean;
};

function readConfig(): SmtpConfig | null {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASSWORD,
    ENQUIRY_FROM_EMAIL,
    ENQUIRY_TO_EMAIL,
    ENQUIRY_SEND_ACKNOWLEDGEMENT,
  } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return null;
  const port = Number(SMTP_PORT || 587);
  return {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    user: SMTP_USER,
    pass: SMTP_PASSWORD,
    from: ENQUIRY_FROM_EMAIL || SMTP_USER,
    to: ENQUIRY_TO_EMAIL || siteConfig.enquiryEmail, // comma-separated list is allowed
    acknowledge: ENQUIRY_SEND_ACKNOWLEDGEMENT === "true",
  };
}

export const emailConfigured = () => readConfig() !== null;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Branded HTML wrapper that renders well in Gmail, Outlook and phone mail apps. */
function layout(title: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#f5f7fa;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#202124">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e3e8ef">
    <tr><td style="background:#0b2d4f;padding:20px 24px;border-bottom:4px solid #ed1c24">
      <div style="color:#ffffff;font-size:18px;font-weight:bold;letter-spacing:1px">DEVI <span style="color:#ff4b52">HARDWARE</span></div>
      <div style="color:#c9d6e3;font-size:13px;margin-top:4px">${esc(title)}</div>
    </td></tr>
    <tr><td style="padding:24px">${inner}</td></tr>
    <tr><td style="padding:14px 24px;background:#f5f7fa;color:#6b7280;font-size:12px">
      ${esc(siteConfig.legalName)} · ${esc(siteConfig.location.city)}, ${esc(siteConfig.location.region)} · ${esc(siteConfig.phone.display)}
    </td></tr>
  </table></body></html>`;
}

function businessEmailHtml(v: EnquiryValues): string {
  const rows: [string, string][] = [
    ["Name", v.fullName],
    ["Company", v.companyName || "—"],
    ["Phone", v.phone],
    ["Email", v.email],
    ["Product", v.product],
  ];
  const wa = `https://wa.me/${phoneDigits(v.phone)}?text=${encodeURIComponent(
    `Hello ${v.fullName}, thank you for your enquiry about ${v.product} with Devi Hardware.`,
  )}`;
  const inner = `
    <h2 style="margin:0 0 16px;color:#0b2d4f;font-size:20px">New enquiry from the website</h2>
    <table role="presentation" width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([k, val]) =>
            `<tr><td style="border-bottom:1px solid #e3e8ef;font-weight:bold;width:110px;color:#0b2d4f">${k}</td><td style="border-bottom:1px solid #e3e8ef">${esc(val)}</td></tr>`,
        )
        .join("")}
    </table>
    <h3 style="margin:22px 0 8px;color:#0b2d4f;font-size:15px">Requirement</h3>
    <p style="margin:0;white-space:pre-wrap;line-height:1.55;font-size:14px;background:#f5f7fa;padding:12px 14px;border-radius:8px">${esc(v.message)}</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:22px"><tr>
      <td style="padding-right:10px"><a href="tel:${esc(v.phone.replace(/\s/g, ""))}" style="display:inline-block;background:#0b2d4f;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:14px;font-weight:bold">Call customer</a></td>
      <td style="padding-right:10px"><a href="${wa}" style="display:inline-block;background:#25d366;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:14px;font-weight:bold">WhatsApp customer</a></td>
      <td><a href="mailto:${esc(v.email)}" style="display:inline-block;background:#ed1c24;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:14px;font-weight:bold">Reply by email</a></td>
    </tr></table>`;
  return layout("Website enquiry", inner);
}

function acknowledgementHtml(v: EnquiryValues): string {
  const first = v.fullName.split(" ")[0];
  const inner = `
    <h2 style="margin:0 0 12px;color:#0b2d4f;font-size:20px">Thank you, ${esc(first)}!</h2>
    <p style="margin:0 0 12px;line-height:1.6;font-size:14px">We have received your enquiry about <strong>${esc(v.product)}</strong>. Our team will get back to you with availability and pricing.</p>
    <p style="margin:0 0 6px;font-size:14px;font-weight:bold;color:#0b2d4f">Your requirement</p>
    <p style="margin:0 0 18px;white-space:pre-wrap;line-height:1.55;font-size:14px;background:#f5f7fa;padding:12px 14px;border-radius:8px">${esc(v.message)}</p>
    <p style="margin:0;line-height:1.6;font-size:14px">Need a faster answer? Call or WhatsApp us on <strong>${esc(siteConfig.phone.display)}</strong>.</p>`;
  return layout("Enquiry received", inner);
}

/** Sends the enquiry to the business inbox and, if enabled, a thank-you email to the customer. */
export async function sendEnquiryEmails(v: EnquiryValues): Promise<{ business: ChannelResult; customer: ChannelResult }> {
  const cfg = readConfig();
  if (!cfg) return { business: "off", customer: "off" };

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
  });
  const from = `"${siteConfig.name}" <${cfg.from}>`;

  let business: ChannelResult = "failed";
  try {
    await transporter.sendMail({
      from,
      to: cfg.to,
      replyTo: `"${v.fullName.replace(/"/g, "")}" <${v.email}>`,
      subject: `New enquiry: ${v.product} — ${v.fullName}${v.companyName ? ` (${v.companyName})` : ""}`,
      text: enquirySummary(v),
      html: businessEmailHtml(v),
    });
    business = "sent";
  } catch (error) {
    console.error("[enquiry] business email failed:", error instanceof Error ? error.message : error);
  }

  let customer: ChannelResult = "off";
  if (cfg.acknowledge) {
    try {
      await transporter.sendMail({
        from,
        to: v.email,
        replyTo: cfg.to.split(",")[0].trim(),
        subject: `We received your enquiry — ${siteConfig.name}`,
        text: `Thank you, ${v.fullName}. We have received your enquiry about ${v.product} and will get back to you with availability and pricing. For a faster answer, call or WhatsApp ${siteConfig.phone.display}.`,
        html: acknowledgementHtml(v),
      });
      customer = "sent";
    } catch (error) {
      customer = "failed";
      console.error("[enquiry] acknowledgement email failed:", error instanceof Error ? error.message : error);
    }
  }

  return { business, customer };
}
