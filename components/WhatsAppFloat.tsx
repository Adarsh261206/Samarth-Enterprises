import { site } from "@/lib/content";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Samarth Enterprises on WhatsApp"
      title="WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center bg-charcoal text-white shadow-[0_12px_35px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:bg-brand sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <WhatsAppIcon className="h-5 w-5" />
        <span
          aria-hidden="true"
          className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-brand ring-2 ring-charcoal transition-colors duration-300 group-hover:bg-white group-hover:ring-brand"
        />
      </span>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-charcoal px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 lg:block">
        WhatsApp
      </span>
    </a>
  );
}
