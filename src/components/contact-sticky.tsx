"use client";

import { Phone, MessageCircle } from "lucide-react";
import { PHONE_TEL, WHATSAPP_URL } from "@/lib/site";

export function ContactSticky() {
  return (
    <aside
      className="fixed right-4 z-40 flex flex-col gap-3 md:right-6"
      style={{ bottom: "calc(1.5rem + var(--consent-offset, 0px))" }}
      aria-label="Contatti rapidi"
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp_click"
        data-track-location="sticky"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#075E54] text-white shadow-lg"
        aria-label="Scrivici su WhatsApp"
      >
        <MessageCircle size={28} aria-hidden />
      </a>
      <a
        href={PHONE_TEL}
        data-track="click_to_call"
        data-track-location="sticky"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white shadow-lg"
        aria-label="Chiama Villa Dorotea"
      >
        <Phone size={28} aria-hidden />
      </a>
    </aside>
  );
}
