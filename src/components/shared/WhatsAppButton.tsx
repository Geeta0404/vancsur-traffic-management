import { FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/lib/site-config";

/** Fixed floating WhatsApp launcher, visible on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp — the fastest way to get a quote"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:h-16 md:w-16"
    >
      <span className="absolute inset-0 animate-ping bg-[#25D366]/60" />
      <FaWhatsapp className="relative h-7 w-7 md:h-8 md:w-8" />
    </a>
  );
}
