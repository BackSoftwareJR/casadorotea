"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface GallerySlide {
  src: string;
  alt: string;
  caption?: string;
}

interface GalleryLightboxProps {
  slides: GallerySlide[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const BACKDROP = "bg-[#1a1a18]/90 backdrop-blur-md";

export function GalleryLightbox({
  slides,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate(Math.max(0, currentIndex - 1));
      if (e.key === "ArrowRight") onNavigate(Math.min(slides.length - 1, currentIndex + 1));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, currentIndex, slides.length, onClose, onNavigate]);

  // Focus trap
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;
    const el = containerRef.current;
    const focusables = el.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    el.addEventListener("keydown", trap);
    return () => el.removeEventListener("keydown", trap);
  }, [isOpen]);

  const slide = slides[currentIndex];
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < slides.length - 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Galleria immagini"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center ${BACKDROP}`}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* Close — custom gold */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-charcoal/30 text-gold transition-colors hover:bg-gold/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-[#1a1a18]"
            aria-label="Chiudi galleria"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Prev arrow */}
          <button
            type="button"
            onClick={() => hasPrev && onNavigate(currentIndex - 1)}
            disabled={!hasPrev}
            className="absolute left-4 top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-charcoal/30 text-gold transition-colors hover:bg-gold/20 hover:text-white disabled:opacity-30 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-[#1a1a18]"
            aria-label="Immagine precedente"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          {/* Next arrow */}
          <button
            type="button"
            onClick={() => hasNext && onNavigate(currentIndex + 1)}
            disabled={!hasNext}
            className="absolute right-4 top-1/2 z-10 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-charcoal/30 text-gold transition-colors hover:bg-gold/20 hover:text-white disabled:opacity-30 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-[#1a1a18]"
            aria-label="Immagine successiva"
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          {/* Image + caption container — zoom from center */}
          <motion.div
            className="relative mx-4 flex max-h-[85vh] max-w-4xl flex-col items-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {slide && (
              <>
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-2xl shadow-stone-900/30">
                  <Image
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-contain"
                    sizes="90vw"
                    priority
                  />
                </div>
                {slide.caption && (
                  <p className="mt-5 max-w-xl text-center font-serif text-lg text-white/95">
                    {slide.caption}
                  </p>
                )}
              </>
            )}
          </motion.div>

          {/* Counter */}
          <p className="mt-4 font-sans text-sm text-white/70">
            {currentIndex + 1} / {slides.length}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
