"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/track";
import { CARTA_PDF_PATH } from "@/lib/site";

export function GrazieInner({ cartaReady }: { cartaReady: boolean }) {
  const params = useSearchParams();
  const tipo = params.get("tipo") === "carta-servizi" ? "carta-servizi" : "contatto";

  useEffect(() => {
    const key = `vd_tracked_${tipo}`;
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
    track("form_submit", { intent: tipo, stage: "submit", via: "pagina" });
    if (tipo === "carta-servizi") track("carta_servizi_request", { stage: "submit", intent: tipo, via: "pagina" });
  }, [tipo]);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-4xl font-semibold text-charcoal">
        {tipo === "carta-servizi" ? "Richiesta ricevuta" : "Messaggio ricevuto"}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-charcoal">
        Ti ricontattiamo al numero che hai lasciato
        {tipo === "carta-servizi" ? " per la carta dei servizi" : ""}.
      </p>
      {tipo === "carta-servizi" && cartaReady ? (
        <p className="mt-4">
          <a href={CARTA_PDF_PATH} className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
            Scarica la carta dei servizi (PDF)
          </a>
        </p>
      ) : null}
      {tipo === "carta-servizi" && !cartaReady ? (
        <p className="mt-4 text-base leading-relaxed text-charcoal">
          Il PDF non è ancora sul sito. Te lo inviamo noi. Percorso previsto del file: {CARTA_PDF_PATH}.
        </p>
      ) : null}
    </div>
  );
}
