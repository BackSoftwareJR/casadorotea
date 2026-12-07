"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CARTA_HREF, NAV } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-[#F9F7F2]" role="banner">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6" aria-label="Navigazione principale">
        <Link href="/" className="flex min-h-12 items-center gap-3 font-serif text-2xl font-semibold text-charcoal">
          {/* Logo già a 128 px: il componente Image lo rimanderebbe all'ottimizzatore. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/opt/logo-128.webp" alt="" width={48} height={48} className="h-12 w-12 object-contain" decoding="async" />
          Villa Dorotea
        </Link>
        <ul className="hidden items-center gap-5 xl:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="inline-flex min-h-11 items-center text-base font-medium text-charcoal">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link href={CARTA_HREF} data-track="carta_servizi_request" data-track-stage="click" data-track-location="header" className="hidden min-h-11 items-center rounded-full bg-[#5C451C] px-4 text-base font-medium text-white lg:inline-flex">
            Carta dei servizi
          </Link>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal xl:hidden" aria-expanded={open} aria-controls="mobile-drawer" aria-label={open ? "Chiudi menu" : "Apri menu"} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
      {open ? (
        <div id="mobile-drawer" className="fixed inset-0 top-[4.5rem] z-40 overflow-y-auto bg-[#F9F7F2] px-6 py-6 xl:hidden" role="dialog" aria-modal="true" aria-label="Menu di navigazione">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-serif text-3xl text-charcoal" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={CARTA_HREF} data-track="carta_servizi_request" data-track-stage="click" data-track-location="menu" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-[#5C451C] px-6 py-3 text-base font-medium text-white" onClick={() => setOpen(false)}>
            Richiedi la carta dei servizi
          </Link>
        </div>
      ) : null}
    </header>
  );
}
