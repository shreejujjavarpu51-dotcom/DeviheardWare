/** Outcome of one delivery channel. "off" = not configured (env vars missing). */
export type ChannelResult = "sent" | "failed" | "off";

export type DeliveryChannels = {
  /** Email to the business inbox */
  email: ChannelResult;
  /** WhatsApp notification to the business number */
  whatsapp: ChannelResult;
  /** Optional thank-you email to the customer */
  acknowledgement: ChannelResult;
};

/** Digits only, for wa.me links (e.g. "+91 98765 43210" → "919876543210"). */
export const phoneDigits = (phone: string) => phone.replace(/\D/g, "");
