"use client";

import { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { OptImg } from "@/components/opt-img";
import type { PhotoName } from "@/lib/photos";

export interface GallerySlide {
  name: PhotoName;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  widths: number[];
}

export function GalleryLightbox({
  slides,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: {
  slides: GallerySlide[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const slide = slides[currentIndex];

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate(Math.max(0, currentIndex - 1));
      if (event.key === "ArrowRight") onNavigate(Math.min(slides.length - 1, currentIndex + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, currentIndex, slides.length, onClose, onNavigate]);

  if (!isOpen || !slide) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Galleria immagini" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1a18]/95 p-4">
      <button ref={closeRef} type="button" onClick={onClose} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-charcoal" aria-label="Chiudi galleria">
        <X className="h-6 w-6" />
      </button>
      <button type="button" disabled={currentIndex === 0} onClick={() => onNavigate(currentIndex - 1)} className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-charcoal disabled:opacity-40" aria-label="Immagine precedente">
        <ChevronLeft className="h-7 w-7" />
      </button>
      <button type="button" disabled={currentIndex === slides.length - 1} onClick={() => onNavigate(currentIndex + 1)} className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-charcoal disabled:opacity-40" aria-label="Immagine successiva">
        <ChevronRight className="h-7 w-7" />
      </button>
      <div className="relative aspect-[4/3] w-full max-w-3xl">
        <OptImg name={slide.name} alt={slide.alt} width={slide.width} height={slide.height} widths={slide.widths} sizes="90vw" fill />
      </div>
      {slide.caption ? <p className="mt-4 max-w-xl text-center text-lg text-white">{slide.caption}</p> : null}
      <p className="mt-2 text-base text-white">
        {currentIndex + 1} / {slides.length}
      </p>
    </div>
  );
}
