import { ContactActions } from "@/components/contact-actions";

export function ClosingCta() {
  return (
    <section className="border-t border-charcoal/10 bg-white py-16 md:py-20" aria-labelledby="chiusura-contatto">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h2 id="chiusura-contatto" className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
          Il passo successivo
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal">
          Nella carta dei servizi trovi come si vive in casa. Costi e disponibilità si spiegano di persona o al telefono.
        </p>
        <ContactActions location="chiusura" className="mt-8" />
      </div>
    </section>
  );
}
