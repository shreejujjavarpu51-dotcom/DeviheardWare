/**
 * Enquiry form validation — shared by the browser form and the API route,
 * so the rules are identical on both sides.
 */

export const productInterestOptions = [
  "Pipes (Vahini / Supreme / Astral / Sudhakar)",
  "Electrical (Havells / Polycab / Birla Orient)",
  "Paints (Birla Opus)",
  "Wall Putty (Birla Opus)",
  "Other Hardware / Construction Materials",
  "Multiple categories / Project supply",
] as const;

export type EnquiryValues = {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  product: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const emptyEnquiry: EnquiryValues = {
  fullName: "",
  companyName: "",
  phone: "",
  email: "",
  product: "",
  message: "",
};

const LIMITS = {
  fullName: 80,
  companyName: 120,
  phone: 20,
  email: 120,
  product: 80,
  message: 1500,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  // strip control characters, collapse surrounding whitespace
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

/** Accepts Indian mobile numbers with or without +91 / 0 prefix and spaces or dashes. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let local = digits;
  if (digits.length === 12 && digits.startsWith("91")) local = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) local = digits.slice(1);
  return /^[6-9]\d{9}$/.test(local) ? `+91 ${local.slice(0, 5)} ${local.slice(5)}` : null;
}

export function validateEnquiry(input: Record<string, unknown>): {
  values: EnquiryValues;
  errors: EnquiryErrors;
  valid: boolean;
} {
  const values: EnquiryValues = {
    fullName: clean(input.fullName, LIMITS.fullName),
    companyName: clean(input.companyName, LIMITS.companyName),
    phone: clean(input.phone, LIMITS.phone),
    email: clean(input.email, LIMITS.email).toLowerCase(),
    product: clean(input.product, LIMITS.product),
    message: clean(input.message, LIMITS.message),
  };

  const errors: EnquiryErrors = {};

  if (values.fullName.length < 2) errors.fullName = "Please enter your full name.";

  if (!values.phone) errors.phone = "Please enter your phone number.";
  else {
    const phone = normalisePhone(values.phone);
    if (!phone) errors.phone = "Enter a valid 10-digit Indian mobile number.";
    else values.phone = phone;
  }

  if (!values.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address.";

  if (!values.product) errors.product = "Please choose the product you are interested in.";
  else if (!(productInterestOptions as readonly string[]).includes(values.product))
    errors.product = "Please choose an option from the list.";

  if (values.message.length < 10)
    errors.message = "Please describe your requirement (at least 10 characters).";

  return { values, errors, valid: Object.keys(errors).length === 0 };
}

/** Plain-text summary used for WhatsApp hand-off and email body. */
export function enquirySummary(v: EnquiryValues): string {
  return [
    "Hello Devi Hardware, I would like to send an enquiry.",
    "",
    `Name: ${v.fullName}`,
    v.companyName ? `Company: ${v.companyName}` : null,
    `Phone: ${v.phone}`,
    `Email: ${v.email}`,
    `Product: ${v.product}`,
    "",
    `Requirement: ${v.message}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
