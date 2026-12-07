"use client";

import { useEffect, useRef, useState } from "react";
import { OptImg } from "@/components/opt-img";
import { GalleryLightbox, type GallerySlide } from "@/components/gallery-lightbox";

const SLIDES: GallerySlide[] = [
  { name: "IMG_0576", alt: "Salotto di Villa Dorotea, con divano chiaro e quadri alle pareti", caption: "Salotto e spazi comuni.", width: 800, height: 600, widths: [480, 800] },
  { name: "IMG_0578", alt: "Soggiorno luminoso di Villa Dorotea, con finestra e divano", caption: "Luce e comfort negli ambienti.", width: 800, height: 600, widths: [480, 800] },
  { name: "IMG_0584", alt: "Dettaglio degli arredi di Villa Dorotea", caption: "Dettagli che fanno la differenza.", width: 800, height: 600, widths: [480, 800] },
  { name: "IMG_0588", alt: "Angolo di riposo a Villa Dorotea, a Carignano", caption: "Un rifugio nel cuore di Carignano.", width: 800, height: 600, widths: [480, 800] },
];

export function HomeGallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  function openAt(next: number, from: HTMLElement) {
    opener.current = from;
    setIndex(next);
    setOpen(true);
  }

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    if (open) return;
    opener.current?.focus();
  }, [open]);

  return (
    <div>
      <ul className="grid grid-cols-2 gap-3" aria-label="Foto della casa">
        {SLIDES.map((slide, slideIndex) => (
          <li key={slide.name}>
            <button
              type="button"
              className="block w-full overflow-hidden rounded-2xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
              aria-label={`${slide.alt}. Apri foto ${slideIndex + 1} di ${SLIDES.length}`}
              onClick={(event) => openAt(slideIndex, event.currentTarget)}
              onKeyDown={(event) => {
                const col = slideIndex % 2;
                let next = slideIndex;
                if (event.key === "ArrowRight" && col === 0) next = slideIndex + 1;
                else if (event.key === "ArrowLeft" && col === 1) next = slideIndex - 1;
                else if (event.key === "ArrowDown") next = Math.min(SLIDES.length - 1, slideIndex + 2);
                else if (event.key === "ArrowUp") next = Math.max(0, slideIndex - 2);
                else return;
                event.preventDefault();
                const buttons = event.currentTarget.closest("ul")?.querySelectorAll("button");
                buttons?.[next]?.focus();
              }}
            >
              <span className="relative block aspect-[4/3] bg-neutral-100">
                <OptImg
                  name={slide.name}
                  alt=""
                  width={slide.width}
                  height={slide.height}
                  widths={slide.widths}
                  sizes="(max-width: 1024px) 46vw, 22vw"
                  only="smallest"
                  fill
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open ? (
        <GalleryLightbox slides={SLIDES} currentIndex={index} onClose={close} onNavigate={setIndex} />
      ) : null}
    </div>
  );
}
