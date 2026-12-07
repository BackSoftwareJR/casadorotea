import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { MapEmbed } from "@/components/map-embed";
import { ADDRESS_LINE, pageMetadata, PHONE_DISPLAY, ZONES } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Dove siamo",
  description:
    "Villa Dorotea, casa famiglia per anziani autosufficienti: Corso Vinovo 7, 10041 Carignano (TO). Zona: cintura sud di Torino.",
  path: "/dove-siamo",
});

export default function DoveSiamoPage() {
  return (
    <PageShell
      path="/dove-siamo"
      title="Dove siamo"
      intro="La casa è in centro a Carignano, in provincia di Torino. L'indirizzo per intero è qui sotto, non solo il paese."
      wide
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="text-base leading-relaxed text-charcoal md:text-lg">
          <h2 className="font-serif text-3xl font-semibold">Indirizzo</h2>
          <p className="mt-4">
            Villa Dorotea
            <br />
            {ADDRESS_LINE}
            <br />
            Piemonte
          </p>
          <p className="mt-4">
            Telefono{" "}
            <a href="tel:+393792886717" data-track="click_to_call" data-track-location="dove-siamo" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="mt-4">
            Siamo in centro paese, vicini ai servizi, ai luoghi di culto e al mercato di Carignano. Il Parco del Po è la zona verde di riferimento per le uscite.
          </p>
          <h2 className="mt-10 font-serif text-3xl font-semibold">Chi ci cerca da qui</h2>
          <p className="mt-4">
            La casa è a Carignano. Le famiglie che ci contattano abitano soprattutto in paese e nella cintura sud di Torino:
          </p>
          <ul className="mt-4 list-disc space-y-1 pl-6">
            {ZONES.map((zone) => (
              <li key={zone}>{zone}</li>
            ))}
          </ul>
          <p className="mt-4">
            Non abbiamo un servizio navetta da pubblicare. Per come arrivare in auto o con i mezzi, meglio guardare la mappa il giorno della visita.
          </p>
          <p className="mt-4">
            <Link href="/contatti" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Prenota la visita dalla pagina contatti
            </Link>
          </p>
        </div>
        <MapEmbed />
      </div>
    </PageShell>
  );
}
