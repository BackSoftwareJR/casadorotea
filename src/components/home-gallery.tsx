"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { OptImg } from "@/components/opt-img";
import { GalleryLightbox, type GallerySlide } from "@/components/gallery-lightbox";

const SLIDES: GallerySlide[] = [
  { name: "IMG_0576", alt: "Salotto accogliente di Villa Dorotea", caption: "Salotto e spazi comuni.", width: 800, height: 600, widths: [480, 800] },
  { name: "IMG_0578", alt: "Interno luminoso di Villa Dorotea", caption: "Luce e comfort negli ambienti.", width: 800, height: 600, widths: [480, 800] },
  { name: "IMG_0584", alt: "Dettaglio arredi Villa Dorotea", caption: "Dettagli che fanno la differenza.", width: 800, height: 600, widths: [480, 800] },
  { name: "IMG_0588", alt: "Angolo relax Villa Dorotea", caption: "Un rifugio nel cuore di Carignano.", width: 800, height: 600, widths: [480, 800] },
];

export function HomeGallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const slide = SLIDES[index];

  return (
    <div className="relative mx-auto w-full max-w-lg lg:mx-0" aria-roledescription="carousel" aria-label="Foto della casa">
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[8rem] bg-charcoal/5 shadow-2xl md:rounded-t-[10rem]">
        <OptImg name={slide.name} alt={slide.alt} width={slide.width} height={slide.height} widths={slide.widths} sizes="(max-width: 1024px) 100vw, 40vw" fill />
      </div>
      <div className="absolute left-3 right-3 top-1/2 z-10 flex -translate-y-1/2 justify-between">
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 bg-white text-charcoal shadow" aria-label="Immagine precedente" onClick={() => setIndex((i) => (i === 0 ? SLIDES.length - 1 : i - 1))}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 bg-white text-charcoal shadow" aria-label="Immagine successiva" onClick={() => setIndex((i) => (i === SLIDES.length - 1 ? 0 : i + 1))}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <button type="button" onClick={() => setOpen(true)} className="absolute bottom-4 right-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-base text-white">
        <Maximize2 className="h-4 w-4" aria-hidden />
        Apri galleria
      </button>
      <p className="sr-only" aria-live="polite">{slide.alt}</p>
      {open ? <GalleryLightbox slides={SLIDES} currentIndex={index} isOpen={open} onClose={() => setOpen(false)} onNavigate={setIndex} /> : null}
    </div>
  );
}
