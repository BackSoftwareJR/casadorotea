"use client";

import { useState } from "react";
import { GEO, MAPS_URL, OSM_LINK } from "@/lib/site";

export function MapEmbed() {
  const [show, setShow] = useState(false);
  const bbox = `${GEO.lng - 0.012}%2C${GEO.lat - 0.008}%2C${GEO.lng + 0.012}%2C${GEO.lat + 0.008}`;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${GEO.lat}%2C${GEO.lng}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
      {show ? (
        <iframe
          title="Mappa di Villa Dorotea, Corso Vinovo 7, Carignano"
          src={src}
          className="h-80 w-full border-0 md:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="p-6 md:p-8">
          <p className="text-base leading-relaxed text-charcoal">
            La mappa è un contenuto di OpenStreetMap. La carichiamo solo se la chiedi, così non parte insieme alla pagina.
          </p>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="mt-4 inline-flex min-h-12 items-center rounded-full bg-sage px-5 py-3 text-base font-medium text-white hover:bg-sage-700"
          >
            Mostra la mappa
          </button>
        </div>
      )}
      <div className="flex flex-col gap-3 border-t border-charcoal/10 p-4 sm:flex-row">
        <a href={OSM_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-base font-medium text-sage underline decoration-sage/40 underline-offset-4">
          Apri in OpenStreetMap
        </a>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-base font-medium text-sage underline decoration-sage/40 underline-offset-4">
          Apri in Google Maps
        </a>
      </div>
    </div>
  );
}
