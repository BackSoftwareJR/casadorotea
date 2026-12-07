import { ContactActions } from "@/components/contact-actions";
import { ADDRESS_LINE } from "@/lib/site";

export function Cta() {
  return (
    <section id="contatti" className="border-t border-charcoal/10 bg-[#F7F7F5] py-16 md:py-20" aria-labelledby="contatti-heading">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h2 id="contatti-heading" className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
          Vuoi la carta dei servizi?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-charcoal">
          {ADDRESS_LINE}. Lascia nome e telefono: ti richiamiamo. I familiari vengono a trovare i propri cari quando vogliono.
        </p>
        <ContactActions location="home-contatti" className="mt-8" />
      </div>
    </section>
  );
}
