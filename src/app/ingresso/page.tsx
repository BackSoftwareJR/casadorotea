import Link from "next/link";
import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Come funziona l'ingresso",
  description:
    "Come si entra a Villa Dorotea, casa famiglia per anziani autosufficienti a Carignano: primo contatto, visita, colloquio e ingresso.",
  path: "/ingresso",
});

const steps = [
  {
    title: "Primo contatto",
    text: "Una telefonata, un messaggio o il modulo. Capite insieme se la casa può fare al caso vostro e se c'è un posto. Nel messaggio bastano nome e telefono.",
  },
  {
    title: "Visita",
    text: "Si vede la casa: camere, salone, cucina, bagni, giardino. È una visita, non un impegno. Meglio farla anche con la persona che verrebbe a vivere qui, quando è possibile.",
  },
  {
    title: "Colloquio",
    text: "Si parla di abitudini e di come si vive in casa. Costi e disponibilità si spiegano qui, di persona, e nella carta dei servizi.",
  },
  {
    title: "Ingresso",
    text: "Se c'è posto e la casa è adatta, si concorda l'ingresso. I documenti utili sono nella carta dei servizi.",
  },
];

export default function IngressoPage() {
  return (
    <PageShell
      path="/ingresso"
      title="Come funziona l'ingresso"
      intro="Quattro passi. La decisione arriva dopo aver visto la casa, insieme."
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
