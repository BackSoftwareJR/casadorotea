import { ContactActions } from "@/components/contact-actions";

export function ClosingCta() {
  return (
    <section className="bg-sage py-14 text-white md:py-16" aria-labelledby="chiusura-contatto">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h2 id="chiusura-contatto" className="font-serif text-3xl font-semibold text-white md:text-4xl">
          Se vuoi capire se è la casa giusta
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-white">
          Chiama, scrivi su WhatsApp oppure lascia nome e telefono per ricevere la carta dei servizi.
          La retta non è pubblicata sul sito: la spieghiamo nel colloquio.
        </p>
        <ContactActions location="chiusura" tone="sage" className="mt-8" />
      </div>
    </section>
  );
}
