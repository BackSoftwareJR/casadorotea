"use client";

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const PHONE = "+393792886717";
const WA_LINK = `https://wa.me/${PHONE.replace(/\D/g, "")}`;

export function ContactSticky() {
  return (
    <aside
      className="fixed bottom-6 right-4 z-40 flex flex-col gap-3 md:bottom-8 md:right-6"
      aria-label="Contatti rapidi"
    >
      <Link
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        aria-label="Scrivici su WhatsApp"
      >
        <MessageCircle size={28} aria-hidden />
      </Link>
      <a
        href={`tel:${PHONE}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        aria-label="Chiamaci"
      >
        <Phone size={28} aria-hidden />
      </a>
    </aside>
  );
}
