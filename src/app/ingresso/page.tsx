import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Come funziona l'ingresso",
  description:
    "Ingresso a Villa Dorotea, casa famiglia per anziani autosufficienti a Carignano: primo contatto, visita, colloquio e ingresso. Senza retta pubblicata.",
  path: "/ingresso",
});

const steps = [
  {
    title: "Primo contatto",
    text: "Telefono, WhatsApp o modulo. Si capisce, a grandi linee, se la casa può essere adatta e se c'è un posto di cui parlare. Nel modulo non chiediamo dati sulla salute e chiediamo di non scriverli.",
  },
  {
    title: "Visita",
    text: "Si vede la casa: camere, salone, cucina, bagni, giardino. È una visita, non un impegno. Meglio farla anche con la persona che verrebbe a vivere qui, quando è possibile.",
  },
  {
    title: "Colloquio",
    text: "Si parla di abitudini, di che cosa la casa fa e di che cosa non fa. La retta si spiega qui e nella carta dei servizi: non è sul sito. Se servono informazioni sanitarie, si trattano di persona, non in una email.",
  },
  {
    title: "Ingresso",
    text: "Se c'è posto e la situazione è adatta a una casa per anziani autosufficienti, si concorda l'ingresso. L'elenco dei documenti sta nella carta dei servizi: non lo pubblichiamo finché quel testo non è quello definitivo.",
  },
];

export default function IngressoPage() {
  return (
    <PageShell
      path="/ingresso"
      title="Come funziona l'ingresso"
      intro="Quattro passi, in ordine. Nessuno di questi è un'iscrizione online: la decisione si prende dopo aver visto la casa."
    >
      <ol className="space-y-8">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-charcoal/10 bg-white p-6">
            <p className="text-base font-medium text-sage">Passo {index + 1}</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-charcoal">{step.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal md:text-lg">{step.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-base leading-relaxed text-charcoal md:text-lg">
        Se stai ancora confrontando i tipi di soluzione, parti da{" "}
        <Link href="/casa-famiglia" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
          che cos&apos;è una casa famiglia
        </Link>
        . Le domande già ricorrenti sono nella pagina{" "}
        <Link href="/domande-frequenti" className="font-medium text-sage underline decoration-sage/40 underline-offset-4">
          domande frequenti
        </Link>
        .
      </p>
    </PageShell>
  );
}
