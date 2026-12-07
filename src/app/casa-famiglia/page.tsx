import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { pageMetadata } from "@/lib/site";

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
      intro="Una casa piccola, per poche persone autosufficienti. Non è un ospedale e non è una RSA. A Villa Dorotea, a Carignano, gli ospiti sono al massimo sei."
    >
      <div className="space-y-10 text-base leading-relaxed text-charcoal md:text-lg">
        <section aria-labelledby="per-chi">
          <h2 id="per-chi" className="font-serif text-3xl font-semibold">Per chi è</h2>
          <p className="mt-4">
            Per una persona anziana autosufficiente che vuole vivere in una casa, con poche altre persone, e non ha bisogno di assistenza sanitaria continuativa. Sul sito indichiamo gli over 65, come criterio già usato da Villa Dorotea.
          </p>
          <p className="mt-4">
            Ha senso quando la propria casa è diventata grande, silenziosa o faticosa da tenere, e la famiglia cerca una soluzione vicina: Carignano e la cintura sud di Torino, non un trasferimento lontano.
          </p>
        </section>

        <section aria-labelledby="per-chi-no">
          <h2 id="per-chi-no" className="font-serif text-3xl font-semibold">Per chi non è</h2>
          <p className="mt-4">
            Non è la soluzione per chi non è autosufficiente o ha bisogno di cure mediche o infermieristiche continuative. Quella è un&apos;altra risposta, spesso una RSA o un servizio sanitario. Villa Dorotea non la sostituisce e non si presenta come presidio sanitario.
          </p>
          <p className="mt-4">
            I criteri precisi di ingresso (che cosa intendiamo, in concreto, per autosufficienza) stanno nella carta dei servizi e si verificano nel colloquio. Non li inventiamo in una pagina.
          </p>
        </section>

        <section aria-labelledby="rsa">
          <h2 id="rsa" className="font-serif text-3xl font-semibold">Rispetto a una RSA</h2>
          <p className="mt-4">
            La RSA è un servizio residenziale socio-sanitario, pensato per persone che non sono autosufficienti e hanno bisogno di assistenza sanitaria. Una comunità familiare per anziani autosufficienti è un&apos;altra cosa: pochi posti, in un&apos;abitazione, con bassa intensità assistenziale, per persone che hanno ancora una discreta autonomia.
          </p>
          <p className="mt-4">
            In casa, a Villa Dorotea, il personale è sempre presente, giorno e notte. Questa frase va letta per quello che è: c&apos;è qualcuno della casa. Non c&apos;è un&apos;équipe sanitaria h24, non c&apos;è un reparto, non c&apos;è un medico interno.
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
            I ritmi personali restano un punto della casa: non pubblichiamo qui un orario tipo, perché l&apos;orario vero sta nella carta dei servizi e si vede in visita. Le famiglie possono venire a trovare i propri cari senza un orario da reparto.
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

        <section aria-labelledby="piemonte">
          <h2 id="piemonte" className="font-serif text-3xl font-semibold">Il quadro in Piemonte</h2>
          <p className="mt-4">
            Il riferimento regionale per le comunità familiari per anziani autosufficienti è la deliberazione della Giunta regionale del Piemonte 29 luglio 2002, n. 25-6772. Descrive una risposta residenziale in una normale abitazione, con capienza massima di 6 posti letto, per persone con discreta autonomia personale, a bassa intensità assistenziale: un&apos;alternativa al ricovero in istituto, non una soluzione abitativa generica e non un servizio sanitario.
          </p>
          <p className="mt-4">
            Il titolare comunica l&apos;avvio del servizio al Comune e al soggetto che gestisce le funzioni socio-assistenziali. Per Carignano il consorzio di riferimento è il C.I.S.A. 31 di Carmagnola.
          </p>
          <p className="mt-4">
            Il testo del 2002 parla di comunicazione di avvio. Alcune ASL, oggi, indicano per lo stesso tipo di struttura la SCIA comunale. L&apos;adempimento che vale è quello chiesto adesso dagli enti competenti: questa pagina non è un parere e non sostituisce gli atti del titolare.
          </p>
          <p className="mt-4">
            La stessa deliberazione parla di comunità a bassa complessità organizzativa. A Villa Dorotea, su indicazione della casa, il personale è presente giorno e notte. Va tenuto distinto dall&apos;assistenza sanitaria: la presenza riguarda la vita della casa.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
