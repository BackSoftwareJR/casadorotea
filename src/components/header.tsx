"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#chi-siamo", label: "Chi siamo" },
  { href: "/#villa", label: "La Villa" },
  { href: "/#attivita", label: "Attività" },
  { href: "/blog", label: "Blog" },
  { href: "/#contatti", label: "Contatti" },
];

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

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300 ease-out",
          scrolled
            ? "bg-white/80 shadow-soft backdrop-blur-md"
            : "bg-transparent"
        )}
        role="banner"
      >
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8 lg:px-10"
          aria-label="Navigazione principale"
        >
          {/* Left: Logo */}
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 font-serif text-2xl font-semibold transition-colors md:text-3xl",
              scrolled ? "text-charcoal hover:text-sage" : "text-charcoal hover:text-sage"
            )}
          >
            <Image
              src="/images/foto/Logo villa dorotea.png"
              alt="Logo Villa Dorotea"
              width={64}
              height={64}
              className="h-12 w-12 object-contain md:h-16 md:w-16"
            />
            Villa Dorotea
          </Link>

          {/* Center: Nav (desktop only) */}
          <ul className="hidden items-center gap-8 lg:flex" role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                    scrolled ? "text-charcoal/90 hover:text-sage" : "text-charcoal/90 hover:text-sage"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/#contatti"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-white shadow-gold transition-all hover:bg-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 md:inline-flex"
            >
              Prenota Visita
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-charcoal/5 lg:hidden"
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

      {/* Full-screen mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            className="fixed inset-0 z-40 bg-[#F9F7F2] lg:hidden"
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
              {navItems.map((item) => (
                <motion.div key={item.href} variants={{ closed: { opacity: 0, x: -16 }, open: { opacity: 1, x: 0 } }}>
                  <Link
                    href={item.href}
                    className="block py-4 font-serif text-2xl font-medium text-charcoal hover:text-sage"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={{ closed: { opacity: 0, x: -16 }, open: { opacity: 1, x: 0 } }} className="mt-8">
                <Link
                  href="/#contatti"
                  className="inline-flex rounded-full bg-gold px-6 py-3 font-medium text-white shadow-gold"
                  onClick={() => setOpen(false)}
                >
                  Prenota Visita
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
