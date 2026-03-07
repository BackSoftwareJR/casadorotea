import { Section } from "@/components/section";
import Link from "next/link";
import { MapPin, Phone, MessageCircle } from "lucide-react";

const PHONE = "+39 379 288 6717";
const WA_LINK = `https://wa.me/${PHONE.replace(/\D/g, "")}`;

export function Cta() {
  return (
    <Section id="contatti" className="bg-sage py-20 md:py-28 lg:py-32" aria-labelledby="contatti-heading">
      <div className="mx-auto max-w-7xl px-4 text-center md:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto max-w-3xl">
        <h2 id="contatti-heading" className="font-serif text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
          Vieni a trovarci.
        </h2>
        <p className="mt-6 text-lg text-white/95">
          Le famiglie sono libere di visitare i propri cari quando desiderano: la trasparenza per noi è fondamentale.
        </p>

        <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="flex items-center gap-3 rounded-xl bg-white/15 px-6 py-4 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-sage"
            aria-label="Chiamaci"
          >
            <Phone className="h-6 w-6" aria-hidden />
            <span>{PHONE}</span>
          </a>
          <Link
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-[#25D366] px-6 py-4 text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-sage"
            aria-label="Scrivici su WhatsApp"
          >
            <MessageCircle className="h-6 w-6" aria-hidden />
            <span>WhatsApp (scrivici senza impegno)</span>
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-white/90">
          <MapPin className="h-5 w-5 shrink-0" aria-hidden />
          <span>Carignano (TO)</span>
        </div>
        </div>
      </div>
    </Section>
  );
}
