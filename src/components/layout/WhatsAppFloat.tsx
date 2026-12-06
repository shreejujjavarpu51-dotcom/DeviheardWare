import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/**
 * Floating WhatsApp button — present on every page.
 * Opens WhatsApp (app on mobile, WhatsApp Web on desktop) with the enquiry
 * message pre-filled; the visitor reviews it and taps Send themselves.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Devi Hardware on WhatsApp"
      className="group fixed right-4 bottom-4 z-[60] sm:right-6 sm:bottom-6"
    >
      <span className="relative grid size-14 place-items-center sm:size-16">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" aria-hidden="true" />
        <span className="relative grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-float transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 sm:size-16">
          <WhatsAppIcon className="size-7 sm:size-8" />
        </span>
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 translate-x-2 rounded-lg bg-charcoal px-3.5 py-2 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block"
      >
        Chat with Devi Hardware
        <span className="absolute top-1/2 -right-1 size-2.5 -translate-y-1/2 rotate-45 bg-charcoal" aria-hidden="true" />
      </span>
    </a>
  );
}
