import { ContactActions } from "@/components/contact-actions";

export function ClosingCta() {
  return (
    <section className="border-t border-charcoal/10 bg-white py-16 md:py-20" aria-labelledby="chiusura-contatto">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h2 id="chiusura-contatto" className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
          Il passo successivo
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal">
          La carta dei servizi dice che cosa offre la casa e che cosa no. La retta si spiega lì e nel colloquio, non su questa pagina.
        </p>
        <ContactActions location="chiusura" className="mt-8" />
      </div>
    </section>
  );
}
