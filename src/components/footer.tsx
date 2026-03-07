import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";

const PHONE = "+39 379 288 6717";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-sage py-12 text-white/90">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <Link href="/" className="flex items-center gap-3 font-serif text-xl font-semibold text-white">
              <Image
                src="/images/foto/Logo villa dorotea.png"
                alt="Logo Villa Dorotea"
                width={56}
                height={56}
                className="h-12 w-12 object-contain md:h-14 md:w-14"
              />
              Villa Dorotea
            </Link>
            <p className="mt-1 text-sm text-white/80">Casa Famiglia per anziani · Carignano (TO)</p>
          </div>
          <div className="flex flex-col gap-2">
            <a
              href={`tel:${PHONE.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 md:justify-end"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {PHONE}
            </a>
            <span className="inline-flex items-center justify-center gap-2 md:justify-end">
              <MapPin className="h-4 w-4" aria-hidden />
              Carignano (TO)
            </span>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-6">
            <Link
              href="/privacy-policy"
              className="text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-sage"
            >
              Privacy Policy
            </Link>
            <span className="hidden text-white/30 sm:inline">•</span>
            <Link
              href="/cookie-policy"
              className="text-sm text-white/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-sage"
            >
              Cookie Policy
            </Link>
            <span className="hidden text-white/30 sm:inline">•</span>
            <p className="text-sm text-white/70">
              © {new Date().getFullYear()} Villa Dorotea. Tutti i diritti riservati.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
