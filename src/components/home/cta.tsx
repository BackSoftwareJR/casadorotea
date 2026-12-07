import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";
import { ADDRESS_LINE } from "@/lib/site";

export function Cta() {
  return (
    <section id="contatti" className="bg-[#F4F1EA] py-16 md:py-24" aria-labelledby="contatti-heading">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h2 id="contatti-heading" className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
          Scrivici o vieni a vedere la casa
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-charcoal">
          {ADDRESS_LINE}. Le famiglie possono venire a trovare i propri cari senza un orario da reparto. La retta non è su questa pagina.
        </p>
        <ContactActions location="home-contatti" className="mt-8" />
        <p className="mt-6 text-lg leading-relaxed text-charcoal">
          Il modulo, con nome e telefono, è sulla pagina{" "}
          <Link href="/contatti" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
            Contatti
          </Link>
          . Non chiede dati sulla salute.
        </p>
      </div>
    </section>
  );
}
