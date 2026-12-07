import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

/** Una sola barra in basso, solo su mobile. Su desktop il contatto sta nel contenuto. */
export function ContactSticky() {
  return (
    <nav
      className="contact-bar fixed inset-x-0 z-40 border-t border-charcoal/10 bg-white md:hidden"
      style={{ bottom: "var(--consent-offset, 0px)" }}
      aria-label="Contatti rapidi"
    >
      <div className="grid grid-cols-2">
        <a
          href={PHONE_TEL}
          data-track="click_to_call"
          data-track-location="barra"
          className="inline-flex min-h-14 items-center justify-center border-r border-charcoal/10 text-lg font-medium text-sage"
        >
          Chiama
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-track-location="barra"
          className="inline-flex min-h-14 items-center justify-center text-lg font-medium text-charcoal"
        >
          WhatsApp
        </a>
      </div>
    </nav>
  );
}
