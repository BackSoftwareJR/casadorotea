"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type TouchEvent as ReactTouchEvent } from "react";
import { createPortal } from "react-dom";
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
  onClose,
  onNavigate,
}: {
  slides: GallerySlide[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const indexRef = useRef(currentIndex);
  const onCloseRef = useRef(onClose);
  const onNavigateRef = useRef(onNavigate);
  const slide = slides[currentIndex];
  const total = slides.length;

  function step(delta: number) {
    onNavigate((currentIndex + delta + total) % total);
  }

  useEffect(() => {
    indexRef.current = currentIndex;
    onCloseRef.current = onClose;
    onNavigateRef.current = onNavigate;
  }, [currentIndex, onClose, onNavigate]);

  useEffect(() => {
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const roots = [...document.body.children].filter((node) => !node.hasAttribute("data-gallery-root"));
    roots.forEach((node) => node.setAttribute("inert", ""));
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      const index = indexRef.current;
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        onNavigateRef.current((index + delta + total) % total);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])")];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      roots.forEach((node) => node.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [total]);

  function swipeFrom(startX: number, startY: number, listen: "pointer" | "touch") {
    const finish = (endX: number, endY: number) => {
      const dx = endX - startX;
      const dy = endY - startY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      step(dx < 0 ? 1 : -1);
    };
    if (listen === "touch") {
      const end = (event: TouchEvent) => {
        window.removeEventListener("touchend", end);
        const point = event.changedTouches[0];
        if (point) finish(point.clientX, point.clientY);
      };
      window.addEventListener("touchend", end);
      return;
    }
    const end = (event: PointerEvent) => {
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      finish(event.clientX, event.clientY);
    };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipeFrom(event.clientX, event.clientY, "pointer");
  }

  function onTouchStart(event: ReactTouchEvent<HTMLDivElement>) {
    const point = event.changedTouches[0];
    if (!point) return;
    swipeFrom(point.clientX, point.clientY, "touch");
  }

  if (!slide || typeof document === "undefined") return null;

  return createPortal(
    <div data-gallery-root="" className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0c0c0c] p-4 sm:p-8" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-caption"
        className="flex w-full max-w-4xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mb-3 flex h-12 w-12 items-center justify-center self-end rounded-full bg-white text-charcoal"
          aria-label="Chiudi galleria"
        >
          <X className="h-6 w-6" aria-hidden />
        </button>
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900"
          onPointerDown={onPointerDown}
          onTouchStart={onTouchStart}
        >
          <OptImg
            key={slide.name}
            name={slide.name}
            alt={slide.alt}
            width={slide.width}
            height={slide.height}
            widths={slide.widths}
            sizes="(max-width: 896px) 100vw, 896px"
            only="largest"
            fill
          />
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 text-white">
          <button
            type="button"
            onClick={() => step(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-charcoal"
            aria-label="Immagine precedente"
          >
            <ChevronLeft className="h-7 w-7" aria-hidden />
          </button>
          <p className="text-lg" aria-live="polite">
            {currentIndex + 1} di {total}
          </p>
          <button
            type="button"
            onClick={() => step(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-charcoal"
            aria-label="Immagine successiva"
          >
            <ChevronRight className="h-7 w-7" aria-hidden />
          </button>
        </div>
        <p id="gallery-caption" className="mt-3 text-center text-lg text-white">
          {slide.caption || slide.alt}
        </p>
      </div>
    </div>,
    document.body
  );
}
