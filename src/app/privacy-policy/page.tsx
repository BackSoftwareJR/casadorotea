import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "Informativa privacy di Villa Dorotea, casa famiglia per anziani a Carignano. Modulo di contatto, dati trattati, tempi di conservazione.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-10 md:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-charcoal/80 hover:text-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Torna alla home
          </Link>
          <article className="mt-6">
            <h1 className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
              INFORMATIVA TRATTAMENTO DATI PERSONALI
            </h1>
            <p className="mt-2 font-serif text-lg text-charcoal/80 md:text-xl">
              Informativa utenti sito web - casadorotea.com ART. 13 REGOLAMENTO UE 2016/679 (GDPR)
            </p>
            <div className="mt-4 space-y-1 text-base text-charcoal">
              <p><strong>Data pubblicazione:</strong> 10/10/2025</p>
              <p><strong>Data ultimo aggiornamento:</strong> 07/12/2026</p>
            </div>

            <div className="prose prose-charcoal mt-8 max-w-none space-y-6 text-charcoal/90">
              <p className="mt-4 leading-relaxed">
                Gentile utente, ai sensi dell&apos;articolo 13 del Regolamento UE 679/2016 in materia di protezione dei dati personali (GDPR), La informiamo che i dati da Lei forniti mediante la navigazione all&apos;interno di questo sito potranno essere oggetto di trattamento nel rispetto di quanto segue.
              </p>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  IDENTITÀ E DATI DI CONTATTO
                </h2>
                <div className="mt-4 space-y-2 leading-relaxed">
                  <p><strong>Telefono</strong><br />+39 379 288 6717</p>
                  <p><strong>Email</strong><br />villa.dorotea@hotmail.com</p>
                  <p><strong>CARIGNANO (TO) CORSO VINOVO 7 CAP 10041</strong></p>
                  <p><strong>Domicilio digitale/PEC</strong><br />villadorotea@legalmail.it</p>
                  <p><strong>Numero REA</strong><br />TO - 1353997</p>
                  <p><strong>Codice fiscale e n.iscr. al Registro Imprese</strong><br />13310110013</p>
                  <p><strong>Partita IVA</strong><br />13310110013</p>
                  {/* TODO cliente: qui è «s.r.l. semplificata», nella cookie policy è «Villa Dorotea S.R.L.». Non scegliere una delle due senza visura. */}
                  <p><strong>Forma giuridica</strong><br />societa&apos; a responsabilita&apos; limitata semplificata</p>
                  <p>
                    Nella cookie policy la stessa realtà è indicata come «Villa Dorotea S.R.L.». Le due diciture non coincidono. Il titolare deve confermare la denominazione risultante dalla visura e allineare i testi. Fino a quella conferma questa pagina non ne sceglie una.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  1) Area _ &quot;Contatti&quot;
                </h2>
                <p className="mt-4 leading-relaxed">
                  I dati da Lei inviati, attraverso gli indirizzi di contatto (indirizzo e-mail e recapito telefonico) indicati all&apos;interno del sito, saranno così trattati:
                </p>
                
                <div className="mt-6 space-y-4">
                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      FINALITÀ
                    </h3>
                    <p className="mt-2 leading-relaxed">
                      Per evadere Sue richieste.
                    </p>
                  </div>

                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      BASE GIURIDICA (art. 6 GDPR)
                    </h3>
                    <p className="mt-2 leading-relaxed">
                      Art. 6 comma 1 lettera a) del GDPR: l&apos;interessato ha inviato in modo facoltativo, esplicito e volontario i dati personali tramite gli indirizzi di contatto presenti sul sito; ciò comporta l&apos;acquisizione dei dati di contatto del mittente, necessari a rispondere, nonché di tutti i dati personali inclusi nelle comunicazioni (comportamento concludente).
                    </p>
                  </div>

                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      TEMPI DI CONSERVAZIONE DEI DATI
                    </h3>
                    <p className="mt-2 leading-relaxed">
                      I dati forniti verranno conservati per il tempo necessario al soddisfacimento della Sua richiesta e, comunque, non oltre 6 (sei) mesi.
                    </p>
                  </div>

                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      COMUNICAZIONE A SOGGETTI TERZI DIVERSI DAL TITOLARE
                    </h3>
                    <p className="mt-2 leading-relaxed">
                      I dati personali potranno essere comunicati agli Incaricati al trattamento e ai Responsabili del trattamento.
                    </p>
                  </div>

                  <div>
                    <h3 className="mt-4 font-serif text-lg font-semibold text-charcoal">
                      TRASFERIMENTI DATI A PAESI TERZI
                    </h3>
                    <p className="mt-2 leading-relaxed">
                      Il trattamento dei dati personali avverrà all&apos;interno del territorio dell&apos;Unione Europea
                    </p>
                  </div>
                </div>
              </section>

              <section id="modulo">
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  2) Modulo di contatto e richiesta della carta dei servizi
                </h2>
                <div className="mt-4 space-y-4 leading-relaxed">
                  <p>
                    Dal modulo del sito raccogliamo: nome, telefono, email se la inserisci, messaggio se lo scrivi, la conferma di aver letto questa informativa, e — se presenti nell&apos;indirizzo con cui sei arrivato — i parametri della campagna (utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, fbclid), la prima pagina vista e il sito di provenienza. Li conserviamo insieme alla richiesta per sapere da quale canale ci hai scritto. Non sono un cookie di profilazione: restano nella sessione del browser finché non invii il modulo, poi nel messaggio che riceviamo.
                  </p>
                  <p>
                    <strong>Non chiedere dati sulla salute.</strong> Il modulo non è fatto per diagnosi, farmaci o referti. Se li scrivi comunque, diventano dati particolari (art. 9 GDPR) e li trattiamo solo per risponderti, senza usarli per altro.
                  </p>
                  <p>
                    <strong>Finalità.</strong> Ricontattarti sulla richiesta, compresa l&apos;invio della carta dei servizi.
                  </p>
                  <p>
                    <strong>Base giuridica.</strong> Art. 6, comma 1, lettera b) del GDPR: misure precontrattuali su tua richiesta. Il flag nel modulo è la presa visione di questa informativa.
                  </p>
                  <p>
                    <strong>Conservazione.</strong> Per il tempo necessario a rispondere e, comunque, non oltre 6 mesi, come per gli altri contatti.
                  </p>
                  <p>
                    <strong>Come arriva il messaggio.</strong> Il modulo invia i dati alla casella del titolare. Se è attivo un servizio tecnico di recapito email, quel fornitore tratta i dati per conto del titolare. Il nome del fornitore sarà indicato in questa informativa non appena il titolare lo avrà scelto. Una copia di sicurezza resta sul server che ospita il sito, in una cartella non pubblica, così la richiesta non si perde se la casella non risponde. Vale lo stesso termine di conservazione.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  DATI DI NAVIGAZIONE
                </h2>
                <p className="mt-4 leading-relaxed">
                  I nostri sistemi informatici utilizzano cookie tecnici, volti a valutare l&apos;efficacia di un servizio: ai fini della loro installazione, non è prevista la manifestazione del consenso da parte del medesimo utente, con la conseguenza che è sufficiente il legittimo interesse del Titolare del trattamento, ai sensi dell&apos;art. 6, comma 1, lettera f) del GDPR.
                </p>
                <p className="mt-4 leading-relaxed">
                  Al momento non sono attivi cookie di profilazione. Se in futuro verrà attivato uno strumento di misurazione (per esempio Meta Pixel), partirà solo dopo il consenso, come descritto nella Cookie policy. La mappa, se la apri, è un contenuto di OpenStreetMap.
                </p>
                <p className="mt-4 leading-relaxed">
                  Per qualsivoglia altra informazione, si rimanda a quanto previsto all&apos;interno della Cookie policy.
                </p>
              </section>

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  DIRITTI DELL&apos;INTERESSATO
                </h2>
                <p className="mt-4 leading-relaxed">
                  Per far valere i Suoi diritti, così come previsti dall&apos;articolo 15 del GDPR e seguenti, si potrà rivolgere al Titolare del trattamento contattabile tramite i recapiti sopra indicati, identificandosi e specificando la natura della richiesta o del problema evidenziato.
                </p>
                <p className="mt-4 leading-relaxed">
                  Potrà esercitare i diritti di accesso, rettifica, cancellazione, limitazione e opposizione al trattamento, così come normativamente prescritti.
                </p>
                <p className="mt-4 leading-relaxed">
                  Qualora ritenga che il trattamento dei dati forniti violi la normativa in materia di protezione dei dati personali, Lei ha il diritto di proporre reclamo all&apos;Autorità di controllo competente, identificata nel Garante della Privacy, con sede in Piazza Venezia 11 - 00186 Roma (RM) – Tel. 06.696771 - Mail: protocollo@gpdp.it
                </p>
              </section>
            </div>
          </article>
        </div>
    </div>
  );
}
