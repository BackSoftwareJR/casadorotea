import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ContactActions } from "@/components/contact-actions";
import { PageShell } from "@/components/page-shell";
import { ADDRESS_LINE, EMAIL, pageMetadata, PEC, PHONE_DISPLAY } from "@/lib/site";
import { cartaPdfReady } from "@/lib/carta";

export const metadata: Metadata = pageMetadata({
  title: "Contatti",
  description:
    "Contatta Villa Dorotea, casa famiglia per anziani autosufficienti a Carignano. Telefono, WhatsApp e richiesta della carta dei servizi. Corso Vinovo 7.",
  path: "/contatti",
});

export default function ContattiPage({
  searchParams,
}: {
  searchParams: Promise<{ errore?: string }>;
}) {
  return <ContattiContent searchParams={searchParams} />;
}

async function ContattiContent({ searchParams }: { searchParams: Promise<{ errore?: string }> }) {
  const { errore } = await searchParams;
  const cartaReady = cartaPdfReady();

  return (
    <PageShell
      path="/contatti"
      title="Contatti"
      intro="Per una visita o per la carta dei servizi. La retta non è su questa pagina."
      wide
      cta={false}
    >
      {errore ? (
        <p role="alert" className="mb-8 rounded-xl bg-[#f8ecec] px-4 py-3 text-base text-[#6b1d1d]">
          La richiesta non è stata inviata. Controlla i campi obbligatori oppure chiamaci.
        </p>
      ) : null}

      <ContactActions location="contatti" />

      <div className="mt-10 grid gap-6 text-base leading-relaxed text-charcoal md:grid-cols-3 md:text-lg">
        <p>
          <span className="block font-medium">Indirizzo</span>
          Villa Dorotea
          <br />
          {ADDRESS_LINE}
        </p>
        <p>
          <span className="block font-medium">Telefono</span>
          <a href="tel:+393792886717" data-track="click_to_call" data-track-location="contatti-testo" className="underline decoration-charcoal/30 underline-offset-4">
            {PHONE_DISPLAY}
          </a>
        </p>
        <p>
          <span className="block font-medium">Email</span>
          <a href={`mailto:${EMAIL}`} className="underline decoration-charcoal/30 underline-offset-4">
            {EMAIL}
          </a>
          <span className="mt-2 block text-base">PEC {PEC}</span>
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="form-contatto">
          <h2 id="form-contatto" className="font-serif text-3xl font-semibold text-charcoal">
            Scrivici
          </h2>
          <p className="mt-3 text-base leading-relaxed text-charcoal">
            Nome e telefono bastano. Ti richiamiamo noi. Non usare questo spazio per referti o diagnosi.
          </p>
          <div className="mt-6">
            <ContactForm intent="contatto" headingId="form-contatto" submitLabel="Invia la richiesta" cartaReady={cartaReady} />
          </div>
        </section>

        <section id="carta-dei-servizi" aria-labelledby="form-carta" className="scroll-mt-28">
          <h2 id="form-carta" className="font-serif text-3xl font-semibold text-charcoal">
            Richiedi la carta dei servizi
          </h2>
          <p className="mt-3 text-base leading-relaxed text-charcoal">
            Lascia nome e telefono. Ti ricontattiamo per inviarti la carta dei servizi, dove c&apos;è anche la retta. Il PDF sul sito sarà disponibile quando il documento definitivo sarà pronto.
          </p>
          <div className="mt-6">
            <ContactForm
              intent="carta-servizi"
              headingId="form-carta"
              submitLabel="Richiedi la carta dei servizi"
              cartaReady={cartaReady}
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
