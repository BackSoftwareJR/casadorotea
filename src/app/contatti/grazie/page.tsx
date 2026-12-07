import { Suspense } from "react";
import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";
import { GrazieInner } from "@/components/grazie-inner";
import { cartaPdfReady } from "@/lib/carta";

export default function GraziePage() {
  const cartaReady = cartaPdfReady();
  return (
    <div className="bg-[#FAF9F6] px-4 pb-20 pt-10">
      <Suspense fallback={<p className="mx-auto max-w-3xl text-lg text-charcoal">Richiesta ricevuta.</p>}>
        <GrazieInner cartaReady={cartaReady} />
      </Suspense>
      <div className="mx-auto mt-6 max-w-3xl">
        <p>
          <Link href="/" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
            Torna alla home
          </Link>
        </p>
        <ContactActions location="grazie" className="mt-8" />
      </div>
    </div>
  );
}
