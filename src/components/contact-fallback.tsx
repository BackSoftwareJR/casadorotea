import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

/** Avviso visibile: la frase e due link veri, telefono e WhatsApp. */
export function ContactFallback({ message }: { message: string }) {
  return (
    <div role="alert" className="mb-4 rounded-xl bg-[#f8ecec] px-4 py-3 text-base leading-relaxed text-[#6b1d1d]">
      <p>{message}</p>
      <p className="mt-3 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-5">
        <a
          href={PHONE_TEL}
          data-track="click_to_call"
          data-track-location="modulo-errore"
          className="inline-flex min-h-11 items-center font-medium underline decoration-[#6b1d1d]/40 underline-offset-4"
        >
          Chiama {PHONE_DISPLAY}
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          data-track-location="modulo-errore"
          className="inline-flex min-h-11 items-center font-medium underline decoration-[#6b1d1d]/40 underline-offset-4"
        >
          Scrivici su WhatsApp
        </a>
      </p>
    </div>
  );
}
