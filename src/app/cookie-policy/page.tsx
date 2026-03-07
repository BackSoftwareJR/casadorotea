import { Section } from "@/components/section";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Cookie Policy | Villa Dorotea",
  description: "Informativa sui cookie di Villa Dorotea - Casa Famiglia per anziani a Carignano (TO)",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-cream">
      <Section className="py-12 md:py-16" noAnimation>
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-charcoal/80 hover:text-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Torna alla home
          </Link>
          <article className="mt-6">
            <h1 className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
              COOKIE POLICY
            </h1>
            <div className="mt-4 space-y-1 text-sm text-charcoal/70">
              <p><strong>Data pubblicazione:</strong> 10/10/2025</p>
              <p><strong>Data ultimo aggiornamento:</strong> 07/03/2025</p>
            </div>

            <div className="prose prose-charcoal mt-8 max-w-none space-y-6 text-charcoal/90">
              <p className="mt-4 leading-relaxed">
                Conformemente alla normativa vigente in materia di protezione dei dati personali, in particolare il Regolamento (UE) 2016/679 (&quot;GDPR&quot;) e le indicazioni fornite dal Garante per la protezione dei dati personali in relazione all&apos;utilizzo dei cookie, <strong>Villa Dorotea S.R.L.</strong> (di seguito anche &quot;Titolare&quot; o &quot;Società&quot;), in veste di Titolare del trattamento dei dati personali, fornisce la presente informativa concernente i cookie utilizzati sul sito web casadorotea.com.
              </p>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  Definizione e Funzionamento dei Cookie
                </h2>
                <p className="mt-4 leading-relaxed">
                  I cookie consistono generalmente in stringhe di caratteri alfanumerici che vengono memorizzati sul dispositivo utilizzato dall&apos;utente per la navigazione. Tali file possono essere installati direttamente dal sito web visitato (cookie di prima parte o proprietari) oppure da domini esterni diversi dal sito visitato (cookie di terze parti). Alcune tipologie di cookie richiedono il consenso preventivo dell&apos;utente prima della loro installazione.
                </p>
                <p className="mt-4 leading-relaxed">
                  Nel caso in cui l&apos;utilizzo dei cookie sia subordinato al consenso dell&apos;utente, quest&apos;ultimo può revocare la propria autorizzazione in qualsiasi momento, attenendosi alle modalità descritte nella presente informativa.
                </p>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  Tipologie di Cookie
                </h2>
                <p className="mt-4 leading-relaxed">
                  I cookie possono essere classificati secondo diversi criteri di distinzione:
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      a) Secondo il soggetto che li gestisce:
                    </h3>
                    <ul className="mt-2 list-disc space-y-2 pl-6">
                      <li><strong>COOKIE DI PRIMA PARTE O PROPRIETARI:</strong> vengono inseriti e amministrati direttamente da Villa Dorotea S.R.L. tramite il proprio sito web;</li>
                      <li><strong>COOKIE DI TERZE PARTI:</strong> vengono creati e gestiti da soggetti diversi dal Titolare, installati attraverso il sito web;</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      b) Secondo la durata di permanenza:
                    </h3>
                    <ul className="mt-2 list-disc space-y-2 pl-6">
                      <li><strong>COOKIE DI SESSIONE:</strong> mantengono le informazioni utili esclusivamente per la durata della sessione di navigazione e vengono automaticamente rimossi alla chiusura del browser o al termine della sessione;</li>
                      <li><strong>COOKIE PERSISTENTI:</strong> rimangono memorizzati sul dispositivo dell&apos;utente anche dopo la chiusura del browser e vengono riletti dal sito ad ogni nuova visita. Hanno una scadenza predeterminata, oltre la quale cessano di operare;</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      c) Secondo le finalità d&apos;uso:
                    </h3>
                    <ul className="mt-2 list-disc space-y-2 pl-6">
                      <li><strong>COOKIE TECNICI:</strong> si tratta di cookie indispensabili per permettere la navigazione sul sito e l&apos;utilizzo delle sue funzionalità. La loro assenza comprometterebbe l&apos;erogazione di determinati servizi e renderebbe la navigazione difficoltosa;</li>
                      <li><strong>COOKIE ANALITICI:</strong> vengono impiegati per raccogliere dati statistici, aggregati o individuali, relativi al numero di visitatori e alle modalità di utilizzo del sito;</li>
                      <li><strong>COOKIE DI PROFILAZIONE:</strong> servono per creare un profilo dell&apos;utente al fine di proporre contenuti pubblicitari mirati, allineati ai suoi interessi, preferenze e comportamenti di consumo</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  Cookie Utilizzati dal Sito di Villa Dorotea
                </h2>
                <p className="mt-4 leading-relaxed">
                  Il sito web casadorotea.com impiega esclusivamente le seguenti categorie di cookie:
                </p>
                <p className="mt-4 leading-relaxed">
                  • <strong>COOKIE TECNICI</strong>, essenziali per garantire la corretta navigazione sul sito e l&apos;accesso alle funzionalità offerte (per maggiori dettagli si rimanda alla sezione precedente).
                </p>
                <p className="mt-4 leading-relaxed">
                  Secondo quanto previsto dalla normativa vigente, l&apos;utilizzo dei cookie tecnici non richiede il consenso preventivo dell&apos;utente. Pertanto, l&apos;installazione di questi cookie non necessita di un consenso esplicito ai sensi dell&apos;art. 6, comma 1, lettera a) del GDPR, bensì può fondarsi sul legittimo interesse del Titolare del trattamento, come previsto dall&apos;art. 6, comma 1, lettera f) del GDPR.
                </p>

                <div className="mt-6 overflow-x-auto">
                  <table className="min-w-full border border-charcoal/20">
                    <thead>
                      <tr className="bg-charcoal/5">
                        <th className="border border-charcoal/20 px-4 py-2 text-left font-semibold">Denominazione</th>
                        <th className="border border-charcoal/20 px-4 py-2 text-left font-semibold">Dominio</th>
                        <th className="border border-charcoal/20 px-4 py-2 text-left font-semibold">Parte</th>
                        <th className="border border-charcoal/20 px-4 py-2 text-left font-semibold">Durata</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-charcoal/20 px-4 py-2">PHPSESSID</td>
                        <td className="border border-charcoal/20 px-4 py-2">www.casadorotea.com</td>
                        <td className="border border-charcoal/20 px-4 py-2">Prima</td>
                        <td className="border border-charcoal/20 px-4 py-2">Di sessione</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  Eventuali Cookie di Terze Parti
                </h2>
                <p className="mt-4 leading-relaxed">
                  Nonostante Villa Dorotea S.R.L. adotti tutte le misure tecniche disponibili per impedire o limitare l&apos;attivazione di cookie di terze parti sul proprio sito, in alcuni casi tali strumenti potrebbero comunque essere attivati attraverso funzionalità che consentono l&apos;interazione con piattaforme social o servizi esterni. Questo può verificarsi, per esempio, mediante pulsanti di condivisione o collegamenti a social network come Instagram, LinkedIn o altri servizi presenti sul sito. Per informazioni complete riguardo al trattamento dei dati effettuato da questi servizi, si raccomanda di consultare le rispettive informative sulla privacy pubblicate dai fornitori di tali servizi.
                </p>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  Gestione del Consenso e Preferenze
                </h2>
                <p className="mt-4 leading-relaxed">
                  L&apos;utente può modificare le proprie preferenze in merito ai cookie e ad altri strumenti di tracciamento attraverso le impostazioni del browser utilizzato, accedendo alla sezione dedicata alla gestione dei consensi, oppure consultando le informative specifiche pubblicate dai fornitori di servizi di terze parti o contattandoli direttamente.
                </p>
              </section>
            </div>
          </article>
        </div>
      </Section>
    </div>
  );
}
