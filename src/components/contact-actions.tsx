import Link from "next/link";
import { CARTA_HREF, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";
import { btnPrimary, btnSecondary } from "@/components/button-styles";

type Action = "carta" | "call" | "whatsapp";

function control(action: Action, location: string, className: string) {
  if (action === "call") {
    return (
      <a key={action} href={PHONE_TEL} data-track="click_to_call" data-track-location={location} className={className}>
        Chiama {PHONE_DISPLAY}
      </a>
    );
  }
  if (action === "whatsapp") {
    return (
      <a key={action} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-location={location} className={className}>
        WhatsApp
      </a>
    );
  }
  return (
    <Link key={action} href={CARTA_HREF} data-track="carta_servizi_request" data-track-stage="click" data-track-location={location} className={className}>
      Richiedi la carta dei servizi
    </Link>
  );
}

/** Al massimo due azioni: una piena, una outline. */
export function ContactActions({
  location,
  primary = "carta",
  secondary = "call",
  className = "",
  hero = false,
}: {
  location: string;
  primary?: Action;
  secondary?: Action | null;
  className?: string;
  /** Affiancati da tablet in su. Su mobile: carta a tutta larghezza e WhatsApp al posto di Chiama. */
  hero?: boolean;
}) {
  if (hero) {
    const full = "w-full md:w-auto";
    return (
      <div className={`flex flex-col gap-3 md:flex-row md:items-center ${className}`}>
        <Link href={CARTA_HREF} data-track="carta_servizi_request" data-track-stage="click" data-track-location={location} className={`${btnPrimary} ${full}`}>
          Richiedi la carta
        </Link>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-track-location={location}
          className={`${btnSecondary} w-full md:hidden`}
        >
          Scrivici su WhatsApp
        </a>
        <a href={PHONE_TEL} data-track="click_to_call" data-track-location={location} className={`${btnSecondary} hidden whitespace-nowrap md:inline-flex`}>
          Chiama {PHONE_DISPLAY}
        </a>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {control(primary, location, btnPrimary)}
      {secondary ? control(secondary, location, btnSecondary) : null}
    </div>
  );
}
