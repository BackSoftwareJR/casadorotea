import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";
import { GrazieTrack } from "@/components/grazie-track";
import { cartaPdfReady } from "@/lib/carta";
import { CARTA_PDF_PATH } from "@/lib/site";

export default async function GraziePage({
  searchParams,
}: {
  searchParams: Promise<{ tipo?: string }>;
}) {
  const { tipo: tipoRaw } = await searchParams;
  const tipo = tipoRaw === "carta-servizi" ? "carta-servizi" : "contatto";
  const cartaReady = cartaPdfReady();

  return (
    <div className="bg-[#FAF9F6] px-4 pb-20 pt-32">
      <GrazieTrack intent={tipo} />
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
        <p className="mt-6">
          <Link href="/" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
            Torna alla home
          </Link>
        </p>
        <ContactActions location="grazie" className="mt-8" />
      </div>
    </div>
  );
}
