"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Phone, RotateCcw, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { siteConfig, telHref } from "@/lib/site";
import {
  emptyEnquiry,
  enquirySummary,
  productInterestOptions,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
} from "@/lib/validation";
import { whatsappUrl } from "@/lib/whatsapp";
import type { DeliveryChannels } from "@/lib/notify/types";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  /** Email actually delivered by the server. */
  | { kind: "sent"; values: EnquiryValues; channels?: DeliveryChannels }
  /** Validated, but online delivery is unavailable — hand off to WhatsApp / phone. */
  | { kind: "handoff"; values: EnquiryValues; reason: "not_configured" | "failed" };

const fieldBase =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[0.95rem] text-charcoal shadow-sm transition-colors placeholder:text-slate-text/60 focus:border-navy focus:ring-4 focus:ring-navy/10 focus:outline-none";

export function ContactForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<EnquiryValues>({ ...emptyEnquiry, product: defaultProduct });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryValues, boolean>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const confirmationRef = useRef<HTMLDivElement>(null);

  // Bring the confirmation card into view once the enquiry has been processed
  useEffect(() => {
    if (status.kind === "sent" || status.kind === "handoff") {
      confirmationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [status.kind]);

  const update = (name: keyof EnquiryValues, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validateEnquiry(next).errors);
  };

  const blur = (name: keyof EnquiryValues) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateEnquiry(values).errors);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = validateEnquiry(values);
    setErrors(result.errors);
    setTouched({ fullName: true, companyName: true, phone: true, email: true, product: true, message: true });

    if (!result.valid) {
      const firstInvalid = Object.keys(result.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...result.values, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reason?: string; channels?: DeliveryChannels };
      if (res.ok && data.ok) {
        setStatus({ kind: "sent", values: result.values, channels: data.channels });
      } else {
        setStatus({
          kind: "handoff",
          values: result.values,
          reason: data.reason === "not_configured" ? "not_configured" : "failed",
        });
      }
    } catch {
      setStatus({ kind: "handoff", values: result.values, reason: "failed" });
    }
  };

  const reset = () => {
    setValues({ ...emptyEnquiry, product: defaultProduct });
    setErrors({});
    setTouched({});
    setStatus({ kind: "idle" });
  };

  const err = (name: keyof EnquiryValues) => (touched[name] ? errors[name] : undefined);

  const field = (name: keyof EnquiryValues, label: string, optional = false) => ({
    id: `${formId}-${name}`,
    name,
    value: values[name],
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? `${formId}-${name}-error` : undefined,
    onBlur: () => blur(name),
    className: cn(fieldBase, err(name) ? "border-brand-red" : "border-line"),
    label,
    optional,
  });

  const Label = ({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) => (
    <label htmlFor={htmlFor} className="text-sm font-semibold text-navy">
      {children}
      {optional ? (
        <span className="ml-1 font-normal text-slate-text">(optional)</span>
      ) : (
        <span className="ml-0.5 text-brand-red" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );

  const ErrorText = ({ name }: { name: keyof EnquiryValues }) =>
    err(name) ? (
      <p id={`${formId}-${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-brand-red">
        <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
        {err(name)}
      </p>
    ) : null;

  if (status.kind === "sent" || status.kind === "handoff") {
    const summary = enquirySummary(status.values);
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="confirmation"
          ref={confirmationRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-line bg-white p-7 shadow-card sm:p-10"
          role="status"
          aria-live="polite"
        >
          <span
            className={cn(
              "grid size-14 place-items-center rounded-2xl",
              status.kind === "sent" ? "bg-success/10 text-success" : "bg-navy-50 text-navy",
            )}
          >
            <CircleCheck className="size-7" aria-hidden="true" />
          </span>

          {status.kind === "sent" ? (
            <>
              <h3 className="mt-6 text-2xl font-extrabold">Thank you, {status.values.fullName.split(" ")[0]}!</h3>
              <p className="mt-3 leading-relaxed text-slate-text">
                Your enquiry about <strong className="text-charcoal">{status.values.product}</strong> has been sent to
                our team{deliveredVia(status.channels)}. We will contact you on {status.values.phone} or{" "}
                {status.values.email}.
              </p>
              {status.channels && (
                <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                  <ChannelBadge label="Email to our team" result={status.channels.email} />
                  <ChannelBadge label="WhatsApp to our team" result={status.channels.whatsapp} />
                  {status.channels.acknowledgement !== "off" && (
                    <ChannelBadge label={`Confirmation to ${status.values.email}`} result={status.channels.acknowledgement} />
                  )}
                </ul>
              )}
              <p className="mt-4 text-sm text-slate-text">Need a faster answer? Message us on WhatsApp.</p>
            </>
          ) : (
            <>
              <h3 className="mt-6 text-2xl font-extrabold">Your enquiry is ready to send</h3>
              <p className="mt-3 leading-relaxed text-slate-text">
                Thank you, {status.values.fullName.split(" ")[0]}. Your details are complete.{" "}
                {status.reason === "not_configured"
                  ? "Online form delivery is not switched on yet, so nothing has been sent automatically."
                  : "We couldn't deliver it online just now, so nothing has been sent automatically."}{" "}
                Send it to us on WhatsApp or by email — the message is already filled in for you to review — or call us
                directly.
              </p>
            </>
          )}

          <div className="mt-6 rounded-2xl bg-mist p-5 text-sm">
            <p className="font-semibold text-navy">Enquiry summary</p>
            <pre className="mt-2 font-sans whitespace-pre-wrap text-slate-text">{summary}</pre>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={whatsappUrl(summary)} external variant="whatsapp">
              <WhatsAppIcon className="size-5" />
              {status.kind === "sent" ? "Also message on WhatsApp" : "Send on WhatsApp"}
            </ButtonLink>
            {status.kind === "handoff" && (
              <ButtonLink href={mailtoUrl(status.values, summary)} variant="navy">
                <Mail className="size-4" aria-hidden="true" />
                Send by Email
              </ButtonLink>
            )}
            <ButtonLink href={telHref} variant="outline">
              <Phone className="size-4" aria-hidden="true" />
              Call {siteConfig.phone.display}
            </ButtonLink>
            <button type="button" onClick={reset} className="inline-flex h-12 items-center gap-2 px-3 text-sm font-semibold text-navy hover:text-brand-red">
              <RotateCcw className="size-4" aria-hidden="true" />
              New enquiry
            </button>
          </div>
          {status.kind === "handoff" && (
            <p className="mt-4 text-sm text-slate-text">
              Email us directly:{" "}
              <a href={`mailto:${siteConfig.enquiryEmail}`} className="font-semibold text-navy underline underline-offset-2">
                {siteConfig.enquiryEmail}
              </a>
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    );
  }

  const name = field("fullName", "Full Name");
  const company = field("companyName", "Company Name", true);
  const phone = field("phone", "Phone Number");
  const email = field("email", "Email");
  const product = field("product", "Product Interested In");
  const message = field("message", "Requirement Description");

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-3xl border border-line bg-white p-6 shadow-card sm:p-9"
      aria-label="Enquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor={name.id}>{name.label}</Label>
          <input
            {...pick(name)}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            onChange={(e) => update("fullName", e.target.value)}
          />
          <ErrorText name="fullName" />
        </div>
        <div>
          <Label htmlFor={company.id} optional>
            {company.label}
          </Label>
          <input
            {...pick(company)}
            type="text"
            autoComplete="organization"
            placeholder="Company / firm name"
            onChange={(e) => update("companyName", e.target.value)}
          />
          <ErrorText name="companyName" />
        </div>
        <div>
          <Label htmlFor={phone.id}>{phone.label}</Label>
          <input
            {...pick(phone)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            onChange={(e) => update("phone", e.target.value)}
          />
          <ErrorText name="phone" />
        </div>
        <div>
          <Label htmlFor={email.id}>{email.label}</Label>
          <input
            {...pick(email)}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            onChange={(e) => update("email", e.target.value)}
          />
          <ErrorText name="email" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={product.id}>{product.label}</Label>
          <select {...pick(product)} onChange={(e) => update("product", e.target.value)}>
            <option value="">Select a product category</option>
            {productInterestOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ErrorText name="product" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor={message.id}>{message.label}</Label>
          <textarea
            {...pick(message)}
            rows={5}
            placeholder="Tell us the products, sizes, quantities, delivery location and timeline."
            onChange={(e) => update("message", e.target.value)}
          />
          <ErrorText name="message" />
        </div>
      </div>

      {/* Honeypot: hidden from people, catches basic spam bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-slate-text sm:max-w-xs">
          We use your details only to respond to this enquiry.
        </p>
        <button
          type="submit"
          disabled={status.kind === "submitting"}
          className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-brand-red px-8 font-semibold text-white shadow-[0_8px_20px_-8px_rgb(237_28_36/0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red-dark disabled:opacity-70"
        >
          {status.kind === "submitting" ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Submit Enquiry
              <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

/** Opens the visitor's email app with the enquiry addressed to the business and filled in. */
function mailtoUrl(v: EnquiryValues, summary: string): string {
  const subject = `Enquiry: ${v.product} — ${v.fullName}${v.companyName ? ` (${v.companyName})` : ""}`;
  return `mailto:${siteConfig.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
}

/** " by email and WhatsApp" / " by email" / " on WhatsApp" — only channels that actually delivered. */
function deliveredVia(c?: DeliveryChannels): string {
  if (!c) return "";
  const email = c.email === "sent";
  const wa = c.whatsapp === "sent";
  if (email && wa) return " by email and WhatsApp";
  if (email) return " by email";
  if (wa) return " on WhatsApp";
  return "";
}

function ChannelBadge({ label, result }: { label: string; result: "sent" | "failed" | "off" }) {
  if (result === "off") return null;
  const ok = result === "sent";
  return (
    <li
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium",
        ok ? "bg-success/10 text-success" : "bg-brand-red-50 text-brand-red",
      )}
    >
      {ok ? <CircleCheck className="size-4" aria-hidden="true" /> : <CircleAlert className="size-4" aria-hidden="true" />}
      {label}: {ok ? "sent" : "not delivered"}
    </li>
  );
}

/** Strips helper-only keys before spreading props onto a form control. */
function pick<T extends { label: string; optional: boolean }>(f: T): Omit<T, "label" | "optional"> {
  const { label: _label, optional: _optional, ...rest } = f;
  return rest;
}
