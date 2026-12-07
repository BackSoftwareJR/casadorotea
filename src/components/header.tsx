"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CARTA_HREF, NAV } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300 ease-out",
          scrolled || open ? "bg-white/95 shadow-soft backdrop-blur-md" : "bg-[#F9F7F2]/90"
        )}
        role="banner"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6" aria-label="Navigazione principale">
          <Link href="/" className="flex min-h-12 items-center gap-3 font-serif text-2xl font-semibold text-charcoal">
            <Image
              src="/images/foto/Logo villa dorotea.png"
              alt=""
              width={64}
              height={64}
              className="h-12 w-12 object-contain"
            />
            Villa Dorotea
          </Link>

          <ul className="hidden items-center gap-5 xl:flex" role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-base font-medium text-charcoal hover:text-sage">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href={CARTA_HREF}
              data-track="carta_servizi_request"
              data-track-stage="click"
              data-track-location="header"
              className="hidden min-h-11 items-center rounded-full bg-[#5C451C] px-4 text-base font-medium text-white hover:bg-[#3d2e12] lg:inline-flex"
            >
              Carta dei servizi
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-charcoal/5 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            className="fixed inset-0 z-40 bg-[#F9F7F2] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-modal="true"
            role="dialog"
            aria-label="Menu di navigazione"
          >
            <motion.div
              className="flex min-h-full flex-col justify-center px-8 py-24"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
                closed: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
              }}
            >
              {NAV.map((item) => (
                <motion.div key={item.href} variants={{ closed: { opacity: 0, x: -16 }, open: { opacity: 1, x: 0 } }}>
                  <Link
                    href={item.href}
                    className="block py-3 font-serif text-3xl font-medium text-charcoal"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={{ closed: { opacity: 0, x: -16 }, open: { opacity: 1, x: 0 } }} className="mt-6">
                <Link
                  href={CARTA_HREF}
                  data-track="carta_servizi_request"
                  data-track-stage="click"
                  data-track-location="menu"
                  className="inline-flex min-h-12 items-center rounded-full bg-[#5C451C] px-6 py-3 text-base font-medium text-white"
                  onClick={() => setOpen(false)}
                >
                  Richiedi la carta dei servizi
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
