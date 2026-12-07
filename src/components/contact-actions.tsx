import Link from "next/link";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { CARTA_HREF, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

const light = {
  call: "bg-sage text-white hover:bg-sage-700",
  wa: "bg-[#075E54] text-white hover:bg-[#064e3b]",
  carta: "bg-[#5C451C] text-white hover:bg-[#3d2e12]",
};

const sage = {
  call: "bg-white text-charcoal hover:bg-[#F4F1EA]",
  wa: "bg-white text-charcoal hover:bg-[#F4F1EA]",
  carta: "bg-white text-charcoal hover:bg-[#F4F1EA]",
};

export function ContactActions({
  location,
  tone = "light",
  className = "",
}: {
  location: string;
  tone?: "light" | "sage";
  className?: string;
}) {
  const styles = tone === "sage" ? sage : light;
  const item =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-base font-medium transition-colors focus-visible:outline-none";

  return (
    <div className={`flex flex-col gap-3 pr-16 sm:flex-row sm:flex-wrap sm:pr-0 ${className}`}>
      <a href={PHONE_TEL} data-track="click_to_call" data-track-location={location} className={`${item} ${styles.call}`}>
        <Phone className="h-5 w-5 shrink-0" aria-hidden />
        Chiama {PHONE_DISPLAY}
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp_click"
        data-track-location={location}
        className={`${item} ${styles.wa}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
        WhatsApp
      </a>
      <Link
        href={CARTA_HREF}
        data-track="carta_servizi_request"
        data-track-stage="click"
        data-track-location={location}
        className={`${item} ${styles.carta}`}
      >
        <FileText className="h-5 w-5 shrink-0" aria-hidden />
        Richiedi la carta dei servizi
      </Link>
    </div>
  );
}
