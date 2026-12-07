"use client";

import { useSyncExternalStore } from "react";
import { ContactFallback } from "@/components/contact-fallback";
import { PHONE_DISPLAY } from "@/lib/site";

type Notice = "none" | "campi" | "limite" | "casella-si" | "casella-no" | "invio-si" | "invio-no";

function readNotice(): Notice {
  const params = new URLSearchParams(window.location.search);
  const errore = params.get("errore");
  const tenuta = params.get("tenuta") === "1";
  if (errore === "campi") return "campi";
  if (errore === "limite") return "limite";
  if (errore === "casella") return tenuta ? "casella-si" : "casella-no";
  if (errore === "invio" || errore === "1") return tenuta ? "invio-si" : "invio-no";
  return "none";
}

const copy: Record<Exclude<Notice, "none">, string> = {
  campi: `La richiesta non è partita. Controlla nome, telefono e il consenso, oppure chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`,
  limite: `Troppe richieste di seguito. Aspetta qualche minuto, oppure chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`,
  "casella-si": `Il modulo non è ancora collegato alla casella. La richiesta è conservata. Per sentirci subito: chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`,
  "casella-no": `Il modulo non è ancora collegato alla casella e la richiesta non è partita. Chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`,
  "invio-si": `L'invio alla casella non è riuscito. La richiesta è conservata. Per sentirci subito: chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`,
  "invio-no": `L'invio non è riuscito e la richiesta non è partita. Chiama il ${PHONE_DISPLAY} o scrivi su WhatsApp.`,
};

export function FormErrorNotice() {
  const notice = useSyncExternalStore(() => () => {}, readNotice, () => "none" as Notice);
  if (notice === "none") return null;
  return <ContactFallback message={copy[notice]} />;
}
