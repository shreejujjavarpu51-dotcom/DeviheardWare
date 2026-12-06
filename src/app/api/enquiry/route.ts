import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/validation";
import { emailConfigured, sendEnquiryEmails } from "@/lib/notify/email";
import { sendEnquiryWhatsApp, whatsappConfigured } from "@/lib/notify/whatsapp";
import type { DeliveryChannels } from "@/lib/notify/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ── Simple in-memory rate limit (per server instance): 5 enquiries / 10 min / IP ── */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_REQUESTS;
}

/**
 * Receives the contact form and delivers it to the business by
 *  • email (SMTP) — plus an optional thank-you email to the customer, and
 *  • WhatsApp (Meta WhatsApp Business Cloud API, approved template),
 * in parallel. Each channel is optional and switched on by environment variables.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success, send nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, reason: "rate_limited" }, { status: 429 });
  }

  const { values, errors, valid } = validateEnquiry(body);
  if (!valid) {
    return NextResponse.json({ ok: false, reason: "invalid", errors }, { status: 422 });
  }

  if (!emailConfigured() && !whatsappConfigured()) {
    // Nothing configured — be honest so the form offers a manual WhatsApp hand-off instead.
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }

  const [email, whatsapp] = await Promise.all([sendEnquiryEmails(values), sendEnquiryWhatsApp(values)]);
  const channels: DeliveryChannels = { email: email.business, whatsapp, acknowledgement: email.customer };
  const delivered = channels.email === "sent" || channels.whatsapp === "sent";

  return NextResponse.json(
    delivered ? { ok: true, channels } : { ok: false, reason: "delivery_failed", channels },
    { status: delivered ? 200 : 502 },
  );
}

export function GET() {
  return NextResponse.json({ ok: false, reason: "method_not_allowed" }, { status: 405, headers: { Allow: "POST" } });
}
