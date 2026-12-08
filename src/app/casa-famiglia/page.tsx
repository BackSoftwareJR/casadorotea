import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { pageMetadata, VISIT_HOURS } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Che cos'è una casa famiglia per anziani",
  description:
    "Casa famiglia per anziani autosufficienti a Carignano: che cos'è, per chi è, in che cosa differisce da RSA, badante e vita da soli. Quadro piemontese.",
  path: "/casa-famiglia",
});

export default function CasaFamigliaPage() {
  return (
    <PageShell
      path="/casa-famiglia"
      title="Che cos'è una casa famiglia per anziani"
      intro="Una casa piccola, per poche persone autosufficienti. A Villa Dorotea, a Carignano, gli ospiti sono al massimo sei."
    >
      <div className="space-y-10 text-base leading-relaxed text-charcoal md:text-lg">
        <section aria-labelledby="per-chi">
          <h2 id="per-chi" className="font-serif text-3xl font-semibold">Per chi è</h2>
          <p className="mt-4">
            Per una persona anziana autosufficiente, in genere over 65, che desidera una casa piccola e condivisa.
          </p>
          <p className="mt-4">
            Ha senso quando la propria casa è diventata grande, silenziosa o faticosa da tenere, e la famiglia cerca una soluzione vicina: Carignano e la cintura sud di Torino, non un trasferimento lontano.
          </p>
        </section>

        <section aria-labelledby="per-chi-no">
          <h2 id="per-chi-no" className="font-serif text-3xl font-semibold">Per chi non è</h2>
          <p className="mt-4">
            Villa Dorotea accoglie chi vive la giornata in autonomia. Non è una RSA e non è una struttura sanitaria. Quando serve un ricovero sanitario continuativo, la risposta adatta è un&apos;altra. Qui c&apos;è qualcuno della casa, giorno e notte.
          </p>
          <p className="mt-4">
            Che cosa intendiamo per autosufficienza lo vediamo insieme nel colloquio, ed è scritto nella carta dei servizi.
          </p>
        </section>

        <section aria-labelledby="rsa">
          <h2 id="rsa" className="font-serif text-3xl font-semibold">Rispetto a una RSA</h2>
          <p className="mt-4">
            La RSA è un servizio residenziale socio-sanitario, pensato per persone che non sono autosufficienti e hanno bisogno di assistenza sanitaria. Una comunità familiare per anziani autosufficienti è un&apos;altra cosa: pochi posti, in un&apos;abitazione, con bassa intensità assistenziale, per persone che hanno ancora una discreta autonomia.
          </p>
          <p className="mt-4">
            A Villa Dorotea qualcuno della casa è sempre presente, giorno e notte. Si vive in un&apos;abitazione, con poche persone.
          </p>
        </section>

        <section aria-labelledby="badante">
          <h2 id="badante" className="font-serif text-3xl font-semibold">Rispetto a una badante a casa</h2>
          <p className="mt-4">
            Con una badante la persona resta nella propria abitazione. È la strada di chi vuole tenere i propri mobili, i propri orari e un rapporto uno a uno, e di chi ha una famiglia che riesce a organizzare quel lavoro.
          </p>
          <p className="mt-4">
            In una casa famiglia si cambia casa. Si condividono i pasti e gli spazi con poche altre persone, e c&apos;è il personale della casa. Non è una scelta «migliore»: è un&apos;organizzazione diversa della giornata. Dipende dall&apos;autonomia, dalla casa di partenza e da quanto la famiglia può seguire.
          </p>
        </section>

        <section aria-labelledby="soli">
          <h2 id="soli" className="font-serif text-3xl font-semibold">Rispetto al vivere da soli</h2>
          <p className="mt-4">
            Restare soli nella propria casa mantiene abitudini e indipendenza. Può diventare pesante quando la giornata è vuota o quando di notte non c&apos;è nessuno nell&apos;appartamento.
          </p>
          <p className="mt-4">
            In casa famiglia c&apos;è sempre qualcuno del personale, e c&apos;è qualcuno a tavola. In cambio si condividono gli spazi e si rinuncia a una parte della vita domestica di prima. Anche questa è una rinuncia, e va detta.
          </p>
        </section>

        <section aria-labelledby="giornata">
          <h2 id="giornata" className="font-serif text-3xl font-semibold">La giornata in casa</h2>
          <p className="mt-4">
            La casa ha un salone, una cucina abitabile, il giardino, camere singole e doppie. La giornata comprende i pasti, il tempo in casa o in giardino, attività semplici — lettura, ginnastica dolce, lavori manuali — e, quando è organizzata, un&apos;uscita: il mercato di Carignano, un luogo di culto, il Parco del Po.
          </p>
          <p className="mt-4">
            I ritmi restano quelli della persona. {VISIT_HOURS}
          </p>
          <p className="mt-4">
            <Link href="/ingresso" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Come funziona l&apos;ingresso
            </Link>
            {" · "}
            <Link href="/domande-frequenti" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
              Domande frequenti
            </Link>
          </p>
        </section>

        <section aria-labelledby="servizi">
          <h2 id="servizi" className="font-serif text-3xl font-semibold">Che cosa è compreso</h2>
          <p className="mt-4">
            Nella retta, come servizi della casa: lavanderia, animazione, gestione dei farmaci, servizio infermieristico, fisioterapia e psicologa. Non è un ricovero sanitario. L&apos;importo non è su queste pagine: si spiega di persona o al telefono, ed è nella carta dei servizi.
          </p>
          <p className="mt-4">
            Ogni settimana, su appuntamento e non compresi nella retta: parrucchiera, callista e massaggiatrice olistica qualificata.
          </p>
        </section>

        <section aria-labelledby="piemonte">
          <h2 id="piemonte" className="font-serif text-3xl font-semibold">Il quadro in Piemonte</h2>
          <p className="mt-4">
            Il riferimento regionale per le comunità familiari per anziani autosufficienti è la deliberazione della Giunta regionale del Piemonte 29 luglio 2002, n. 25-6772. Descrive una risposta residenziale in una normale abitazione, con capienza massima di 6 posti letto, per persone con discreta autonomia personale, a bassa intensità assistenziale: un&apos;alternativa al ricovero in istituto, non una soluzione abitativa generica e non un servizio sanitario.
          </p>
          <p className="mt-4">
            Il titolare comunica l&apos;avvio del servizio al Comune e al soggetto che gestisce le funzioni socio-assistenziali. Per Carignano il consorzio di riferimento è il C.I.S.A. 31 di Carmagnola.
          </p>
          <p className="mt-4">
            Il testo del 2002 parla di comunicazione di avvio. Alcune ASL, oggi, indicano anche la SCIA comunale. L&apos;adempimento attuale è quello chiesto dal Comune e dal C.I.S.A. 31.
          </p>
          <p className="mt-4">
            A Villa Dorotea qualcuno della casa è presente giorno e notte, per la vita quotidiana.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
