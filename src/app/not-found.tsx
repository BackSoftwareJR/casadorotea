import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";

export default function NotFound() {
  return (
    <div className="bg-[#FAF9F6] px-4 pb-20 pt-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-semibold text-charcoal">Pagina non trovata</h1>
        <p className="mt-4 text-lg leading-relaxed text-charcoal">
          Questo indirizzo non esiste. Puoi tornare alla home o scriverci direttamente.
        </p>
        <p className="mt-6">
          <Link href="/" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
            Torna alla home
          </Link>
        </p>
        <ContactActions location="404" className="mt-8" />
      </div>
    </div>
  );
}
