import { siteConfig } from "./site";

/** Message pre-filled by the floating WhatsApp button. */
export const DEFAULT_WHATSAPP_MESSAGE = [
  "Hello Devi Hardware,",
  "",
  "I visited your website and would like to enquire about your construction materials and hardware products.",
  "",
  "I am interested in knowing more about your products, brands, availability, and pricing.",
  "",
  "Please share the details.",
  "",
  "Thank you.",
].join("\n");

/**
 * Builds a wa.me link with a URL-encoded, pre-filled message.
 * WhatsApp opens with the text ready — the customer reviews it and presses Send.
 * Nothing is ever sent automatically.
 */
export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Contextual message for a specific product, e.g. "Vahini Pipes". */
export function productEnquiryMessage(productName: string): string {
  return `Hello Devi Hardware, I am interested in ${productName}. Please share product details, availability, and pricing.`;
}

export function productWhatsappUrl(productName: string): string {
  return whatsappUrl(productEnquiryMessage(productName));
}

/** Contextual message for a customer segment (Industries page). */
export function segmentWhatsappUrl(segment: string): string {
  return whatsappUrl(
    `Hello Devi Hardware, we are a ${segment} in Hyderabad and would like to discuss a regular supply of materials. Please share details of your products, brands, availability, and pricing.`,
  );
}

/** Attributes shared by every WhatsApp link (opens the app on mobile, WhatsApp Web on desktop). */
export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
