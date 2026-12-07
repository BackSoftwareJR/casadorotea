import { ContactActions } from "@/components/contact-actions";
import { ContactForm } from "@/components/contact-form";
import { ADDRESS_LINE } from "@/lib/site";
import { cartaPdfReady } from "@/lib/carta";

export function Cta() {
  const cartaReady = cartaPdfReady();

  return (
    <section id="contatti" className="bg-[#F4F1EA] py-20 md:py-28" aria-labelledby="contatti-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 id="contatti-heading" className="font-serif text-4xl font-semibold text-charcoal md:text-5xl">
            Scrivici o vieni a vedere la casa
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-charcoal">
            {ADDRESS_LINE}. Le famiglie possono venire a trovare i propri cari senza un orario da reparto.
            La retta non è su questa pagina.
          </p>
          <ContactActions location="home-contatti" className="mt-8" />
          <p className="mt-6 text-base leading-relaxed text-charcoal">
            Per la carta dei servizi usa il modulo qui accanto, oppure la pagina Contatti.
          </p>
        </div>
        <ContactForm intent="contatto" headingId="contatti-heading" submitLabel="Invia la richiesta" cartaReady={cartaReady} />
      </div>
    </section>
  );
}
