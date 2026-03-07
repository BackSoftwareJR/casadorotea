import { Section } from "@/components/section";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Villa Dorotea",
  description: "Informativa sulla privacy di Villa Dorotea - Casa Famiglia per anziani a Carignano (TO)",
};

export default function PrivacyPolicyPage() {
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
              INFORMATIVA TRATTAMENTO DATI PERSONALI
            </h1>
            <p className="mt-2 font-serif text-lg text-charcoal/80 md:text-xl">
              Informativa utenti sito web - casadorotea.com ART. 13 REGOLAMENTO UE 2016/679 (GDPR)
            </p>
            <div className="mt-4 space-y-1 text-sm text-charcoal/70">
              <p><strong>Data pubblicazione:</strong> 10/10/2025</p>
              <p><strong>Data ultimo aggiornamento:</strong> 07/03/2025</p>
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
                  <p><strong>Forma giuridica</strong><br />societa&apos; a responsabilita&apos; limitata semplificata</p>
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

              <section>
                <h2 className="mt-8 font-serif text-xl font-semibold text-charcoal md:mt-10 md:text-2xl">
                  DATI DI NAVIGAZIONE
                </h2>
                <p className="mt-4 leading-relaxed">
                  I nostri sistemi informatici utilizzano cookie tecnici, volti a valutare l&apos;efficacia di un servizio: ai fini della loro installazione, non è prevista la manifestazione del consenso da parte del medesimo utente, con la conseguenza che è sufficiente il legittimo interesse del Titolare del trattamento, ai sensi dell&apos;art. 6, comma 1, lettera f) del GDPR.
                </p>
                <p className="mt-4 leading-relaxed">
                  Inoltre, potrebbero essere attivati cookie di terze parti, utilizzando funzioni che permettono di interagire con i servizi di terzi ed i social network e che, quindi, potrebbero tracciare la sua navigazione. Al riguardo, La invitiamo a far sempre riferimento alle Informative sul trattamento dei dati personali, fornite dalle terze parti.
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
                  Potrà esercitare i propri dati i diritti di accesso, rettifica, cancellazione, limitazione e opposizione al trattamento, così come normativamente prescritti.
                </p>
                <p className="mt-4 leading-relaxed">
                  Qualora ritenga che il trattamento dei dati forniti violi la normativa in materia di protezione dei dati personali, Lei ha il diritto di proporre reclamo all&apos;Autorità di controllo competente, identificata nel Garante della Privacy, con sede in Piazza Venezia 11 - 00186 Roma (RM) – Tel. 06.696771 - Mail: protocollo@gpdp.it
                </p>
              </section>
            </div>
          </article>
        </div>
      </Section>
    </div>
  );
}
