import { siteConfig } from "@/lib/site";
import type { EnquiryValues } from "@/lib/validation";
import type { ChannelResult } from "./types";

/**
 * Automatic WhatsApp notification to the business, via Meta's official
 * WhatsApp Business Cloud API (graph.facebook.com).
 *
 * WhatsApp only lets a business start a conversation with an APPROVED
 * message template, so this sends the "website enquiry" template described in
 * the README, filling its six {{placeholders}} with the enquiry details.
 * Server-only: reads secrets from environment variables.
 */

type WhatsAppConfig = {
  token: string;
  phoneNumberId: string;
  template: string;
  language: string;
  apiVersion: string;
  recipients: string[];
};

function readConfig(): WhatsAppConfig | null {
  const {
    WHATSAPP_ACCESS_TOKEN,
    WHATSAPP_PHONE_NUMBER_ID,
    WHATSAPP_TEMPLATE_NAME,
    WHATSAPP_TEMPLATE_LANGUAGE,
    WHATSAPP_API_VERSION,
    WHATSAPP_NOTIFY_TO,
  } = process.env;
  if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_TEMPLATE_NAME) return null;
  const recipients = (WHATSAPP_NOTIFY_TO || siteConfig.whatsappNumber)
    .split(",")
    .map((n) => n.replace(/\D/g, ""))
    .filter((n) => n.length >= 10);
  if (recipients.length === 0) return null;
  return {
    token: WHATSAPP_ACCESS_TOKEN,
    phoneNumberId: WHATSAPP_PHONE_NUMBER_ID,
    template: WHATSAPP_TEMPLATE_NAME,
    language: WHATSAPP_TEMPLATE_LANGUAGE || "en",
    apiVersion: WHATSAPP_API_VERSION || "v22.0",
    recipients,
  };
}

export const whatsappConfigured = () => readConfig() !== null;

/**
 * Template parameters may not contain new lines, tabs or more than four
 * consecutive spaces, and may not be empty.
 */
function param(text: string, max: number): { type: "text"; text: string } {
  const clean = text
    .replace(/[\r\n\t]+/g, " | ")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, max);
  return { type: "text", text: clean || "-" };
}

export function enquiryTemplateParams(v: EnquiryValues) {
  return [
    param(v.fullName, 80),
    param(v.companyName || "Not provided", 120),
    param(v.phone, 30),
    param(v.email, 120),
    param(v.product, 80),
    param(v.message, 700),
  ];
}

async function sendTo(cfg: WhatsAppConfig, to: string, v: EnquiryValues): Promise<boolean> {
  const res = await fetch(`https://graph.facebook.com/${cfg.apiVersion}/${cfg.phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: cfg.template,
        language: { code: cfg.language },
        components: [{ type: "body", parameters: enquiryTemplateParams(v) }],
      },
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error(`[enquiry] WhatsApp API error ${res.status}:`, detail.slice(0, 500));
    return false;
  }
  return true;
}

/** Sends the enquiry to every number in WHATSAPP_NOTIFY_TO (default: the business WhatsApp number). */
export async function sendEnquiryWhatsApp(v: EnquiryValues): Promise<ChannelResult> {
  const cfg = readConfig();
  if (!cfg) return "off";
  try {
    const results = await Promise.all(cfg.recipients.map((to) => sendTo(cfg, to, v).catch(() => false)));
    return results.some(Boolean) ? "sent" : "failed";
  } catch (error) {
    console.error("[enquiry] WhatsApp delivery failed:", error instanceof Error ? error.message : error);
    return "failed";
  }
}
