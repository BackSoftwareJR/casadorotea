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

/** Al massimo due azioni: una piena, una outline. Mai tre colori. */
export function ContactActions({
  location,
  primary = "carta",
  secondary = "call",
  className = "",
  stacked = false,
}: {
  location: string;
  primary?: Action;
  secondary?: Action | null;
  className?: string;
  stacked?: boolean;
}) {
  return (
    <div className={`${stacked ? "flex flex-col items-start gap-3" : "flex flex-wrap items-center gap-3"} ${className}`}>
      {control(primary, location, btnPrimary)}
      {secondary ? control(secondary, location, btnSecondary) : null}
    </div>
  );
}
