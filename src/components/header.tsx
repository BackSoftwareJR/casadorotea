"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { logo } from "@/lib/photos";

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
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-white" role="banner">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-8" aria-label="Navigazione principale">
        <Link href="/" className="flex min-h-12 items-center gap-3 font-serif text-xl font-semibold text-charcoal md:text-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt="" width={40} height={40} className="h-10 w-10 object-contain" decoding="async" />
          Villa Dorotea
        </Link>
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="inline-flex min-h-11 items-center text-lg text-charcoal hover:text-sage">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open ? (
        <div id="mobile-drawer" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white px-6 py-6 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu di navigazione">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block min-h-12 py-3 font-serif text-3xl text-charcoal" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
